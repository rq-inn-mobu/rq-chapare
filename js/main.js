// main.js
console.log("App start");

/* =========================
   初期起動
========================= */
document.addEventListener("DOMContentLoaded", async () => {
  console.log("DOMContentLoaded");

  /* ---------- マスター読み込み ---------- */

  // 武器
  if (window.loadWeaponsMaster) {
    await loadWeaponsMaster("./data/weapons_master.csv");
  }

 // （武器技能CSV 一括ロード）
if (window.loadWeaponSkillCSV) {
  await Promise.all([
    loadWeaponSkillCSV("./data/skills_weapon_melee.csv"),
    loadWeaponSkillCSV("./data/skills_weapon_missile.csv"),
    loadWeaponSkillCSV("./data/skills_weapon_natural.csv"),
    loadWeaponSkillCSV("./data/skills_weapon_shield.csv"),
  ]);
}

  // 技能分野（修正値）
  if (window.loadSkillCategoryMaster) {
    await loadSkillCategoryMaster("./data/skills_category_modifiers.csv");
  }

  // パッション
  if (window.loadPassionCSV) {
    await loadPassionCSV("./data/passin.csv");
  }

  if (window.renderPassionInputs) {
    renderPassionInputs();
  }
  // ルーンアフィニティ
  if (window.loadRuneAffinitiesCSV) {
    await loadRuneAffinitiesCSV("./data/rune_affinities.csv");
  }

  if (window.renderRuneAffinitiesInputs) {
    renderRuneAffinitiesInputs();
  }


  /* ---------- 技能詳細（全分野） ---------- */

  const skillDetailSources = [
    { path: "./data/skills_agility.csv",        en: "EN_Agility_Skills",        jp: "JP_Agility_Skills" },
    { path: "./data/skills_stealth.csv",        en: "EN_Stealth_Skills",        jp: "JP_Stealth_Skills" },
    { path: "./data/skills_communication.csv", en: "EN_Communication_Skills",  jp: "JP_Communication_Skills" },
    { path: "./data/skills_manipulation.csv",  en: "EN_Manipulation_Skills",   jp: "JP_Manipulation_Skills" },
    { path: "./data/skills_perception.csv",    en: "EN_Perception_Skills",     jp: "JP_Perception_Skills" },
    { path: "./data/skills_knowledge.csv",     en: "EN_Knowledge_Skills",      jp: "JP_Knowledge_Skills" },
    { path: "./data/skills_magic.csv",         en: "EN_Magic_Skills",          jp: "JP_Magic_Skills" },
  ];

  // 再読込時の混入防止
  window.skillDetailList = [];

  for (const src of skillDetailSources) {
    await loadSkillDetailCsv(src.path, src.en, src.jp);
  }

  /* ---------- 合流点（ここだけ1回） ---------- */

  if (window.rebuildFinalSkills) rebuildFinalSkills();
  if (window.renderSkillsList) renderSkillsList();
  
  
  // ★ 武器カテゴリUI 初期描画
  if (window.renderCategorySelect) {
    renderCategorySelect();
}
console.log("weaponSkillTables keys:", Object.keys(window.weaponSkillTables));
});

/* =========================
   PC名 出力
========================= */
document.getElementById("pcNameBtn")?.addEventListener("click", () => {
  const input = document.getElementById("pcNameInput");
  if (!input) return;

  const name = input.value.trim();
  if (!name) return;

  appendToChatPalette(`PC_Name ${name}`);
});

/* =========================
   完全初期化
========================= */
document.getElementById("clearBtn")?.addEventListener("click", () => {
  resetAppState();
  resetWeaponUI();
  console.log("E-02 Complete reset");
});

// 初期化
appState.skillCategoryModifiers = {};

// =========================
// Service Worker 登録（PWA）
// =========================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then(reg => {
        console.log("ServiceWorker registered:", reg.scope);
      })
      .catch(err => {
        console.error("ServiceWorker registration failed:", err);
      });
  });
}

// =========================
// Service Worker 登録
// =========================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then(reg => {
        console.log("ServiceWorker registered:", reg.scope);
      })
      .catch(err => {
        console.error("ServiceWorker registration failed:", err);
      });
  });
}
