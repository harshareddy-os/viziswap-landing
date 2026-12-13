import { useState } from "react";
import { PlayButton } from "./Brand";
import { BizCard } from "./Cards";
const tones = [["sun", "Sunflower"], ["blush", "Blush"], ["white", "White"], ["ink", "Ink"]];
const fields = [["name", "Name", 2], ["role", "Role", 1], ["company", "Company", 1]];
const theirs = { name: "Kiran Shah", role: "Founder", company: "Loomly", tone: "ink" };

export default function Hero() {
  const [me, setMe] = useState({ name: "Asha Rao", role: "Designer", company: "Studio Nine", tone: "sun" });
  const [swapped, setSwapped] = useState(false);
  const update = (key) => (e) => setMe({ ...me, [key]: e.target.value });

  return (
    <section className="hero" id="top">
      <div className="wrap hero-in">
        <div>
          <h1>Hand over your details, not a paper card.</h1>
          <p className="lead">ViziSwap turns your business card into something you can share in seconds, and saves the card of everyone you meet.</p>
          <div className="cta-row">
            <PlayButton variant="sun" />
            <a className="btn btn-outline" href="#how">See how it works</a>
          </div>
          <p className="note">Android app, on Google Play</p>
        </div>

        <div className="demo">
          <p className="demo-title">Try it: build a card, then swap</p>
          <div className="fields">
            {fields.map(([key, label, span]) => (
              <div className="field" key={key} style={{ gridColumn: `span ${span}` }}>
                <label htmlFor={`f-${key}`}>{label}</label>
                <input id={`f-${key}`} value={me[key]} maxLength={22} onChange={update(key)} autoComplete="off" />
              </div>
            ))}
          </div>
          <fieldset className="swatches">
            <legend>Card colour</legend>
            {tones.map(([t, label]) => (
              <label key={t} className={`sw tone-${t}`}>
                <input type="radio" name="tone" checked={me.tone === t} onChange={() => setMe({ ...me, tone: t })} />
                <span className="sr">{label}</span>
              </label>
            ))}
          </fieldset>
          <div className={"stage" + (swapped ? " swapped" : "")}>
            <BizCard className="mine" {...me} />
            <BizCard className="theirs" {...theirs} />
          </div>
          <button className="btn btn-ink full" onClick={() => setSwapped(!swapped)}>{swapped ? "Swap again" : "Swap cards with Kiran"}</button>
          <p className="status" aria-live="polite">
            {swapped ? "Kiran's card is saved to your contacts, and yours went to Kiran." : "A demo of the idea. Nothing is sent."}
          </p>
        </div>
      </div>
    </section>
  );
}
