// sw.js
// sw.js
const CACHE_NAME = "rq-chapare-v1";

// 初回でキャッシュするファイル
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",

  // JS
  "./js/main.js",
  "./js/app_state.js",
  "./js/chat_palette_builder.js",
  "./js/ability_check_controller.js",
  "./js/skills_builder.js",
  "./js/skills_detail_builder.js",
  "./js/skills_evaluator.js",
  "./js/skills_list_ui.js",
  "./js/skills_roll_output_controller.js",
  "./js/damagebonus_controller.js",
  "./js/passion_loader.js",
  "./js/passion_ui_controller.js",
  "./js/runeaffinities_loader.js",
  "./js/runeaffinities_ui_controller.js",
  "./js/weapons_master_model.js",
  "./js/weapons_master_loader.js",
  "./js/weapons_skill_loader.js",
  "./js/weapons_category_controller.js",
  "./js/weapons_selector_controller.js",
  "./js/damage_formula_builder.js",

  // CSV
  "./data/skills_category_modifiers.csv",
  "./data/passin.csv",
  "./data/rune_affinities.csv",
  "./data/weapons_master.csv",
  "./data/skills_weapon_melee.csv",
  "./data/skills_weapon_missile.csv",
  "./data/skills_weapon_natural.csv",
  "./data/skills_weapon_shield.csv",
  "./data/skills_agility.csv",
  "./data/skills_stealth.csv",
  "./data/skills_communication.csv",
  "./data/skills_manipulation.csv",
  "./data/skills_perception.csv",
  "./data/skills_knowledge.csv",
  "./data/skills_magic.csv",
];

// ========================
// install
// ========================
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
});

// ========================
// activate
// ========================
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
});

// ========================
// fetch
// ========================
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request);
    })
  );
});
