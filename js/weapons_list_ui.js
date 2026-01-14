/* =========================
 weapons_list_ui.js
========================= */

console.log("weapons_list_ui.js loaded");

function renderWeaponRollButton() {
  const area = document.getElementById("weapon-select-area");
  if (!area) return;

  const btn = document.createElement("button");
  btn.textContent = "武器判定出力";

  btn.addEventListener("click", () => {
    const txt = buildWeaponRollBlock();
    if (txt) appendToChatPalette(txt);
  });

  area.appendChild(btn);
}
renderWeaponRollButton();
