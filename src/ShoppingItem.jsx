import "./App.css";

export default function ShoppingItem({
  vareNavn,
  vareAntall,
  setAntall,
  kjopt,
  setKjopt,
}) {
  return (
    <main className={"vareContainer"}>
      <>
        <input
          type="checkbox"
          name="hentetVare"
          className={"vareCheck"}
          checked={kjopt}
          onChange={(e) => {
            if (e.target.checked) {
              setKjopt(true);
            } else {
              setKjopt(false);
            }
          }}
        />
        {vareNavn}
      </>

      <input
        type="number"
        value={vareAntall}
        className={"vareAntall"}
        onChange={(e) => {
          setAntall(e.target.value);
        }}
      />
    </main>
  );
}
