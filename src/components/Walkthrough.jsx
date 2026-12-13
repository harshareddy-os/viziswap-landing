import { useState } from "react";
import { steps } from "../data";
import { BizCard, QR, PhoneFrame } from "./Cards";
const me = { name: "Asha Rao", role: "Designer", company: "Studio Nine", tone: "sun" };
const screens = [
  () => (<><BizCard {...me} /><i className="skeleton" /><i className="skeleton short" /><button className="mini">Save card</button></>),
  () => (<><QR /><p className="cap">Scan to receive my card</p><button className="mini">Copy link</button></>),
  () => (<><BizCard name="Kiran Shah" role="Founder" company="Loomly" tone="ink" /><BizCard name="Meera Iyer" role="Recruiter" company="Northwind" tone="blush" /><p className="toast">Card saved</p></>),
];
export default function Walkthrough() {
  const [step, setStep] = useState(0);
  const Screen = screens[step];
  return (
    <section className="section dark" id="how">
      <div className="wrap">
        <h2>Swap cards in three steps</h2>
        <p className="sub">Select a step to see its screen.</p>
        <div className="walk">
          <ol className="stepper">
            {steps.map((s, i) => (
              <li key={s.title}>
                <button className="stepbtn" aria-pressed={step === i} onClick={() => setStep(i)}>
                  <span className="num">{i + 1}</span>
                  <span><h3>{s.title}</h3><p>{s.text}</p></span>
                </button>
              </li>
            ))}
          </ol>
          <PhoneFrame title={steps[step].screen}><div className="screen" key={step}><Screen /></div></PhoneFrame>
        </div>
      </div>
    </section>
  );
}
