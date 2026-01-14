// weapons_master_loader.js
window.weaponsMaster = [];

window.loadWeaponsMaster = async function (path) {
  const response = await fetch(path);
  const csvText = await response.text();

  Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    complete: (result) => {
      window.weaponsMaster = result.data;
      console.log("Weapons loaded:", window.weaponsMaster.length);
    }
  });
};

// ★カテゴリ一覧取得
window.getWeaponCategories = function (lang) {
  const key = lang === "JP" ? "JP_Category_Name" : "EN_Category_Name";
  const set = new Set();

  window.weaponsMaster.forEach(w => {
    if (w[key]) set.add(w[key]);
  });

  return Array.from(set);
};

// ★カテゴリ別武器取得
window.getWeaponsByCategory = function (lang, category) {
  const catKey = lang === "JP" ? "JP_Category_Name" : "EN_Category_Name";
  const nameKey = lang === "JP" ? "JP_Weapon_Name" : "EN_Weapon_Name";

  return window.weaponsMaster
    .filter(w => w[catKey] === category)
    .map(w => ({
  Weapon_No: w.Weapon_No,                    // ★追加
  Weapon_Name: w[nameKey],
  Link_Category: w.Link_Category,             // ★後続で使うので追加
  Plus_Damage_Bonus: Number(w.Plus_Damage_Bonus || 0)
}));

};
