// skills_evaluator.js
window.appState = window.appState || {};
appState.skillValueOverrides = appState.skillValueOverrides || {};

/* =========================
   abilities（能力値）管理
   - appState.abilities を正とする
   - 未設定なら DOM から拾う（最小互換）
========================= */
window.appState = window.appState || {};
appState.abilities = appState.abilities || {}; // { STR, CON, SIZ, DEX, INT, POW, CHA }

function getAbilityFromDom(key) {
  const map = {
    STR: "strInput",
    CON: "conInput",
    SIZ: "sizInput",
    DEX: "dexInput",
    INT: "intInput",
    POW: "powInput",
    CHA: "chaInput"
  };
  const id = map[key];
  const el = document.getElementById(id);
  if (!el) return null;
  const n = Number(el.value);
  return Number.isFinite(n) ? n : null;
}

function getAbilitiesSnapshot() {
  const keys = ["STR", "CON", "SIZ", "DEX", "INT", "POW", "CHA"];
  const out = {};
  keys.forEach(k => {
    const v =
      (appState.abilities[k] ?? null) ??
      getAbilityFromDom(k);
    out[k] = (Number.isFinite(v) ? v : 0);
  });
  return out;
}

/* =========================
   Base_Chance 評価
   - fixed: 数値
   - formula: "DEX*2" "STR+DEX" など
   ルール:
   - 許可トークン: STR CON SIZ DEX INT POW CHA 数字 + - * / ( )
========================= */
function evalBaseChance(baseRaw, abilities) {
  if (baseRaw == null) return 0;

  const raw = String(baseRaw).trim();
  if (!raw) return 0;

  // 数値のみ
  if (/^\d+(\.\d+)?$/.test(raw)) {
    return Number(raw);
  }

  // 能力値名を数値に置換（単語境界で安全に）
  let expr = raw.toUpperCase();
  const allowedKeys = ["STR", "CON", "SIZ", "DEX", "INT", "POW", "CHA"];

  allowedKeys.forEach(k => {
    expr = expr.replace(new RegExp(`\\b${k}\\b`, "g"), String(abilities[k] ?? 0));
  });

  // 許可文字以外が混ざってたら 0 に落とす（安全策）
  if (!/^[0-9+\-*/().\s]+$/.test(expr)) {
    console.warn("S-20-WARN invalid base chance expr:", raw);
    return 0;
  }

  // 評価（Function 使用：上のホワイトリストで安全化）
  try {
    // eslint-disable-next-line no-new-func
    const val = Function(`"use strict"; return (${expr});`)();
    if (!Number.isFinite(val)) return 0;
    return val;
  } catch (e) {
    console.warn("S-20-WARN eval failed:", raw, e);
    return 0;
  }
}

/* =========================
   FinalSkill 生成（Cで決めた形）
========================= */
function buildFinalSkill(skillDetail, categoryIndex, catModifier, abilities) {
  const catNo = skillDetail.No_Skill_Category;
  const cat = categoryIndex[catNo];

  const categoryJP = cat?.JP_Skills_Category ?? cat?.JP_Skills_CM ?? "(カテゴリ不明)";

  const baseRaw = skillDetail.Base_Chance_Raw ?? "";
  const baseType = skillDetail.Base_Chance_Type ?? "fixed";
  // ===== baseValue 決定（入力最優先） =====

// ===== baseValue 決定（入力最優先） =====
const skillKey = skillDetail.Skill_EN;
const overrideRaw = appState.skillValueOverrides?.[skillKey];

let baseValue;

// ① 技能値の直接入力があれば最優先
if (Number.isFinite(overrideRaw)) {
  baseValue = overrideRaw;
}
// ② 特殊技能（式）
else if (baseType === "formula") {
  baseValue = evalBaseChance(baseRaw, abilities);
}
// ③ 一般技能（固定値）
else if (
  baseType === "fixed" &&
  typeof skillDetail.Base_Chance_Value === "number"
) {
  baseValue = skillDetail.Base_Chance_Value;
}
// ④ 保険
else {
  baseValue = 0;
}


  const totalModifier = Number(catModifier ?? 0) || 0;
  const finalValue = Math.max(0, Math.floor(baseValue + totalModifier));

  return {
    meta: {
      No_Skill_Category: catNo,
      Category_JP: categoryJP,

      Skill_EN: skillDetail.Skill_EN,
      Skill_JP: skillDetail.Skill_JP,

      EN_Sort: skillDetail.EN_Sort,
      JP_Sort: skillDetail.JP_Sort
    },

    base: {
    raw: baseRaw,
    type: baseType,
    value: baseValue,
    source: Number.isFinite(overrideRaw)
        ? "input"
        : baseType === "formula"
        ? "formula"
        : "fixed"
    },


    modifiers: {
      category: totalModifier,
      situational: 0,
      temporary: 0
    },

    result: {
      baseValue: baseValue,
      totalModifier: totalModifier,
      finalValue: finalValue
    }
  };
}

/* =========================
   FinalSkill 一括再生成
========================= */
function rebuildFinalSkills() {
  if (!window.skillDetailList?.length) {
    console.warn("S-20-A final skills skipped: skillDetailList empty");
    return;
  }
  if (!window.skillCategoryList?.length) {
    console.warn("S-20-A final skills skipped: skillCategoryList empty");
    return;
  }

  // カテゴリ索引
  const categoryIndex = {};
  window.skillCategoryList.forEach(c => {
    categoryIndex[c.No_Skill_Category] = c;
  });

  const abilities = getAbilitiesSnapshot();

  window.finalSkillList = window.skillDetailList.map(d => {
    const catMod = (appState.skillCategoryModifiers?.[d.No_Skill_Category] ?? 0);
    return buildFinalSkill(d, categoryIndex, catMod, abilities);
  });

window.finalSkillList.sort((a, b) => {
  // ① 技能分野の並び（skills_category_modifiers.csv の JP_Sort）
  const catA = categoryIndex[a.meta.No_Skill_Category]?.JP_Sort ?? 0;
  const catB = categoryIndex[b.meta.No_Skill_Category]?.JP_Sort ?? 0;
  if (catA !== catB) return catA - catB;

  // ② 分野内の技能並び（各 skills_xxx.csv の JP_Sort）
  const skillA = a.meta.JP_Sort ?? 0;
  const skillB = b.meta.JP_Sort ?? 0;
  if (skillA !== skillB) return skillA - skillB;

  // ③ 最終保険（同値時のみ）
  return a.meta.Skill_JP.localeCompare(b.meta.Skill_JP, "ja");
});


  console.log("S-20-B finalSkillList generated:", window.finalSkillList.length);

}

// グローバル公開
window.rebuildFinalSkills = rebuildFinalSkills;

/* =========================
   入力変化で能力値を state に反映（最小）
   ※ ability側をまだ state統合してない前提の救済
========================= */
["strInput","conInput","sizInput","dexInput","intInput","powInput","chaInput"]
  .forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    el.addEventListener("input", () => {
      const keyMap = {
        strInput: "STR",
        conInput: "CON",
        sizInput: "SIZ",
        dexInput: "DEX",
        intInput: "INT",
        powInput: "POW",
        chaInput: "CHA"
      };

      const key = keyMap[id];
      const n = Number(el.value);

      if (Number.isFinite(n)) {
        appState.abilities[key] = n;
      } else {
        delete appState.abilities[key];
      }

      rebuildFinalSkills();
    });
  });
