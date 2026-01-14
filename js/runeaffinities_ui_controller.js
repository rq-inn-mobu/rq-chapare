// =========================
// runeaffinities_ui_controller.js
// =========================
console.log("runeaffinities_ui_controller.js loaded");

function renderRuneAffinitiesInputs() {
  const area = document.getElementById("runeaffinity-input-area");
  if (!area) return;

  area.innerHTML = "";

  const inputs = [];

  RuneAffinitiesMaster.forEach(name => {
    const row = document.createElement("div");

    const label = document.createElement("span");
    label.textContent = name;

    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = "数値";

    inputs.push({ name, input });

    row.append(label, input);
    area.appendChild(row);
  });

  const btn = document.createElement("button");
  btn.textContent = "ルーンアフィニティ出力";

  btn.addEventListener("click", () => {
    const lines = [];

    inputs.forEach(p => {
      const v = p.input.value.trim();
      if (v === "") return;

      const n = Number(v);
      if (!Number.isFinite(n)) return;

      lines.push(`RQG<=${n} ${p.name}`);
    });

    if (lines.length > 0) {
  appendToChatPalette("ルーンアフィニティ");
  appendToChatPalette(lines.join("\n"));
}

  });

  area.appendChild(btn);
}

window.renderRuneAffinitiesInputs = renderRuneAffinitiesInputs;
