import { useState } from "react";
import { Menu, X } from "./Icon";
import { Logo, PlayButton } from "./Brand";
import useActiveSection from "../hooks/useActiveSection";
const links = [["Why ViziSwap", "about"], ["Features", "features"], ["How it works", "how"], ["Who it's for", "uses"]];
const ids = links.map(([, id]) => id);
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Logo />
        <nav className={"nav-links" + (open ? " open" : "")} aria-label="Main">
          {links.map(([t, id]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>{t}</a>
          ))}
          <PlayButton />
        </nav>
        <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
