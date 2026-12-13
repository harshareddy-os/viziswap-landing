import { Phone, Mail, Globe } from "./Icon";
export function BizCard({ name, role, company, tone = "blue", className = "" }) {
  const initials = (name || "").trim().split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase() || "?";
  return (
    <div className={`bizcard tone-${tone} ${className}`}>
      <div className="bizcard-head">
        <div className="avatar">{initials}</div>
        <div><strong>{name || "Your name"}</strong><span>{[role, company].filter(Boolean).join(" · ") || "Role · Company"}</span></div>
      </div>
      <div className="bizcard-foot">
        <span className="icons"><Phone size={15} /><Mail size={15} /><Globe size={15} /></span>
        <small>ViziSwap</small>
      </div>
    </div>
  );
}
// Deterministic QR-style pattern, purely illustrative (not scannable)
export function QR() {
  const n = 11;
  const cells = Array.from({ length: n * n }, (_, i) => {
    const x = i % n, y = Math.floor(i / n);
    return (x < 3 && y < 3) || (x > 7 && y < 3) || (x < 3 && y > 7) || (x * 7 + y * 13 + x * y) % 3 === 0;
  });
  return <div className="qr" aria-hidden="true">{cells.map((on, i) => <i key={i} className={on ? "on" : ""} />)}</div>;
}
export function PhoneFrame({ title, children }) {
  return (
    <div className="phone" role="img" aria-label={`App screen: ${title}`}>
      <div className="phone-screen"><div className="phone-bar">{title}</div>{children}</div>
    </div>
  );
}
