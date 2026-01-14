/* =========================
   Weapons Category Controller
   STEP1: カテゴリselect表示＋change確認
========================= */

function renderCategorySelect() {
  const area = document.getElementById("weapon-category-area");
  if (!area) {
    console.error("weapon-category-area が見つかりません");
    return;
  }

  // 初期化
  area.innerHTML = "";

  // ★ Step D：武器修正値入力を先に描画
  if (window.renderWeaponCategoryModifierInput) {
    renderWeaponCategoryModifierInput();
  }
  
  // カテゴリ取得（JP固定／あとで切替）
  const categories = getWeaponCategories("JP");
  console.log("カテゴリ一覧:", categories);

  // select生成
  const select = document.createElement("select");
  select.id = "weapon-category-select";

  // 先頭ダミー
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "カテゴリを選択";
  select.appendChild(placeholder);

  // option追加
  categories.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });

// ★STEP1 + STEP2 の本体
select.addEventListener("change", (e) => {
  const selectedCategory = e.target.value;
  console.log("選択カテゴリ:", selectedCategory);

  // ★STEP2：武器セレクト描画
  renderWeaponSelect(selectedCategory);
});


  area.appendChild(select);
}
/* =========================
   武器修正値（操作と同じ）入力
========================= */
function renderWeaponCategoryModifierInput() {
  const area = document.getElementById("weapon-category-area");
  if (!area) return;

  const box = document.createElement("div");
  box.className = "weapon-category-modifier";

  const label = document.createElement("div");
  label.textContent = "武器修正値（操作と同じ）";

  const input = document.createElement("input");
  input.type = "number";
  input.placeholder = "±%";

  input.addEventListener("input", () => {
    const raw = input.value.trim();

    if (raw === "") {
      AppState.weaponCategoryModifier = null;
    } else {
      const n = Number(raw);
      AppState.weaponCategoryModifier = Number.isFinite(n) ? n : null;
    }

    console.log(
      "武器修正値 state:",
      AppState.weaponCategoryModifier
    );
  });

  box.append(label, input);

  // ※ まだどこにも挿入しない（Step Dで制御）
  area.appendChild(box);
}
