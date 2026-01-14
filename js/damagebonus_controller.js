console.log("damagebonus_controller.js loaded");

function renderAdditionalDamageUI() {
  const area = document.getElementById("additional-damage-area");
  if (!area) return;

  area.innerHTML = "";

  const signSelect = document.createElement("select");
  ["", "+", "-"].forEach(v => {
    const o = document.createElement("option");
    o.value = v;
    o.textContent = v || "±";
    signSelect.appendChild(o);
  });

  const countInput = document.createElement("input");
  countInput.type = "number";
  countInput.min = 1;
  countInput.placeholder = "個数";

  const diceSelect = document.createElement("select");
  ["", "d4", "d6"].forEach(d => {
    const o = document.createElement("option");
    o.value = d;
    o.textContent = d || "ダイス";
    diceSelect.appendChild(o);
  });

  function updateState() {
    const sign = signSelect.value;
    const count = Number(countInput.value);
    const dice = diceSelect.value;

    if (!sign || !count || !dice) {
      AppState.additionalDamage = null;
      return;
    }

    AppState.additionalDamage = `${sign}${count}${dice}`;
    console.log("追加ダメージ state:", AppState.additionalDamage);
  }

  signSelect.addEventListener("change", updateState);
  countInput.addEventListener("input", updateState);
  diceSelect.addEventListener("change", updateState);

  area.append(signSelect, countInput, diceSelect);
}


// 初期描画
renderAdditionalDamageUI();
