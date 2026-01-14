// skills_controller.js
console.log("skills_controller.js loaded");


/* =========================
   技能分野修正値 出力
========================= */
document.getElementById("skillsCategoryBtn")
  ?.addEventListener("click", () => {
    const inputs = document.querySelectorAll("[data-skill-category]");

    inputs.forEach((input) => {
  const catNo = input.dataset.skillCategory;
  const raw = input.value.trim();

  // ① 空欄・±% → 未定義（stateから消す）
  if (raw === "" || raw === "±%") {
    delete appState.skillCategoryModifiers[catNo];
    return;
  }

  // ② 数値化
  const val = Number(raw);
  if (!Number.isFinite(val)) {
    delete appState.skillCategoryModifiers[catNo];
    return;
  }

  // ③ state に数値として保存（0 含む）
  appState.skillCategoryModifiers[catNo] = val;

  // ④ 出力
  const cat = window.skillCategoryList.find(
    r => r.No_Skill_Category === catNo
  );
  if (!cat) return;

  appendToChatPalette(
    `++${cat.JP_Skills_CM}（${val > 0 ? "+" : ""}${val}％）++`
  );
});


    console.log("S-18-D-③ 技能分野修正値 出力");
  });