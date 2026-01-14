// runeaffinities_loader.js
console.log("runeaffinities_loader.js loaded");

window.RuneAffinitiesMaster = [];

window.loadRuneAffinitiesCSV = async function (path) {
  const res = await fetch(path);
  const csvText = await res.text();

  Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    complete: (result) => {
      window.RuneAffinitiesMaster = result.data
        .map(row => row.JP_Rune_Name)
        .filter(Boolean);

      console.log(
        "Rune Affinities CSV loaded:",
        window.RuneAffinitiesMaster.length
      );
    }
  });
};

