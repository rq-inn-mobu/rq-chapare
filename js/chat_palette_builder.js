// chat_palette_builder.js
console.log("chat_palette_builder.js loaded");

/* =========================
   内部ユーティリティ
========================= */
function scrollChatPaletteToBottom() {
  const textarea = document.getElementById("manualInput");
  if (!textarea) return;
  textarea.scrollTop = textarea.scrollHeight;
}

/* =========================
   追記出力（既存を残す）
========================= */
function appendToChatPalette(txt) {
  const textarea = document.getElementById("manualInput");
  if (!textarea || !txt) return;

  if (textarea.value.trim() === "") {
    textarea.value = txt;
  } else {
    textarea.value += "\n" + txt;
  }

  // ★ 追加：常に最新行を表示
  scrollChatPaletteToBottom();

  console.log("D-02 追記:", txt);
}

/* =========================
   全置換出力（能力値など）
========================= */
function outputChatPalette(txt) {
  const textarea = document.getElementById("manualInput");
  if (!textarea || !txt) return;

  textarea.value = txt;

  // ★ 追加：置換後も最下部へ
  scrollChatPaletteToBottom();

  console.log("D-01 textarea 出力完了");
}

// ★ 公開
window.appendToChatPalette = appendToChatPalette;
window.outputChatPalette = outputChatPalette;

/* =========================
   武器ロール構築
========================= */
function buildWeaponSkillLine() {
  const sel = AppState.selectedWeapon;
  if (!sel) return "";

  const table = weaponSkillTables[sel.linkCategory];
  if (!table) {
    console.warn("weapon skill table not found:", sel.linkCategory);
    return "";
  }

  const skillRow = table[sel.weaponNo];
  if (!skillRow) {
    console.warn("weapon skill row not found:", sel.weaponNo);
    return "";
  }

  const baseChance = Number(skillRow.Base_Chace);
  const skillName = skillRow.Skill_JP;

  const skillValue = AppState.weaponSkillValue ?? null;
  const categoryModifier = AppState.weaponCategoryModifier ?? null;

  const hasMod = categoryModifier !== null;
  const hasSkill = skillValue !== null;

  let expr;
  let total;

  if (hasMod && hasSkill) {
    expr = `${categoryModifier}+${skillValue}`;
    total = categoryModifier + skillValue;
  } else if (hasMod && !hasSkill) {
    expr = `${categoryModifier}+${baseChance}`;
    total = categoryModifier + baseChance;
  } else if (!hasMod && hasSkill) {
    expr = `${skillValue}`;
    total = skillValue;
  } else {
    expr = `${baseChance}`;
    total = baseChance;
  }

  return `RQG<=${expr} ${skillName}${total}％`;
}

function buildWeaponRollBlock() {
  const lines = [];

  // ★ 見出し行を追加
  lines.push("武器判定");

  // 技能行
  const skillLine = buildWeaponSkillLine();
  if (skillLine) lines.push(skillLine);

  // ダメージ行
  if (AppState.damageConfirmed) {
    let dmg = buildDamageExpression(AppState.damageInput);
    if (!dmg) return lines.join("\n");

    // 追加ダメージ（±1d4 等）
    if (
      AppState.additionalDamage &&
      AppState.selectedWeapon?.plusDamageBonus === 1
    ) {
      dmg += AppState.additionalDamage;
    }

    lines.push(`${dmg} ${AppState.selectedWeapon.weaponNameJP}`);
  }

  return lines.join("\n");
}


// ★ 公開
window.buildWeaponRollBlock = buildWeaponRollBlock;
/* =========================
   コピー機能
========================= */
function copyChatPalette() {
  const textarea = document.getElementById("manualInput");
  if (!textarea) return;

  const text = textarea.value;
  if (!text) return;

  navigator.clipboard.writeText(text)
    .then(() => {
      console.log("コピー完了");
    })
    .catch(err => {
      console.error("コピー失敗:", err);
    });
}

// DOMロード後にイベント登録
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("copyBtn");
  if (!btn) return;

  btn.addEventListener("click", copyChatPalette);
});

/* =========================
   完全初期化
========================= */
function clearChatPalette() {
  if (!confirm("すべての入力・出力を初期化します。よろしいですか？")) return;

  // ① 出力テキストを消す
  const textarea = document.getElementById("manualInput");
  if (textarea) textarea.value = "";

  // ② すべての input / textarea を初期化
  document.querySelectorAll("input, textarea").forEach(el => {
    if (el.type === "button" || el.type === "submit") return;
    el.value = "";
  });

  // ③ AppState を初期化（存在する場合）
  if (window.AppState) {
    Object.keys(AppState).forEach(key => {
      AppState[key] = null;
    });
  }

  console.log("完全初期化：入力・出力・状態をリセット");
}

/* =========================
   完全初期化ボタン結線
========================= */
document.addEventListener("DOMContentLoaded", () => {
  const clearBtn = document.getElementById("clearBtn");
  if (!clearBtn) {
    console.warn("clearBtn not found");
    return;
  }

  clearBtn.addEventListener("click", clearChatPalette);
});
