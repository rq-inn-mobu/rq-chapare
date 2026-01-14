/* =========================
   技能分野修正値 判定ユーティリティ
========================= */

/**
 * 分野修正値が「有効な数値入力」か判定
 * @param {any} value
 * @returns {boolean}
 */
function isValidSkillCategoryModifier(value) {
  if (value === "" || value === undefined || value === null) return false;
  if (value === "±%" || value === "±") return false;
  return !Number.isNaN(Number(value));
}

/**
 * 表示用フォーマット
 * @param {number|string} value
 * @returns {string} "+5％" / "0％" / "-5％"
 */
function formatSkillCategoryModifier(value) {
  const num = Number(value);
  const sign = num > 0 ? "+" : "";
  return `${sign}${num}％`;
}

// グローバル公開
window.isValidSkillCategoryModifier = isValidSkillCategoryModifier;
window.formatSkillCategoryModifier = formatSkillCategoryModifier;
