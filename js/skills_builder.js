// skills_builder.js
window.skillCategoryList = [];

console.log("skills_builder.js loaded");

window.skillCategoryList = [];

/* =========================
   技能分野CSV 読み込み（await対応）
========================= */
function loadSkillCategoryMaster(path) {
  console.log("S-18-C CSV 読み込み開始:", path);

  return new Promise((resolve, reject) => {
    Papa.parse(path, {
      download: true,
      header: true,
      complete: (results) => {
        const raw = results.data || [];

        // ★ JP_Sort で昇順ソート
        const sorted = raw
          .filter(r => r && r.JP_Sort) // 念のため空行除外
          .sort((a, b) => Number(a.JP_Sort) - Number(b.JP_Sort));

        window.skillCategoryList = sorted;

        console.log("S-18-C JP_Sort 昇順:", sorted);

        const agility = sorted.find(r => r.No_Skill_Category === "1");
        console.log("S-18-D-① 運動技能分野:", agility);

        resolve();
      },
      error: (err) => {
        console.error("S-18-C CSV 読み込み失敗:", err);
        reject(err);
      }
    });
  });
}

// グローバル公開（main.js から呼ぶ）
window.loadSkillCategoryMaster = loadSkillCategoryMaster;

/* =========================
   技能分野修正値 入力UI
========================= */
function renderSkillCategoryInputs() {
  console.trace("renderSkillCategoryInputs called");

  const area = document.getElementById("skill-category-area");
  if (!area) return;

  // 毎回クリーンに描画（安全：入力中に呼ばれない設計）
  area.innerHTML = "";

  window.skillCategoryList.forEach((cat) => {
    const wrap = document.createElement("div");

    const label = document.createElement("label");
    label.textContent = cat.JP_Skills_CM + " ";

    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = "±%";
    input.dataset.skillCategory = cat.No_Skill_Category;

    // 初期値
    input.value = appState.skillCategoryModifiers?.[cat.No_Skill_Category] ?? "";

    // input：保存のみ（再計算しない）
    input.addEventListener("input", () => {
      appState.skillCategoryModifiers[cat.No_Skill_Category] = input.value;
    });

    // change：確定時のみ再計算
    input.addEventListener("change", () => {
      const raw = input.value.trim();
      appState.skillCategoryModifiers[cat.No_Skill_Category] =
        raw === "" ? undefined : Number(raw) || 0;

      rebuildFinalSkills();
    });

    label.appendChild(input);
    wrap.appendChild(label);
    area.appendChild(wrap);
  });
}

window.renderSkillCategoryInputs = renderSkillCategoryInputs;



console.log("skills_builder.js loaded");

function renderSkillCategoryInputs() {
  console.trace("renderSkillCategoryInputs called");
  const area = document.getElementById("skill-category-area");
  if (!area) return;

  window.skillCategoryList.forEach((cat) => {
    const wrap = document.createElement("div");

    const label = document.createElement("label");
    label.textContent = cat.JP_Skills_CM + " ";

    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = "±%";
    input.dataset.skillCategory = cat.No_Skill_Category;

    // 初期値
    input.value =
      appState.skillCategoryModifiers?.[cat.No_Skill_Category] ?? "";

    // 🔹 input：保存のみ（再計算しない）
    input.addEventListener("input", () => {
      appState.skillCategoryModifiers[cat.No_Skill_Category] = input.value;
    });

    // 🔹 change：確定時のみ再計算
    input.addEventListener("change", () => {
      const raw = input.value.trim();
      appState.skillCategoryModifiers[cat.No_Skill_Category] =
        raw === "" ? undefined : Number(raw) || 0;

      rebuildFinalSkills();
    });

    label.appendChild(input);
    wrap.appendChild(label);
    area.appendChild(wrap);
  });
}
