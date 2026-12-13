import { compare, features, uses } from "../data";
import Icon from "./Icon";
import { Logo, PlayButton } from "./Brand";
import { BizCard, QR } from "./Cards";

export function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <h2>A paper card only works until it doesn't.</h2>
        <p className="sub">ViziSwap is a digital business card app. You build your card once, share it with a scan or a link, and the other person can send theirs back. It fixes the parts of networking that paper never could.</p>
        <table className="compare">
          <thead><tr><th scope="col">A paper card</th><th scope="col">ViziSwap</th></tr></thead>
          <tbody>{compare.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section className="section tint" id="features">
      <div className="wrap">
        <h2>What you get in the app</h2>
        <div className="bento">
          {features.map((f) => (
            <article key={f.title} className={`bento-item tone-${f.tone}`} style={{ "--span": f.span }}>
              <span className="ficon"><Icon name={f.icon} /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              {f.visual === "card" && <div className="bento-visual"><BizCard name="Asha Rao" role="Designer" company="Studio Nine" tone="white" /></div>}
              {f.visual === "qr" && <div className="bento-visual"><QR /></div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Uses() {
  return (
    <section className="section" id="uses">
      <div className="wrap">
        <h2>Who it's for</h2>
        <ul className="uses">{uses.map(([who, what]) => <li key={who}><h3>{who}</h3><p>{what}</p></li>)}</ul>
      </div>
    </section>
  );
}

export function Download() {
  return (
    <section className="section tight" id="download">
      <div className="wrap final">
        <div>
          <h2>Your next introduction can be one scan.</h2>
          <p>Create your card in a couple of minutes. ViziSwap is available for Android.</p>
          <PlayButton variant="ink" />
        </div>
        <div className="final-cards" aria-hidden="true">
          <BizCard className="fc1" name="Asha Rao" role="Designer" company="Studio Nine" tone="blue" />
          <BizCard className="fc2" name="Kiran Shah" role="Founder" company="Loomly" tone="white" />
        </div>
      </div>
    </section>
  );
}

export const Footer = () => (
  <footer className="footer">
    <div className="wrap footer-in"><Logo /><span>© {new Date().getFullYear()} ViziSwap, a product of OrganiMind</span></div>
  </footer>
);
