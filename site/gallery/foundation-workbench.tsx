"use client";

import { useState, type CSSProperties } from "react";
import {
  Button,
  TextField,
  Checkbox,
  Switch,
} from "../../design-system/components";
import { FoundationStudies } from "./foundation-studies";
import { motionPresets, type Motion } from "../../design-system/interaction";
import {
  shapePresets,
  shapeToCssVariables,
  type Shape,
  type BorderStyle,
  type Elevation,
} from "../../design-system/shape";
import {
  densityPresets,
  spacingScale,
  spacingToCssVariables,
  type Density,
} from "../../design-system/spacing";
import {
  fontCandidates,
  typeScales,
  type FontCandidate,
  type TypeScale,
} from "../../design-system/typography";
import {
  accentRoles,
  defaultTheme,
  themes,
  themeToCssVariables,
  tintedColor,
  type ColorRole,
  type ThemeId,
} from "../../design-system/colors";

export default function FoundationWorkbench() {
  const [density, setDensity] = useState<Density>("comfortable");
  const [motion, setMotion] = useState<Motion>("quick");
  const [shape, setShape] = useState<Shape>("current");
  const [borderStyle, setBorderStyle] = useState<BorderStyle>("standard");
  const [elevation, setElevation] = useState<Elevation>("flat");
  const spacing = densityPresets[density];
  const [fontId, setFontId] = useState<FontCandidate>("current");
  const [scaleId, setScaleId] = useState<TypeScale>("current");
  const [headingWeight, setHeadingWeight] = useState(500);
  const [readingText, setReadingText] = useState(
    "Pick up where you left off. Your notes, files, and ideas are right here when you need them.",
  );
  const scale = typeScales[scaleId];
  const [themeId, setThemeId] = useState<ThemeId>(defaultTheme);
  const selectedPalette = themes[themeId];
  const accents = accentRoles.map((role) => selectedPalette.colors[role]);
  const swatchRoles: [string, ColorRole][] = [
    ["Canvas", "canvas"],
    ["Surface", "surface"],
    ["Ink", "text"],
    ["Secondary", "textMuted"],
    ["Line", "border"],
    ["Action", "action"],
    ["Selection", "selection"],
    ["Links", "link"],
    ["Success", "success"],
    ["Warning", "warning"],
    ["Error", "error"],
    ["Highlight", "highlight"],
    ["Detail", "detail"],
  ];
  const palette = swatchRoles.map(([label, role]) => [
    label,
    selectedPalette.colors[role],
  ]);
  const theme = {
    ...themeToCssVariables(selectedPalette),
    ...spacingToCssVariables(density),
    fontFamily: fontCandidates[fontId].family,
    ...shapeToCssVariables(
      shape,
      borderStyle,
      elevation,
      selectedPalette.colorScheme === "dark",
    ),
    "--type-heading": `${scale.heading}px`,
    "--type-heading-line": `${scale.headingLine}px`,
    "--type-body": `${scale.body}px`,
    "--type-body-line": `${scale.bodyLine}px`,
    "--type-label": `${scale.labelSize}px`,
    "--type-label-line": `${scale.labelLine}px`,
    "--type-button": `${scale.button}px`,
    "--type-heading-weight": headingWeight,
    "--motion-duration": `${motionPresets[motion].duration}ms`,
  } as CSSProperties;
  const [hints, setHints] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [name, setName] = useState("Alex Morgan");
  const [email, setEmail] = useState("alex@example.com");
  const [updates, setUpdates] = useState(true);
  const [visibility, setVisibility] = useState("Team");
  const [message, setMessage] = useState("");
  const [savedName, setSavedName] = useState("Alex Morgan");
  const [savedEmail, setSavedEmail] = useState("alex@example.com");

  return (
    <div
      style={theme}
      className={`workbench tokyo-spectrum arcade-tonal${scaleId === "roomier" ? " type-roomier" : ""}${reduceMotion ? " reduce-motion" : ""}${hints ? "" : " hide-hints"}`}
    >
      <aside className="index">
        <a className="identity" href="#top">
          <span className="identity-mark" aria-hidden="true" />
          Design System
        </a>
        <p className="index-caption">Design system / study 03</p>
        <nav aria-label="Specimens">
          <a href="#controls">
            <span>01</span> Controls
          </a>
          <a href="#type">
            <span>02</span> Type
          </a>
          <a href="#color">
            <span>03</span> Color
          </a>
          <a href="#feedback">
            <span>04</span> Feedback
          </a>
          <a href="#spacing">
            <span>05</span> Spacing
          </a>
          <a href="#shape">
            <span>06</span> Shape
          </a>
          <a href="#states">
            <span>07</span> States
          </a>
          <a href="#motion">
            <span>08</span> Motion
          </a>
          <a href="#icons">
            <span>09</span> Icons
          </a>
          <a href="#review">Review</a>
        </nav>
        <div className="index-note">
          <span className="little-dot" /> Approved base
          <p>
            Precise. Functional.
            <br />
            Effortless.
          </p>
        </div>
      </aside>
      <main id="top">
        <header className="page-heading">
          <div>
            <p className="section-label">A fresh starting point</p>
            <h1>Make yourself at home.</h1>
            <p>Familiar controls. A little room to breathe.</p>
          </div>
          <a className="text-button" href="#spacing">
            Review spacing
          </a>
        </header>
        <fieldset className="palette-picker">
          <legend>Theme</legend>
          <div
            className="theme-modes"
            role="group"
            aria-label="Primary theme appearance"
          >
            <button
              type="button"
              aria-pressed={themeId === "midnight"}
              onClick={() => setThemeId("midnight")}
            >
              Midnight · Dark
            </button>
            <button
              type="button"
              aria-pressed={themeId === "daylight"}
              onClick={() => setThemeId("daylight")}
            >
              Daylight · Light
            </button>
          </div>
          <p className="help" role="status">
            {selectedPalette.description}
          </p>
          {accents && (
            <div className="accent-study" aria-label="Five core colors">
              {accents.map((color, i) => (
                <div key={color}>
                  <div
                    style={{
                      background: tintedColor(color),
                      color,
                      borderBottom: `2px solid ${color}`,
                    }}
                  />
                  <span>
                    {["Action", "Selection", "Links", "Highlight", "Detail"][i]}
                  </span>
                  <code>{color}</code>
                </div>
              ))}
            </div>
          )}
        </fieldset>

        <section
          className="type-controls"
          aria-labelledby="type-controls-title"
        >
          <div className="section-heading">
            <h2 id="type-controls-title">Typography study</h2>
            <p>Approved default · Compare alternatives</p>
          </div>
          <div className="type-options">
            <label>
              Font
              <select
                value={fontId}
                onChange={(e) => setFontId(e.target.value as FontCandidate)}
              >
                {Object.entries(fontCandidates).map(([id, font]) => (
                  <option key={id} value={id}>
                    {font.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Text size
              <select
                value={scaleId}
                onChange={(e) => setScaleId(e.target.value as TypeScale)}
              >
                {Object.entries(typeScales).map(([id, value]) => (
                  <option key={id} value={id}>
                    {value.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Heading weight
              <select
                value={headingWeight}
                onChange={(e) => setHeadingWeight(Number(e.target.value))}
              >
                <option value={400}>Regular · 400</option>
                <option value={500}>Medium · 500 (current)</option>
                <option value={700}>Bold · 700</option>
              </select>
            </label>
            <button
              className="text-button"
              onClick={() => {
                setFontId("current");
                setScaleId("current");
                setHeadingWeight(500);
              }}
            >
              Reset typography
            </button>
          </div>
          <p className="type-description" role="status">
            {fontCandidates[fontId].description} Changes apply throughout this
            page. Fonts are loaded locally; available weights may vary.
          </p>
        </section>

        <section
          id="spacing"
          className="study-section spacing-study"
          aria-labelledby="spacing-title"
        >
          <div className="section-heading">
            <h2 id="spacing-title">
              <span>05</span> Spacing & sizing
            </h2>
            <p>Approved Comfortable default</p>
          </div>
          <div
            className="theme-modes"
            role="group"
            aria-label="Component density"
          >
            {Object.entries(densityPresets).map(([id, preset]) => (
              <button
                key={id}
                type="button"
                aria-pressed={density === id}
                onClick={() => setDensity(id as Density)}
              >
                {preset.label}
              </button>
            ))}
          </div>
          <dl className="spacing-metrics" aria-live="polite">
            <div>
              <dt>Control minimum</dt>
              <dd>{spacing.controlHeight}px</dd>
            </div>
            <div>
              <dt>Label gap</dt>
              <dd>{spacing.labelGap}px</dd>
            </div>
            <div>
              <dt>Between fields</dt>
              <dd>{spacing.fieldGap}px</dd>
            </div>
            <div>
              <dt>Between groups</dt>
              <dd>{spacing.groupGap}px</dd>
            </div>
            <div>
              <dt>Panel padding</dt>
              <dd>{spacing.panelPadding}px</dd>
            </div>
          </dl>
          <div
            className="spacing-ruler"
            aria-label="Shared spacing scale in pixels"
          >
            {spacingScale.map((value) => (
              <div key={value}>
                <span
                  aria-hidden="true"
                  style={{ width: value, height: value }}
                />
                <code>{value}px</code>
              </div>
            ))}
          </div>
          <p className="type-description">
            Compare the controls below. Density changes padding and gaps, not
            font size. Controls can grow with their text; touch devices retain
            at least 44px button and input targets.
          </p>
        </section>

        <section
          id="shape"
          className="study-section"
          aria-labelledby="shape-title"
        >
          <div className="section-heading">
            <h2 id="shape-title">
              <span>06</span> Shape & depth
            </h2>
            <p>Approved Current geometry</p>
          </div>
          <div className="type-options">
            <label>
              Corners
              <select
                value={shape}
                onChange={(e) => setShape(e.target.value as Shape)}
              >
                {Object.entries(shapePresets).map(([id, preset]) => (
                  <option key={id} value={id}>
                    {preset.label} · {preset.control}px controls /{" "}
                    {preset.panel}px panels
                  </option>
                ))}
              </select>
            </label>
            <label>
              Control borders
              <select
                value={borderStyle}
                onChange={(e) => setBorderStyle(e.target.value as BorderStyle)}
              >
                <option value="standard">Standard · 1px</option>
                <option value="defined">Defined · 2px</option>
              </select>
            </label>
            <label>
              Panel depth
              <select
                value={elevation}
                onChange={(e) => setElevation(e.target.value as Elevation)}
              >
                <option value="flat">Flat · Current</option>
                <option value="raised">Subtle shadow</option>
              </select>
            </label>
            <button
              className="text-button"
              onClick={() => {
                setShape("current");
                setBorderStyle("standard");
                setElevation("flat");
              }}
            >
              Reset shape
            </button>
          </div>
          <p className="type-description">
            Compare the form and controls below. Corners affect controls and
            panels; depth affects the form panel. Focus rings and circular
            status symbols keep their existing shape.
          </p>
        </section>

        <section id="controls" className="study-section">
          <div className="section-heading">
            <h2>
              <span>01</span> Controls
            </h2>
            <p>Everyday pieces, in use.</p>
          </div>
          <div className="control-layout">
            <form
              className="profile"
              onSubmit={(e) => {
                e.preventDefault();
                setSavedName(name.trim());
                setSavedEmail(email);
                setMessage("Your details have been saved for this preview.");
              }}
            >
              <div className="profile-heading">
                <div className="avatar" aria-hidden="true">
                  {(name.trim() || "A").slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <h3>Your details</h3>
                  <p>A small place to try things out.</p>
                </div>
              </div>
              <TextField
                label="Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                pattern={".*\\S.*"}
              />
              <TextField
                label="Email address"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
              <div className="form-actions">
                <Button type="submit">
                  Save details <span aria-hidden="true">↗</span>
                </Button>
                <button
                  className="text-button"
                  type="button"
                  onClick={() => {
                    setName(savedName);
                    setEmail(savedEmail);
                    setMessage("Edits discarded.");
                  }}
                >
                  Discard edits
                </button>
              </div>
              <p className="form-message" role="status">
                {message || "Changes stay in this preview."}
              </p>
            </form>
            <div className="control-examples">
              <fieldset>
                <legend>Visibility</legend>
                <p className="help">Who can see your work?</p>
                <div className="choice-group">
                  {["Only me", "Team", "Everyone"].map((option) => (
                    <label
                      key={option}
                      className={
                        visibility === option ? "choice selected" : "choice"
                      }
                    >
                      <input
                        type="radio"
                        name="visibility"
                        value={option}
                        checked={visibility === option}
                        onChange={() => setVisibility(option)}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="preference">
                <Switch
                  label="Keep me in the loop"
                  checked={updates}
                  onCheckedChange={setUpdates}
                />
              </div>
              <div className="check-examples">
                <Checkbox
                  label="Show helpful hints"
                  checked={hints}
                  onChange={(e) => setHints(e.target.checked)}
                />
                <Checkbox
                  label="Reduce motion"
                  checked={reduceMotion}
                  onChange={(e) => setReduceMotion(e.target.checked)}
                />
              </div>
              <div className="button-examples">
                <Button
                  variant="secondary"
                  onClick={() =>
                    setMessage("Another item added to this preview.")
                  }
                >
                  Add another <span aria-hidden="true">+</span>
                </Button>
                <Button variant="neutral" disabled>
                  Unavailable
                </Button>
              </div>
              <p className="help">Try the controls, or tab through them.</p>
            </div>
          </div>
        </section>

        <div className="foundation-grid">
          <section id="type" className="study-section type-study">
            <div className="section-heading">
              <h2>
                <span>02</span> Type
              </h2>
              <p>Readable at a glance.</p>
            </div>
            <div className="type-sample">
              <span className="measure">
                {scale.heading} / {scale.headingLine}
              </span>
              <h3>Everything in its place.</h3>
            </div>
            <div className="type-sample">
              <span className="measure">
                {scale.body} / {scale.bodyLine}
              </span>
              <p>{readingText}</p>
            </div>
            <div className="type-sample">
              <span className="measure">
                {scale.labelSize} / {scale.labelLine}
              </span>
              <small>Last edited today at 10:42</small>
            </div>
            <div className="legibility-sample">
              <span>Distinct characters</span>
              <p>Il1 · O0 · rn m · a g · 0123456789</p>
              <span>Numbers and punctuation</span>
              <p>$1,249.00 · 10:42 · 87.5% · @ / &amp;</p>
            </div>
            <label className="sample-editor">
              Try your own text
              <textarea
                value={readingText}
                onChange={(e) => setReadingText(e.target.value)}
                rows={3}
              />
            </label>
          </section>
          <section id="color" className="study-section">
            <div className="section-heading">
              <h2>
                <span>03</span> Color
              </h2>
              <p>{selectedPalette.name} · Approved palette</p>
            </div>
            <div className="palette">
              {palette.map(([label, hex]) => (
                <div key={label}>
                  <div className="color-chip" style={{ background: hex }} />
                  <span>{label}</span>
                  <code>{hex}</code>
                </div>
              ))}
            </div>
          </section>
        </div>
        <section id="feedback" className="study-section">
          <div className="section-heading">
            <h2>
              <span>04</span> Feedback
            </h2>
            <p>Say what happened. Make the next step clear.</p>
          </div>
          <div className="feedback-grid">
            <div className="notice success">
              <span className="notice-symbol" aria-hidden="true">
                ✓
              </span>
              <div>
                <h3>All changes saved</h3>
                <p>You’re up to date.</p>
              </div>
            </div>
            <div className="notice warning">
              <span className="notice-symbol" aria-hidden="true">
                !
              </span>
              <div>
                <h3>A connection is needed</h3>
                <p>Your changes are waiting to sync.</p>
              </div>
            </div>
            <div className="notice error">
              <span className="notice-symbol" aria-hidden="true">
                !
              </span>
              <div>
                <h3>That email doesn’t look right</h3>
                <p>Check the address and try again.</p>
              </div>
            </div>
          </div>
        </section>
        <FoundationStudies
          motion={motion}
          setMotion={setMotion}
          reduced={reduceMotion}
          setReduced={setReduceMotion}
          summary={[
            ["Color", selectedPalette.name, "Approved"],
            [
              "Typography",
              `${fontCandidates[fontId].label} / ${typeScales[scaleId].label} / ${headingWeight} headings`,
              fontId === "current" &&
              scaleId === "current" &&
              headingWeight === 500
                ? "Approved"
                : "Comparison",
            ],
            [
              "Spacing",
              spacing.label,
              density === "comfortable" ? "Approved" : "Comparison",
            ],
            [
              "Shape",
              `${shapePresets[shape].label} / ${borderStyle} borders / ${elevation}`,
              shape === "current" &&
              borderStyle === "standard" &&
              elevation === "flat"
                ? "Approved"
                : "Comparison",
            ],
          ]}
        />
        <footer>
          Design System{" "}
          <span>Midnight + Daylight · Approved design-system base</span>
        </footer>
      </main>
    </div>
  );
}
