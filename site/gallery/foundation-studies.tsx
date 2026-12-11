"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  iconSizes,
  motionPresets,
  type Motion,
} from "../../design-system/interaction";

type Props = {
  motion: Motion;
  setMotion: (value: Motion) => void;
  reduced: boolean;
  setReduced: (value: boolean) => void;
  summary: [string, string, string][];
};

export function FoundationStudies({
  motion,
  setMotion,
  reduced,
  setReduced,
  summary,
}: Props) {
  const [busy, setBusy] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const [validationMessage, setValidationMessage] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [iconSize, setIconSize] = useState<number>(20);
  const [iconMessage, setIconMessage] = useState("Try an icon action.");

  function save() {
    if (busy) return;
    setBusy(true);
    setSaveMessage("Saving this demonstration…");
    timer.current = setTimeout(() => {
      setBusy(false);
      setSaveMessage(
        "Saved for this demonstration. Nothing was sent to a server.",
      );
      timer.current = null;
    }, 900);
  }

  return (
    <>
      <section
        id="states"
        className="study-section"
        aria-labelledby="states-title"
      >
        <div className="section-heading">
          <h2 id="states-title">
            <span>07</span> Interaction states
          </h2>
          <p>Approved · Keyboard, pointer, and feedback</p>
        </div>
        <div className="state-strip">
          {[
            ["Default", ""],
            ["Hover preview", "preview-hover"],
            ["Pressed preview", "preview-pressed"],
            ["Focus preview", "preview-focus"],
          ].map(([label, className]) => (
            <div key={label}>
              <span
                className="button primary state-swatch"
                data-state={className}
              >
                Save details
              </span>
              <small>{label}</small>
            </div>
          ))}
          <div>
            <button className="button" disabled>
              Unavailable
            </button>
            <small>Disabled</small>
          </div>
        </div>
        <p className="type-description">
          The first four samples are static state previews. Use Tab to see the
          real focus ring on the working controls below; hold a button down to
          see its pressed state.
        </p>
        <div className="interaction-grid">
          <div>
            <h3>Loading & completion</h3>
            <button
              className="button primary"
              aria-disabled={busy}
              aria-busy={busy}
              onClick={save}
            >
              {busy ? "Saving…" : "Try saving"}
            </button>
            <p className="live-message" role="status">
              {saveMessage ||
                "A short local simulation with duplicate actions blocked."}
            </p>
          </div>
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              const valid = event.currentTarget.checkValidity();
              setError(!valid);
              setValidationMessage(
                valid
                  ? "The email format looks valid. Nothing was submitted."
                  : "Enter a valid email address, such as alex@example.com.",
              );
              if (!valid)
                (
                  event.currentTarget.elements.namedItem(
                    "validation-email",
                  ) as HTMLInputElement
                ).focus();
            }}
          >
            <label className="field">
              <span>Email validation</span>
              <input
                name="validation-email"
                type="email"
                required
                value={email}
                aria-invalid={error}
                aria-describedby="validation-message"
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError(false);
                  setValidationMessage("");
                }}
                placeholder="alex@example.com"
              />
            </label>
            <button className="button secondary" type="submit">
              Check address
            </button>
            <p
              id="validation-message"
              className={`live-message${error ? " error-text" : ""}`}
              role="status"
            >
              {validationMessage ||
                "Try an empty or incomplete address, then correct it."}
            </p>
          </form>
        </div>
      </section>

      <section
        id="motion"
        className="study-section"
        aria-labelledby="motion-title"
      >
        <div className="section-heading">
          <h2 id="motion-title">
            <span>08</span> Motion
          </h2>
          <p>Approved Quick default · Compare timing</p>
        </div>
        <div className="type-options">
          <label>
            Timing
            <select
              value={motion}
              onChange={(event) => setMotion(event.target.value as Motion)}
            >
              {Object.entries(motionPresets).map(([id, preset]) => (
                <option key={id} value={id}>
                  {preset.label} · {preset.duration}ms
                </option>
              ))}
            </select>
          </label>
          <label className="motion-check">
            <input
              type="checkbox"
              checked={reduced}
              onChange={(event) => setReduced(event.target.checked)}
            />
            Reduce motion
          </label>
        </div>
        <div className="motion-sample">
          <button
            className="button secondary"
            aria-expanded={expanded}
            aria-controls="motion-content"
            onClick={() => setExpanded(!expanded)}
          >
            Details{" "}
            <span
              className={`study-icon chevron${expanded ? " rotated" : ""}`}
              aria-hidden="true"
            />
          </button>
          <div
            id="motion-content"
            hidden={!expanded}
            className="motion-content"
          >
            A short reveal supports the change in state. Content is immediately
            available to read.
          </div>
        </div>
        <p className="type-description">
          Timing applies to hover, focus-color, and switch transitions across
          the workbench. The reduce-motion setting and your system’s
          reduced-motion preference both disable transitions and the reveal
          animation.
        </p>
      </section>

      <section
        id="icons"
        className="study-section"
        aria-labelledby="icons-title"
      >
        <div className="section-heading">
          <h2 id="icons-title">
            <span>09</span> Icon sizing
          </h2>
          <p>Approved 20px default · Compare sizes</p>
        </div>
        <div className="theme-modes" role="group" aria-label="Icon size">
          {iconSizes.map((size) => (
            <button
              key={size}
              aria-pressed={size === iconSize}
              onClick={() => setIconSize(size)}
            >
              {size}px
            </button>
          ))}
        </div>
        <div
          className="icon-study"
          style={{ "--icon-size": `${iconSize}px` } as CSSProperties}
        >
          <button
            className="button secondary"
            onClick={() => setIconMessage("Add action activated.")}
          >
            <span className="study-icon plus" aria-hidden="true" />
            Add item
          </button>
          <button
            className="button secondary icon-only"
            aria-label="Search example"
            title="Search example"
            onClick={() => setIconMessage("Search action activated.")}
          >
            <span className="study-icon search" aria-hidden="true" />
          </button>
          <button
            className="button secondary icon-only"
            aria-label="Close example"
            title="Close example"
            onClick={() => setIconMessage("Close action activated.")}
          >
            <span className="study-icon close" aria-hidden="true" />
          </button>
          <span className="icon-inline">
            <span className="study-icon check" aria-hidden="true" />
            Aligned with text
          </span>
        </div>
        <p className="live-message" role="status">
          {iconMessage}
        </p>
        <p className="type-description">
          Simple CSS symbols let us judge a 2px stroke and 16 / 20 / 24px sizes.
          This is a sizing study, not a final icon library. Icon-only buttons
          keep a 44px target and an accessible name.
        </p>
      </section>

      <section
        id="review"
        className="study-section"
        aria-labelledby="review-title"
      >
        <div className="section-heading">
          <h2 id="review-title">Foundation review</h2>
          <p>Your current preview settings</p>
        </div>
        <div className="review-table-wrap">
          <table className="review-table">
            <thead>
              <tr>
                <th scope="col">Foundation</th>
                <th scope="col">Current choice</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {summary.map(([label, value, status]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{value}</td>
                  <td>{status}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">Motion</th>
                <td>
                  {reduced
                    ? "Reduced"
                    : `${motionPresets[motion].label} (${motionPresets[motion].duration}ms)`}
                </td>
                <td>
                  {reduced || motion === "quick" ? "Approved" : "Comparison"}
                </td>
              </tr>
              <tr>
                <th scope="row">Icons</th>
                <td>{iconSize}px / 2px stroke</td>
                <td>{iconSize === 20 ? "Approved" : "Comparison"}</td>
              </tr>
              <tr>
                <th scope="row">Interaction states</th>
                <td>Focus, hover, pressed, disabled, loading, validation</td>
                <td>Approved</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="type-description">
          Review in Midnight and Daylight, then try Compact spacing and keyboard
          navigation. The base is approved. Alternative selections are
          comparisons, not changes to the approved defaults. Selections are
          temporary and reset on reload. System reduced-motion preferences take
          precedence over the chosen timing.
        </p>
      </section>
    </>
  );
}
