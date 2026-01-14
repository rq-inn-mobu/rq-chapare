// =========================
// weapons_selector_controller.js
// =========================



function resetWeaponUI() {
  const weaponArea = document.getElementById("weapon-select-area");
  if (weaponArea) weaponArea.innerHTML = "";

  const skillArea = document.getElementById("weapon-skill-input-area");
  if (skillArea) skillArea.innerHTML = "";

  const damageArea = document.getElementById("weapon-damage-input-area");
  if (damageArea) damageArea.innerHTML = "";

  console.log("E-02 Weapon UI reset");
}

function renderWeaponSelect(category) {
  console.log("武器select描画:", category);

  const area = document.getElementById("weapon-select-area");
  if (!area) return;

  const old = document.getElementById("weapon-select");
  if (old) old.remove();

  const weapons = getWeaponsByCategory(AppState.lang, category);
  console.log("武器一覧:", weapons);

  const select = document.createElement("select");
  select.id = "weapon-select";

  const defaultOpt = document.createElement("option");
  defaultOpt.value = "";
  defaultOpt.textContent = "武器を選択";
  select.appendChild(defaultOpt);

  weapons.forEach(w => {
    const opt = document.createElement("option");
    opt.value = w.Weapon_No;
    opt.textContent = w.Weapon_Name;

    opt.dataset.plusDb = w.Plus_Damage_Bonus;
    opt.dataset.weaponDamage = w.Weapon_Damage;

    select.appendChild(opt);
  });

  area.appendChild(select);

  select.addEventListener("change", e => {
  const opt = e.target.selectedOptions[0];
  if (!opt || !opt.value) return;

  // option.value = Weapon_No
  const weaponNo = opt.value;

const weaponRow = window.weaponsMaster.find(
  w =>
    String(w.Weapon_No) === String(weaponNo) &&
    w.JP_Category_Name === category
);

  if (!weaponRow) {
    console.warn("weaponRow not found by Weapon_No:", weaponNo);
    return;
  }

  AppState.selectedWeapon = {
    weaponNameJP: `${weaponRow.JP_Weapon_Name}`,
    weaponNo: Number(weaponRow.Weapon_No),
    linkCategory: weaponRow.Link_Category,
    plusDamageBonus: Number(weaponRow.Plus_Damage_Bonus || 0)
  };

  console.log("選択武器 state:", AppState.selectedWeapon);

  const hasDb = AppState.selectedWeapon.plusDamageBonus >= 1;
  renderWeaponSkillInput();

});

}

function renderDamageInput(hasDb) {
  const area = document.getElementById("weapon-damage-input-area");

  if (!area) return;

  // ▼ ダイス入力専用エリアを探す
let diceArea = document.getElementById("damage-dice-area");

// なければ作成
if (!diceArea) {
  diceArea = document.createElement("div");
  diceArea.id = "damage-dice-area";
  area.appendChild(diceArea);
}

// ダイス入力部分だけ初期化
diceArea.innerHTML = "";


  const box = document.createElement("div");

  const diceSelect = document.createElement("select");
  ["d4","d6","d8","d10","d12","d20"].forEach(d => {
    const o = document.createElement("option");
    o.value = d;
    o.textContent = d;
    diceSelect.appendChild(o);
  });

  const countInput = document.createElement("input");
  countInput.type = "number";
  countInput.min = 1;
  countInput.value = 1;

  const bonusInput = document.createElement("input");
  bonusInput.type = "number";
  bonusInput.placeholder = "修正値（任意）";

  box.append(
  document.createTextNode(" 個数 "),
  countInput,
  document.createTextNode(" ダイス "),
  diceSelect,
  document.createTextNode(" 修正 "),
  bonusInput,
);


  diceArea.appendChild(box);
  // ▼ 武器判定出力ボタン（最終確定）
const rollBtn = document.createElement("button");
rollBtn.textContent = "武器判定出力";

rollBtn.addEventListener("click", () => {
  // ダイス入力を state に反映
  AppState.damageInput = {
    hasDb,
    diceType: diceSelect.value,
    diceCount: Number(countInput.value || 1),
    flatBonus: Number(bonusInput.value || 0)
  };
  AppState.damageConfirmed = true;

  const block = buildWeaponRollBlock();
  if (!block) return;

  appendToChatPalette(block);
  console.log("武器判定出力:", block);
});

diceArea.appendChild(rollBtn);

}

/* =========================
   武器技能値入力UI
========================= */
function renderWeaponSkillInput() {
  const area = document.getElementById("weapon-skill-input-area");
  if (!area) return;

  area.innerHTML = ""; // ← 技能UIだけ初期化


// 既存UIは残したままダイス入力を追加
  const sel = AppState.selectedWeapon;

  console.log("linkCategory:", sel.linkCategory);
  console.log("skill tables keys:", Object.keys(weaponSkillTables));


  if (!sel) return;

  // 武器技能CSVから Skill_JP を取得
const csvName = sel.linkCategory; // ← そのまま CSV名
const table = weaponSkillTables[csvName];

  console.log("weaponNo:", sel.weaponNo, "table:", table);


if (!table) {
  renderNoSkillLabel(area);
  return;
}

const skillRow = table[sel.weaponNo];
if (!skillRow) {
  renderNoSkillLabel(area);
  return;
}


  const box = document.createElement("div");

  const label = document.createElement("span");
  label.textContent = skillRow.Skill_JP;

  const input = document.createElement("input");
  input.type = "number";
  input.placeholder = "技能値";

  input.addEventListener("input", () => {
    const raw = input.value.trim();
    AppState.weaponSkillValue =
      raw === "" ? null : Number(raw);

    console.log(
      "武器技能値 state:",
      AppState.weaponSkillValue
    );
  });

  const btn = document.createElement("button");
  btn.textContent = "ダメージ登録へ";

  // ★ このボタンでは判定出力しない
  btn.addEventListener("click", () => {
    renderDamageInput(
      sel.plusDamageBonus >= 1
    );
  });

  box.append(label, input, btn);
  area.appendChild(box);
}
function renderNoSkillLabel(area) {
  const box = document.createElement("div");
  box.textContent = "（対応する技能なし）";
  box.className = "no-skill";
  area.appendChild(box);

  // state を必ずリセット
  AppState.weaponSkillValue = null;
}
