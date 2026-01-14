/* =========================
   Weapon Master Model
========================= */

/**
 * 言語別カテゴリ一覧取得
 * @param {"JP"|"EN"} lang
 */
function getWeaponCategories(lang) {
  const key = lang === "JP"
    ? "JP_Category_Name"
    : "EN_Category_Name";

  const set = new Set();

  weaponsMaster.forEach(w => {
    const v = w[key];
    if (!v) return;
    set.add(v);
  });

  return Array.from(set);
}
