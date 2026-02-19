import "./App.css";
import AddForm from "./AddForm.jsx";
import ShoppingList from "./ShoppingList.jsx";

import { useState } from "react";

export default function HandelContainer() {
  const [errorMelding, setErrorMelding] = useState("");

  const [vareListe, setVareListe] = useState([
    {
      vareNavn: "Melk",
      vareAntall: 2,
      kjoptVare: true,
    },
    {
      vareNavn: "Brød",
      vareAntall: 1,
      kjoptVare: false,
    },
  ]);

  return (
    <main className={"container"}>
      <h1 className="tittel"> Handleliste </h1>
      <AddForm
        vareListe={vareListe}
        setVareListe={setVareListe}
        errorMelding={errorMelding}
        setErrorMelding={setErrorMelding}
      />

      <ShoppingList
        vareListe={vareListe}
        setVareListe={setVareListe}
        setErrorMelding={setErrorMelding}
      />

      {errorMelding && <p>{errorMelding}</p>}
    </main>
  );
}
