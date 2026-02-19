import ShoppingItem from "./ShoppingItem.jsx";
export default function ShoppingList({
  vareListe,
  setVareListe,
  setErrorMelding,
}) {
  const oppdaterAntallIListe = (nyttAntall, index) => {
    let feil = "";
    if (!nyttAntall) {
      feil = "antall kan ikke være tom";
    } else if (nyttAntall <= 0) {
      feil = "antall kan ikke være 0 eller mindre";
    } else {
      feil = "";
    }

    if (!feil) {
      setErrorMelding("");

      const nyListe = [...vareListe];
      nyListe[index].vareAntall = nyttAntall;
      setVareListe(nyListe);
    } else {
      setErrorMelding(feil);
    }
  };

  const oppdaterKjoptListe = (hentet, index) => {
    const nyListe = [...vareListe];
    nyListe[index].kjoptVare = hentet;
    setVareListe(nyListe);
  };

  return (
    <>
      {vareListe.map((vare, index) => (
        <ShoppingItem
          key={index}
          vareNavn={vare.vareNavn}
          vareAntall={vare.vareAntall}
          kjopt={vare.kjoptVare}
          setKjopt={(verdi) => oppdaterKjoptListe(verdi, index)}
          setAntall={(verdi) => oppdaterAntallIListe(verdi, index)}
        />
      ))}
    </>
  );
}
