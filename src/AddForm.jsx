import "./App.css";
import ShoppingItem from "./ShoppingItem.jsx";
import { useState } from "react";

export default function AddForm({
  vareListe,
  setVareListe,
  errorMelding,
  setErrorMelding,
}) {
  const [inputVareNavn, setInputNavn] = useState("");

  const [inputVareAntall, setInputAntall] = useState(1);

  const leggTilVare = () => {
    let feil = "";
    if (!inputVareAntall && !inputVareNavn) {
      feil = "Navn og antall må begge være fylt ut";
    } else if (!inputVareNavn) {
      feil = "Navn er ikke skrevet";
    } else if (!inputVareAntall) {
      feil = "antall kan ikke være tom";
    } else if (inputVareAntall <= 0) {
      feil = "antall kan ikke være 0 eller mindre";
    } else {
      feil = "";
    }

    console.log(inputVareNavn + inputVareAntall + errorMelding);
    if (!feil) {
      const nyVare = {
        vareNavn: inputVareNavn,
        vareAntall: inputVareAntall,
        kjoptVare: false,
      };
      setErrorMelding("");
      setVareListe([nyVare, ...vareListe]);
    } else {
      setErrorMelding(feil);
    }
  };

  return (
    <main className={"inputfield"}>
      <label htmlFor="vare"> Vare </label>
      <input
        type="text"
        name="vare"
        id="vare"
        value={inputVareNavn}
        onChange={(e) => {
          console.log(e.target.value);
          setInputNavn(e.target.value);
        }}
      />
      <label htmlFor="antall"> Antall </label>
      <input
        type="number"
        name="vare"
        id="antall"
        value={inputVareAntall}
        onChange={(e) => {
          console.log(e.target.value);
          setInputAntall(e.target.value);
        }}
      />

      <button className="Knapp" onClick={leggTilVare}>
        {" "}
        Legg til vare{" "}
      </button>
    </ main>
  );
}
