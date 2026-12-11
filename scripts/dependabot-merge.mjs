import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { isDeepStrictEqual } from "node:util";

const stableVersion = /^([~^]?)(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

function isUpgrade(before, after) {
  const from = stableVersion.exec(before ?? "");
  const to = stableVersion.exec(after ?? "");
  if (!from || !to || from[1] !== to[1] || from[2] !== to[2]) return false;

  const minorChange = Number(to[3]) - Number(from[3]);
  return minorChange > 0 || (minorChange === 0 && Number(to[4]) > Number(from[4]));
}

function versionChanges(before, after) {
  return [...new Set([...Object.keys(before), ...Object.keys(after)])]
    .filter((name) => before[name] !== after[name])
    .map((name) => [before[name], after[name]]);
}

export function eligibleUpdate(baseManifest, headManifest, baseLock, headLock) {
  const { dependencies: beforeRuntime = {}, devDependencies: beforeDev = {}, ...before } = baseManifest;
  const { dependencies: afterRuntime = {}, devDependencies: afterDev = {}, ...after } = headManifest;
  if (!isDeepStrictEqual(before, after)) return false;

  const manifestChanges = [
    ...versionChanges(beforeRuntime, afterRuntime),
    ...versionChanges(beforeDev, afterDev),
  ];
  if (manifestChanges.length > 0) {
    return manifestChanges.every(([from, to]) => isUpgrade(from, to));
  }

  // A lockfile-only fix must update existing packages without major bumps.
  const versions = ({ packages }) => Object.fromEntries(
    Object.entries(packages).map(([location, metadata]) => [location, metadata.version]),
  );
  const lockChanges = versionChanges(versions(baseLock), versions(headLock));
  return lockChanges.length > 0 &&
    lockChanges.every(([from, to]) => isUpgrade(from, to));
}

function api(path, ...args) {
  return JSON.parse(execFileSync("gh", ["api", path, ...args], { encoding: "utf8" }));
}

export function passedCI(run, pr) {
  if (run?.event !== "pull_request" || run.conclusion !== "success" ||
      run.actor?.login !== "dependabot[bot]" || run.pull_requests?.length !== 1) return false;

  const [tested] = run.pull_requests;
  return tested.number === pr.number &&
    tested.base.ref === "master" &&
    tested.head.repo?.id === pr.head.repo.id &&
    tested.base.repo?.id === pr.base.repo.id &&
    run.head_sha === pr.head.sha &&
    tested.head.sha === pr.head.sha &&
    tested.base.sha === pr.base.sha;
}

function mergeAfterCI() {
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
  const manual = process.env.GITHUB_EVENT_NAME === "workflow_dispatch";
  const number = Number(manual ? event.inputs?.pr_number : event.workflow_run?.pull_requests?.[0]?.number);
  if (!Number.isSafeInteger(number) || number < 1) {
    if (manual) throw new Error("Enter a positive pull request number.");
    return;
  }

  const repository = process.env.GITHUB_REPOSITORY;
  const endpoint = `repos/${repository}`;
  const prPath = `${endpoint}/pulls/${number}`;
  const pr = api(prPath);
  if (pr.state !== "open" || pr.draft || pr.user.login !== "dependabot[bot]" ||
      pr.base.ref !== "master" || pr.base.repo.full_name !== repository ||
      pr.head.repo?.full_name !== repository) {
    console.log(`PR #${number} is not an open Dependabot PR targeting master in this repository.`);
    return;
  }

  let run = event.workflow_run;
  if (manual) {
    const query = new URLSearchParams({ event: "pull_request", head_sha: pr.head.sha });
    const { workflow_runs: runs } = api(`${endpoint}/actions/workflows/ci.yml/runs?${query}`);
    run = runs.find((candidate) =>
      candidate.pull_requests?.some((item) => item.number === pr.number),
    );
  }
  if (!passedCI(run, pr)) {
    console.log(`PR #${number} needs a successful CI run for its current head and master base.`);
    return;
  }

  const allowedFiles = ["package.json", "package-lock.json"];
  const files = api(`${prPath}/files`);
  if (pr.changed_files !== files.length ||
      !files.every(({ filename, status }) => allowedFiles.includes(filename) && status === "modified")) return;

  const readPackage = (filename, ref) => {
    const { content } = api(`${endpoint}/contents/${filename}?ref=${ref}`);
    return JSON.parse(Buffer.from(content, "base64").toString("utf8"));
  };
  const baseManifest = readPackage("package.json", pr.base.sha);
  const headManifest = readPackage("package.json", pr.head.sha);
  const baseLock = readPackage("package-lock.json", pr.base.sha);
  const headLock = readPackage("package-lock.json", pr.head.sha);
  if (!eligibleUpdate(baseManifest, headManifest, baseLock, headLock)) {
    console.log(`PR #${pr.number} needs manual dependency review.`);
    return;
  }

  const result = api(`${prPath}/merge`, "--method", "PUT",
    "-f", "merge_method=squash", "-f", `sha=${pr.head.sha}`,
  );
  if (!result.merged) throw new Error(result.message);
  console.log(`Squash-merged Dependabot PR #${pr.number}.`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) mergeAfterCI();
