// skills_detail_builder.js
console.log("skills_detail_builder.js loaded");

// グローバル（全カテゴリをここに集約）
window.skillDetailList = window.skillDetailList || [];

/* =========================
   技能詳細CSV 読み込み（共通カムラ版）
========================= */
function loadSkillDetailCsv(path) {
  console.log("S-19-A CSV 読み込み開始:", path);

  return new Promise((resolve, reject) => {
    Papa.parse(path, {
      download: true,
      header: true,
      complete: (results) => {
        const raw = (results.data || []).filter(
          r => r && r.Skill_EN && r.Skill_JP
        );

        const normalized = raw.map((r) => {
          const baseRaw = (r.Base_Chance ?? "").toString().trim();
          const isNumberOnly = /^\d+(\.\d+)?$/.test(baseRaw);

          return {
            No_Skill_Category: r.No_Skill_Category,
            EN_Sort: Number(r.EN_Sort),
            JP_Sort: Number(r.JP_Sort),

            Skill_EN: r.Skill_EN,
            Skill_JP: r.Skill_JP,

            Base_Chance_Raw: baseRaw,
            Base_Chance_Type: isNumberOnly ? "fixed" : "formula",
            Base_Chance_Value: isNumberOnly ? Number(baseRaw) : baseRaw
          };
        });

        window.skillDetailList.push(...normalized);

        console.log("S-19-B 技能詳細生成:", normalized.length, "件");
        console.log("S-19-C skillDetailList total:", window.skillDetailList.length);

        resolve();
      },
      error: (err) => {
        console.error("S-19-ERR CSV 読み込み失敗:", err);
        reject(err);
      }
    });
  });
}

// グローバル公開
window.loadSkillDetailCsv = loadSkillDetailCsv;
