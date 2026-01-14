// ability_check_controller.js

const ABILITIES = [
  { key: "STR", inputId: "strInput" },
  { key: "CON", inputId: "conInput" },
  { key: "SIZ", inputId: "sizInput" },
  { key: "DEX", inputId: "dexInput" },
  { key: "INT", inputId: "intInput" },
  { key: "POW", inputId: "powInput" },
  { key: "CHA", inputId: "chaInput" }
];

function buildAbilityLine(key, value) {
  return `RQG<=${value}*5 ${key}×5`;
}

document.getElementById("abilityAllBtn")?.addEventListener("click", () => {
  const lines = [];

  // 見出し
  lines.push("能力値判定(×5)");

  ABILITIES.forEach(a => {
    const input = document.getElementById(a.inputId);
    if (!input) return;

    const value = Number(input.value);
    if (!value) return;

    const line = buildAbilityLine(a.key, value);
    lines.push(line);

    console.log(`${a.key}判定 出力:`, line);
  });

  appendToChatPalette(lines.join("\n"));

  console.log("能力値まとめ出力 完了");
});

document.getElementById("resistanceAllBtn")?.addEventListener("click", () => {
  const lines = [];

  lines.push("抵抗判定");

  ABILITIES.forEach(a => {
    const input = document.getElementById(a.inputId);
    if (!input) return;

    const value = Number(input.value);
    if (!value) return;

    const line = `RES(${value}-) ${a.key}`;
    lines.push(line);

    console.log(`${a.key}抵抗判定 出力:`, line);
  });

  appendToChatPalette(lines.join("\n"));

  console.log("抵抗判定まとめ出力 完了");
});
