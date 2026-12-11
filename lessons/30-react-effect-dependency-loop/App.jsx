import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
const ITEMS = ["Milk", "Bread", "Batteries"];
window.lab = {bad: {effects: 0, updates: 0}, observe: {effects: 0}, stable: {effects: 0}};
function BoundedBad() {
  const [visible, setVisible] = useState([]);
  const updates = useRef(0);
  const options = {prefix: "B"};
  useEffect(() => {
    window.lab.bad.effects++;
    if (updates.current === 3) return;
    updates.current++;
    window.lab.bad.updates++;
    setVisible(ITEMS.filter(item => item.startsWith(options.prefix)));
  }, [options]);
  return <section><h2>Both links: stopped after three updates</h2>
    <output data-bad>{visible.join(", ")}</output></section>;
}
function ObserveOnly() {
  const [clicks, setClicks] = useState(0);
  const options = {prefix: "B"};
  useEffect(() => { window.lab.observe.effects++; }, [options]);
  return <section><h2>New dependency, no Effect state update</h2>
    <button onClick={() => setClicks(n => n + 1)}>Render once</button>
    <output data-observe>{clicks}</output></section>;
}
function StableOnce() {
  const [visible, setVisible] = useState([]);
  const prefix = "B";
  useEffect(() => {
    window.lab.stable.effects++;
    setVisible(ITEMS.filter(item => item.startsWith(prefix)));
  }, [prefix]);
  return <section><h2>State update, unchanged primitive dependency</h2>
    <output data-stable>{visible.join(", ")}</output></section>;
}
function Derived() {
  const [prefix, setPrefix] = useState("B");
  const visible = ITEMS.filter(item => item.startsWith(prefix));
  return <section><h2>Derived during rendering: no Effect</h2>
    <label>Prefix <select value={prefix} onChange={e => setPrefix(e.target.value)}>
      <option value="B">B</option><option value="M">M</option>
    </select></label><output data-derived>{visible.join(", ")}</output></section>;
}
createRoot(document.getElementById("root")).render(<main>
  <h1>Which two links make this Effect repeat?</h1>
  <p>The first case is deliberately incorrect and bounded for inspection. Counts use this non-Strict diagnostic mount.</p>
  <BoundedBad /><ObserveOnly /><StableOnce /><Derived />
</main>);
