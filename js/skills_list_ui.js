// skills_list_ui.js
console.log("skills_list_ui.js loaded");

/* =========================
   技能1行の表示文字列生成
   ※ 一覧表示・チャット出力 共通
========================= */
function formatSkillLine(skill) {
  const label = skill.meta.Skill_JP;
  const baseValue = skill.result.baseValue;
  const modifier = skill.modifiers.category;
  const finalValue = skill.result.finalValue;

  const catNo = skill.meta.No_Skill_Category;
  const hasModifier = (appState.skillCategoryModifiers?.[catNo] !== undefined);

  if (!hasModifier) {
    return `RQG<=${baseValue} ${label}${baseValue}%`;
  }

  return `RQG<=${modifier}+${baseValue} ${label}${finalValue}%`;
}


/* =========================
   技能一覧 UI 描画
========================= */
function renderSkillsList() {
  const container = document.getElementById("skillsList");
  if (!container) return;

  container.innerHTML = "";

  if (!window.finalSkillList || !window.skillCategoryList) {
    container.textContent = "技能データ未生成";
    return;
  }

  window.skillCategoryList.forEach((category, index) => {

  // ★ 分野の前に空行（最初の分野以外）
  if (index !== 0) {
    container.appendChild(document.createElement("br"));
  }

    const catNo = category.No_Skill_Category;

    const section = document.createElement("div");
    section.className = "skill-category-block";

    // ▼ 分野修正値入力
    const modInput = document.createElement("input");
    modInput.type = "number";
    modInput.placeholder = "±%";
    modInput.value = appState.skillCategoryModifiers?.[catNo] ?? "";

    modInput.addEventListener("input", () => {
      appState.skillCategoryModifiers = appState.skillCategoryModifiers || {};
      if (modInput.value === "") {
        delete appState.skillCategoryModifiers[catNo];
      } else {
        appState.skillCategoryModifiers[catNo] = Number(modInput.value);
      }
      if (window.rebuildFinalSkills) window.rebuildFinalSkills();
    });

    // ▼ 分野ヘッダ（1行）
    const headerRow = document.createElement("div");

    const title = document.createElement("span");
    title.textContent = category.JP_Skills_CM + " ";

    headerRow.appendChild(title);
    headerRow.appendChild(modInput);
    section.appendChild(headerRow);

    // ▼ 技能行
    const skillsInCategory = window.finalSkillList.filter(
      s => s.meta.No_Skill_Category === catNo
    );

    skillsInCategory.forEach(skill => {
      const row = document.createElement("div");
      row.className = "skill-line";

      const name = document.createElement("span");
      name.textContent = skill.meta.Skill_JP;

      const input = document.createElement("input");
      input.type = "number";
      input.placeholder = "技能値";

      const key = skill.meta.Skill_EN;
      if (appState.skillValueOverrides?.[key] !== undefined) {
        input.value = appState.skillValueOverrides[key];
      }

      input.addEventListener("input", () => {
        appState.skillValueOverrides = appState.skillValueOverrides || {};
        if (input.value === "") {
          delete appState.skillValueOverrides[key];
        } else {
          appState.skillValueOverrides[key] = Number(input.value);
        }
        if (window.rebuildFinalSkills) window.rebuildFinalSkills();
      });

      row.appendChild(name);
      row.appendChild(input);
      section.appendChild(row);
    });

// 分野判定出力ボタン（技能一覧の「最後」）
const rollBtn = document.createElement("button");
rollBtn.textContent = "分野別判定 出力";

rollBtn.addEventListener("click", () => {
  if (window.outputSkillsBySingleCategory) {
    window.outputSkillsBySingleCategory(catNo);
  }
});

section.appendChild(rollBtn);
    container.appendChild(section);
  });
}


// グローバル公開
window.renderSkillsList = renderSkillsList;
window.formatSkillLine = formatSkillLine;
