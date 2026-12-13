import { PLAY_URL } from "../data";
import { Repeat } from "./Icon";
export const Logo = () => (
  <a className="logo" href="#top" aria-label="ViziSwap home"><span className="logo-mark"><Repeat size={18} /></span>ViziSwap</a>
);
export const PlayButton = ({ variant = "primary" }) => (
  <a className={`btn btn-${variant}`} href={PLAY_URL} target="_blank" rel="noopener noreferrer">Get it on Google Play</a>
);
