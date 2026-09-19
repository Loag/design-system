"use client";

import { useState, type CSSProperties } from "react";

const palettes = [
  { name: "Arcade / midnight", dark: true, onAction: "#171925", description: "Deeper indigo surfaces with jewel-like blue, violet, jade, bronze, and moss. Original text colors stay clear.", colors: ["#10121c", "#191d2b", "#e2e8ff", "#aeb9d7", "#333c55", "#889ce7"], strong: "#889ce7", subtle: "#252c40", border: "#72809f", accents: ["#889ce7", "#bb8cdf", "#4bb9a6", "#d48f65", "#a8bb62"] },
  { name: "Arcade / daylight", description: "The light counterpart to Midnight: cool pale surfaces, indigo ink, and the same blue, violet, jade, bronze, and moss roles.", colors: ["#f1f3f9", "#ffffff", "#242b43", "#59647e", "#d4daea", "#3f55a4"], strong: "#3f55a4", subtle: "#e4e8f3", border: "#7c88a3", onAction: "#ffffff", dark: false, accents: ["#3f55a4", "#744196", "#146357", "#8d4925", "#4e6019"] },
];

export default function Home() {
  const [compact, setCompact] = useState(false);
  const [paletteIndex, setPaletteIndex] = useState(0);
  const selectedPalette = palettes[paletteIndex];
  const accents = selectedPalette.accents;
  const status = selectedPalette.dark ? ["#9ece6a", "#e0af68", "#f7768e"] : ["#42682d", "#855f12", "#a13b45"];
  const palette = ["Canvas", "Surface", "Ink", "Secondary", "Line", "Action"].map((label, i) => [label, selectedPalette.colors[i]]);
  palette.push(["Selection", accents[1]], ["Links", accents[2]], ["Success", status[0]], ["Warning", status[1]], ["Error", status[2]], ["Highlight", accents[3]]);
  palette.push(["Detail", accents[4]]);
  const theme = Object.fromEntries([
    ...["canvas", "surface", "ink", "secondary", "line", "action"].map((key, i) => [`--${key}`, selectedPalette.colors[i]]),
    ["--strong", selectedPalette.strong], ["--subtle", selectedPalette.subtle], ["--input-border", selectedPalette.border],
    ["--on-action", selectedPalette.onAction], ["colorScheme", selectedPalette.dark ? "dark" : "light"],
    ["--success", status[0]], ["--warning", status[1]], ["--error", status[2]],
    ...(accents ? [["--selection", accents[1]], ["--link", accents[2]], ["--highlight", accents[3]], ["--detail", accents[4]]] : []),
  ]) as CSSProperties;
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
    <div style={theme} className={`workbench tokyo-spectrum arcade-tonal${compact ? " compact" : ""}${reduceMotion ? " reduce-motion" : ""}${hints ? "" : " hide-hints"}`}>
      <aside className="index">
        <a className="identity" href="#top"><span className="identity-mark" aria-hidden="true" />Common core</a>
        <p className="index-caption">Design system / study 03</p>
        <nav aria-label="Specimens">
          <a href="#controls"><span>01</span> Controls</a>
          <a href="#type"><span>02</span> Type</a>
          <a href="#color"><span>03</span> Color</a>
          <a href="#feedback"><span>04</span> Feedback</a>
        </nav>
        <div className="index-note"><span className="little-dot" /> An open draft<p>Precise. Functional.<br />Effortless.</p></div>
      </aside>
      <main id="top">
        <header className="page-heading">
          <div><p className="section-label">A fresh starting point</p><h1>Make yourself at home.</h1><p>Familiar controls. A little room to breathe.</p></div>
          <label className="density"><input type="checkbox" checked={compact} onChange={e => setCompact(e.target.checked)} />Compact spacing</label>
        </header>
        <fieldset className="palette-picker">
          <legend>Theme</legend>
          <div className="theme-modes" role="group" aria-label="Primary theme appearance">
            <button type="button" aria-pressed={paletteIndex === 0} onClick={() => setPaletteIndex(0)}>Midnight · Dark</button>
            <button type="button" aria-pressed={paletteIndex === 1} onClick={() => setPaletteIndex(1)}>Daylight · Light</button>
          </div>
          <p className="help" role="status">{selectedPalette.description}</p>
          {accents && <div className="accent-study" aria-label="Five core colors">{accents.map((color, i) => <div key={color}><div style={{ background: `color-mix(in srgb, ${color} 12%, transparent)`, color, borderBottom: `2px solid ${color}` }} /><span>{["Action", "Selection", "Links", "Highlight", "Detail"][i]}</span><code>{color}</code></div>)}</div>}
        </fieldset>

        <section id="controls" className="study-section">
          <div className="section-heading"><h2><span>01</span> Controls</h2><p>Everyday pieces, in use.</p></div>
          <div className="control-layout">
            <form className="profile" onSubmit={e => { e.preventDefault(); setSavedName(name.trim()); setSavedEmail(email); setMessage("Your details have been saved for this preview."); }}>
              <div className="profile-heading"><div className="avatar" aria-hidden="true">{(name.trim() || "A").slice(0, 1).toUpperCase()}</div><div><h3>Your details</h3><p>A small place to try things out.</p></div></div>
              <label className="field"><span>Name</span><input required value={name} onChange={e => setName(e.target.value)} autoComplete="name" pattern=".*\S.*" /></label>
              <label className="field"><span>Email address</span><input required type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" /></label>
              <div className="form-actions"><button className="button primary" type="submit">Save details <span aria-hidden="true">↗</span></button><button className="text-button" type="button" onClick={() => {setName(savedName); setEmail(savedEmail); setMessage("Edits discarded.");}}>Discard edits</button></div>
              <p className="form-message" role="status">{message || "Changes stay in this preview."}</p>
            </form>
            <div className="control-examples">
              <fieldset><legend>Visibility</legend><p className="help">Who can see your work?</p><div className="choice-group">{["Only me", "Team", "Everyone"].map(option => <label key={option} className={visibility === option ? "choice selected" : "choice"}><input type="radio" name="visibility" value={option} checked={visibility === option} onChange={() => setVisibility(option)} />{option}</label>)}</div></fieldset>
              <div className="preference"><div><label htmlFor="updates">Keep me in the loop</label><p className="help">A summary when something changes.</p></div><button type="button" id="updates" className="toggle" role="switch" aria-checked={updates} onClick={() => setUpdates(!updates)}><span /></button></div>
              <div className="check-examples"><label><input type="checkbox" checked={hints} onChange={e => setHints(e.target.checked)} />Show helpful hints</label><label><input type="checkbox" checked={reduceMotion} onChange={e => setReduceMotion(e.target.checked)} />Reduce motion</label></div>
              <div className="button-examples"><button className="button secondary" onClick={() => setMessage("Another item added to this preview.")}>Add another <span aria-hidden="true">+</span></button><button className="button" disabled>Unavailable</button></div>
              <p className="help">Try the controls, or tab through them.</p>
            </div>
          </div>
        </section>

        <div className="foundation-grid">
          <section id="type" className="study-section type-study">
            <div className="section-heading"><h2><span>02</span> Type</h2><p>Readable at a glance.</p></div>
            <div className="type-sample"><span className="measure">28 / 34</span><h3>Everything in its place.</h3></div>
            <div className="type-sample"><span className="measure">16 / 26</span><p>Pick up where you left off. Your notes, files, and ideas are right here when you need them.</p></div>
            <div className="type-sample"><span className="measure">13 / 20</span><small>Last edited today at 10:42</small></div>
          </section>
          <section id="color" className="study-section">
            <div className="section-heading"><h2><span>03</span> Color</h2><p>{selectedPalette.name} · Approved palette</p></div>
            <div className="palette">{palette.map(([label, hex]) => <div key={label}><div className="color-chip" style={{background: hex}} /><span>{label}</span><code>{hex}</code></div>)}</div>
          </section>
        </div>
        <section id="feedback" className="study-section">
          <div className="section-heading"><h2><span>04</span> Feedback</h2><p>Say what happened. Make the next step clear.</p></div>
          <div className="feedback-grid">
            <div className="notice success"><span className="notice-symbol" aria-hidden="true">✓</span><div><h3>All changes saved</h3><p>You’re up to date.</p></div></div>
            <div className="notice warning"><span className="notice-symbol" aria-hidden="true">!</span><div><h3>A connection is needed</h3><p>Your changes are waiting to sync.</p></div></div>
            <div className="notice error"><span className="notice-symbol" aria-hidden="true">!</span><div><h3>That email doesn’t look right</h3><p>Check the address and try again.</p></div></div>
          </div>
        </section>
        <footer>Common core <span>Midnight + Daylight · Approved color foundation</span></footer>
      </main>
    </div>
  );
}
