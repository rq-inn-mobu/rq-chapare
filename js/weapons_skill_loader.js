// =========================
// weapons_skill_loader.js
// =========================

console.log("weapons_skill_loader.js loaded");

// linkCategory -> { weaponNo -> skillRow }
window.weaponSkillTables = {};

// CSV読み込み
window.loadWeaponSkillCSV = async function (path) {
  const response = await fetch(path);
  const csvText = await response.text();

  Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    complete: (result) => {
      const table = {};

      result.data.forEach(row => {
        const weaponNo = Number(row.Weapon_No);
        if (!weaponNo) return;

        table[weaponNo] = {
          Skill_JP: row.Skill_JP,
          Base_Chace: Number(row.Base_Chace)
        };
      });

      const csvName = path.split("/").pop();
      window.weaponSkillTables[csvName] = table;

      console.log("Weapon Skill CSV loaded:", csvName);


      console.log("Weapon Skill CSV loaded:", path);
    }
  });
};
