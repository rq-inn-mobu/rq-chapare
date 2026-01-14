// =========================
// passion_ui_controller.js
// =========================
console.log("passion_ui_controller.js loaded");

function renderPassionInputs() {
  const area = document.getElementById("passion-input-area");
  if (!area) return;

  area.innerHTML = "";

  const inputs = [];

  passionsMaster.forEach(name => {


    const rowDiv = document.createElement("div");

    const label = document.createElement("span");
    label.textContent = name;

    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = "数値";

    inputs.push({ name, input });

    rowDiv.append(label, input);
    area.appendChild(rowDiv);
  });

  const btn = document.createElement("button");
  btn.textContent = "パッション出力";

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
        appendToChatPalette("パッション");
        appendToChatPalette(lines.join("\n"));
      }

  });

  area.appendChild(btn);
}

window.renderPassionInputs = renderPassionInputs;
