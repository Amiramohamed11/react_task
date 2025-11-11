import React, { useState } from "react";
import dividerDesktop from "./assets/images/pattern-divider-desktop.svg";
import dividerMobile from "./assets/images/pattern-divider-mobile.svg";
import diceIcon from "./assets/images/icon-dice.svg";

export default function App() {
  const [advice, setAdvice] = useState("");
  const [adviceId, setAdviceId] = useState("");
  async function getAdvice() {
    const res = await fetch("https://api.adviceslip.com/advice");
    const data = await res.json();
    setAdvice(data.slip.advice);
    setAdviceId(data.slip.id);
  }
  return (
    <div className="container">
      <div className="card">
        <span className="advice-id">ADVICE #{adviceId}</span>
        <h1 className="advice-text">
          “{advice || "Click the dice to get advice"}”
        </h1>
        <picture>
          <source media="(max-width: 768px)" srcSet={dividerMobile} />
          <img src={dividerDesktop} alt="divider" className="divider" />
        </picture>
        <button className="dice-btn" onClick={getAdvice}>
          <img src={diceIcon} alt="dice" />
        </button>
      </div>
    </div>
  );
}
