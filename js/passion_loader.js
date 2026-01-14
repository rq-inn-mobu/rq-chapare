// passion_loader.js
console.log("passion_loader.js loaded");

window.passionsMaster = [];

window.loadPassionCSV = async function (path) {
  const res = await fetch(path);
  const csvText = await res.text();

  Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    complete: (result) => {
      window.passionsMaster = result.data
        .map(row => row.JP_Passion_Name)
        .filter(Boolean);

      console.log("Passion CSV loaded:", passionsMaster.length);
    }
  });
};
