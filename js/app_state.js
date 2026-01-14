window.AppState = {
  lang: "JP",

  // ロード状態
  weaponsLoaded: false,

  // 武器選択
  selectedCategory: null,
  selectedWeapon: null,

  // ★ STEP5 追加
  damageInput: null,
  damageConfirmed: false
};

function resetAppState() {
  AppState.selectedCategory = null;
  AppState.selectedWeapon = null;
  AppState.damageInput = null;
  AppState.damageConfirmed = false;

  console.log("E-02 AppState reset");
}
// app_state.js
window.SkillCategoryMaster = [];
// app_state.js
window.appState = window.appState || {};
// 技能分野修正値（No_Skill_Category: number）
appState.skillCategoryModifiers = {};

// 技能分野入力 → state 反映
document.addEventListener("input", (e) => {
  const input = e.target;
  if (!input?.dataset?.skillCategory) return;

  const key = input.dataset.skillCategory;
  const val = Number(input.value);

  if (Number.isNaN(val) || val === 0) {
    delete appState.skillCategoryModifiers[key];
  } else {
    appState.skillCategoryModifiers[key] = val;
  }
});
AppState.weaponCategoryModifier = null;
AppState.additionalDamage = null;

