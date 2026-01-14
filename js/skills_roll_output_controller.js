// skills_roll_output_controller.js
console.log("skills_roll_output_controller.js loaded");

/* =========================
   技能ロール出力（技能分野ごと）
========================= */
function outputSkillsByCategory() {
    let isFirstCategory = true;
  if (!window.finalSkillList || window.finalSkillList.length === 0) return;
  if (!window.skillCategoryList || window.skillCategoryList.length === 0) return;

  // カテゴリ索引
  const categoryIndex = {};
  window.skillCategoryList.forEach(cat => {
    categoryIndex[cat.No_Skill_Category] = cat;
  });

  // 技能をカテゴリごとにまとめる
  const grouped = {};
  window.finalSkillList.forEach(skill => {
    const catNo = skill.meta.No_Skill_Category;
    if (!grouped[catNo]) grouped[catNo] = [];
    grouped[catNo].push(skill);
  });

  // skills_category_modifiers.csv の JP_Sort 順で出力
  window.skillCategoryList.forEach(cat => {
    const catNo = cat.No_Skill_Category;
    const skills = grouped[catNo];
    if (!skills || skills.length === 0) return;

    const modRaw = appState.skillCategoryModifiers?.[catNo];
    const hasModifier = modRaw !== undefined;
    const mod = Number(modRaw) || 0;

    // ▼ 見出し行
    const header = hasModifier
      ? `${cat.JP_Skills_CM}（${mod > 0 ? "+" : ""}${mod}％）`
      : `${cat.JP_Skills_CM}`;

    // ▼ 分野間に1行空ける（最初以外）
    if (!isFirstCategory) {
      appendToChatPalette(" ");
    }

    appendToChatPalette(header);

    // ▼ 見出しと技能の間は空けない
    isFirstCategory = false;


    // ▼ 技能行
    skills.forEach(skill => {
      const line = formatSkillLine(skill);
      appendToChatPalette(line);
    });
  });
}

/* =========================
   ボタン接続
========================= */
document
  .getElementById("skillRollOutputBtn")
  ?.addEventListener("click", () => {
    outputSkillsByCategory();
  });
/* =========================
   技能ロール出力（単一分野）
========================= */
function outputSkillsBySingleCategory(catNo) {
  if (!window.finalSkillList?.length) return;
  if (!window.skillCategoryList?.length) return;

  const category = window.skillCategoryList.find(
    c => c.No_Skill_Category === catNo
  );
  if (!category) return;

  const skills = window.finalSkillList.filter(
    s => s.meta.No_Skill_Category === catNo
  );
  if (skills.length === 0) return;

  const modRaw = appState.skillCategoryModifiers?.[catNo];
  const hasModifier = modRaw !== undefined;
  const mod = Number(modRaw) || 0;

  // 見出し
  const header = hasModifier
    ? `${category.JP_Skills_CM}（${mod > 0 ? "+" : ""}${mod}％）`
    : `${category.JP_Skills_CM}`;

  appendToChatPalette(header);

  skills.forEach(skill => {
    appendToChatPalette(formatSkillLine(skill));
  });
}

// ★ 正式に公開
window.outputSkillsBySingleCategory = outputSkillsBySingleCategory;
