import assert from "node:assert/strict";
import test from "node:test";
import { eligibleUpdate, passedCI } from "../scripts/dependabot-merge.mjs";

const before = { dependencies: { react: "19.2.6" }, devDependencies: { vite: "^8.3.0" } };
const lock = (version) => ({ packages: { "node_modules/cross-spawn": { version } } });

test("allows patch and minor upgrades in one Dependabot PR", () => {
  const after = { dependencies: { react: "19.2.7" }, devDependencies: { vite: "^8.4.0" } };
  assert.equal(eligibleUpdate(before, after), true);
});

test("leaves major upgrades and prereleases for review", () => {
  for (const version of ["^9.0.0", "^8.4.0-rc.1"]) {
    const after = { ...before, devDependencies: { vite: version } };
    assert.equal(eligibleUpdate(before, after), false);
  }
});

test("allows a lockfile-only patch and flags a lockfile-only major", () => {
  assert.equal(eligibleUpdate(before, before, lock("7.0.6"), lock("7.1.1")), true);
  assert.equal(eligibleUpdate(before, before, lock("7.0.6"), lock("8.0.0")), false);
});

test("leaves package metadata changes for review even with a patch upgrade", () => {
  const after = { ...before, dependencies: { react: "19.2.7" }, scripts: { prepare: "node setup.js" } };
  assert.equal(eligibleUpdate(before, after), false);
});

test("requires successful Dependabot CI for the exact PR and its current head and base", () => {
  const repo = { id: 1 };
  const pr = {
    number: 15,
    head: { sha: "head", repo },
    base: { ref: "master", sha: "base", repo },
  };
  const run = {
    event: "pull_request",
    actor: { login: "dependabot[bot]" },
    conclusion: "success",
    head_sha: "head",
    pull_requests: [pr],
  };
  assert.equal(passedCI(run, pr), true);
  assert.equal(passedCI(undefined, pr), false);
  assert.equal(passedCI({ ...run, conclusion: "failure" }, pr), false);
  assert.equal(passedCI(run, { ...pr, number: 16 }), false);
  assert.equal(passedCI(run, { ...pr, head: { ...pr.head, sha: "new-head" } }), false);
  assert.equal(passedCI(run, { ...pr, base: { ...pr.base, sha: "new-base" } }), false);
});
