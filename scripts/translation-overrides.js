/**
 * D&D 5e — исправление русской терминологии для Foundry VTT V14.
 *
 * Назначение
 * ---------
 * Модуль дополняет перевод Russian Translation | Русский перевод от Phenomen,
 * не изменяя файлы самого модуля локализации или системы dnd5e.
 *
 * Как добавить перевод
 * --------------------
 * 1. Определите фактический ключ по английской локализации системы dnd5e.
 *    Ключи можно проверить в Data/systems/dnd5e/lang/en.json или в репозитории:
 *    https://github.com/foundryvtt/dnd5e
 * 2. Добавьте пару "ключ": "Нужный перевод" в TRANSLATION_OVERRIDES.
 *    Например: "DND5E.SkillAni": "Уход за животными",
 * 3. Если подпись берётся из CONFIG.DND5E, при необходимости добавьте запись в
 *    CONFIG_OVERRIDES или CONFIG_DICTIONARY_OVERRIDES. Не меняйте ID игровых
 *    сущностей (например ani, con, thunder): это внутренние идентификаторы.
 * 4. Увеличьте версию в module.json и добавьте заметку в CHANGELOG.md.
 * 5. Перезагрузите мир, откройте лист персонажа и проверьте результат.
 *
 * Важные детали
 * -------------
 * • DND5E.SkillPrc — Perception (Восприятие).
 * • DND5E.SkillPer — Persuasion (Убеждение), это другой навык.
 * • DND5E.SkillPrf — Performance (Выступление), не путать с Proficiency.
 * • DND5E.SpellLevel0 — категория заклинаний нулевого уровня (Заговоры),
 *   а не название отдельного заклинания.
 * • DND5E.ClassSaves / DND5E.SavingThrow — подписи спасбросков.
 * • DND5E.DAMAGE.Type.* — типы урона в современных версиях dnd5e.
 * • DND5E.Con* — названия состояний (conditions/statuses).
 * • У всплывающих описаний предметов/заклинаний может быть отдельный источник
 *   данных — этот патч не переписывает записи компендиумов.
 */

const MODULE_ID = "dnd5e-russian-terms";

/**
 * Основной словарь исправлений.
 * Слева — точный ключ локализации, справа — желаемый русскоязычный вариант.
 * Не переименовывайте ключи и не переводите их: ключи должны оставаться
 * английскими идентификаторами, используемыми системой.
 */
const TRANSLATION_OVERRIDES = {
  // Характеристика Constitution и её короткое обозначение.
  "DND5E.AbilityCon": "Телосложение",
  "DND5E.AbilityConAbbr": "ТЕЛ",

  // Бонус мастерства. В некоторых переводах для подписи на листе персонажа
  // используется общий ключ Proficiency, который переведён как «Умение».
  // Переопределяем общий и специализированные ключи, чтобы отображать
  // устойчивый термин «Бонус мастерства» и краткое обозначение «БМ».
  "DND5E.Proficiency": "Бонус мастерства",
  "DND5E.ProficiencyBonus": "Бонус мастерства",
  "DND5E.ProficiencyBonusAbbr": "БМ",

  // Навыки.
  "DND5E.SkillPrc": "Восприятие",
  "DND5E.SkillAni": "Уход за животными",
  "DND5E.SkillPrf": "Выступление",

  // Спасброски: заголовки и подписи в листах, предметах и описаниях действий.
  // ClassSaves — множественное число (например, заголовок списка спасбросков);
  // SavingThrow — единственное число; ActionSave — тип действия.
  "DND5E.ClassSaves": "Спасброски",
  "DND5E.SavingThrow": "Спасбросок",
  "DND5E.SavingThrowRoll": "Совершить спасбросок {ability}",
  "DND5E.SavingThrowShort": "Спасбросок",
  "DND5E.ActionSave": "Спасбросок",

  // Название группы заклинаний нулевого уровня. Это категория в книге
  // заклинаний, а не имя конкретного заклинания.
  "DND5E.SpellLevel0": "Заговоры",

  // Состояния. Формы выбраны по таблице рекомендуемой терминологии пользователя.
  "DND5E.ConUnconscious": "Бессознательный",
  "DND5E.ConIncapacitated": "Недееспособный",
  "DND5E.ConDeafened": "Оглохший",
  "DND5E.ConGrappled": "Схваченный",
  "DND5E.ConFrightened": "Испуганный",
  "DND5E.ConInvisible": "Невидимый",
  "DND5E.ConCharmed": "Очарованный",
  "DND5E.ConPetrified": "Окаменевший",
  "DND5E.ConPoisoned": "Отравленный",
  "DND5E.ConParalyzed": "Парализованный",
  "DND5E.ConBlinded": "Ослеплённый",
  "DND5E.ConExhaustion": "Истощение",
  "DND5E.ConStunned": "Ошеломлённый",

  // Типы урона: ключи относятся к вложенному разделу DND5E.DAMAGE.Type.
  "DND5E.DAMAGE.Type.Thunder": "Звук",
  "DND5E.DAMAGE.Type.Radiant": "Излучение",
  "DND5E.DAMAGE.Type.Lightning": "Электричество",
  "DND5E.DAMAGE.Type.Slashing": "Рубящий",
  "DND5E.DAMAGE.Type.Force": "Силовой"
};

/**
 * Точечные поправки CONFIG.DND5E.
 * Эти пути используются только если свойство существует в данной версии dnd5e.
 * Если свойство переименуют в новой версии, запись просто не применится.
 */
const CONFIG_OVERRIDES = [
  {
    path: ["DND5E", "abilities", "con", "label"],
    value: "Телосложение",
    description: "Полное название Constitution"
  },
  {
    path: ["DND5E", "abilities", "con", "abbreviation"],
    value: "ТЕЛ",
    description: "Короткая подпись Constitution"
  },
  {
    path: ["DND5E", "skills", "prc", "label"],
    value: "Восприятие",
    description: "Навык Perception"
  },
  {
    path: ["DND5E", "skills", "ani", "label"],
    value: "Уход за животными",
    description: "Навык Animal Handling"
  },
  {
    path: ["DND5E", "skills", "prf", "label"],
    value: "Выступление",
    description: "Навык Performance"
  }
];

/**
 * Поправки для словарей в CONFIG.DND5E. В разных версиях структуры dnd5e
 * элементы могут храниться в conditionTypes/damageTypes либо в альтернативных
 * коллекциях. Функция пробует только существующие коллекции и свойства.
 */
const CONFIG_DICTIONARY_OVERRIDES = [
  // Состояния: ID остаются английскими, изменяется только отображаемая подпись.
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "unconscious", value: "Бессознательный" },
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "incapacitated", value: "Недееспособный" },
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "deafened", value: "Оглохший" },
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "grappled", value: "Схваченный" },
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "frightened", value: "Испуганный" },
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "invisible", value: "Невидимый" },
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "charmed", value: "Очарованный" },
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "petrified", value: "Окаменевший" },
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "poisoned", value: "Отравленный" },
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "paralyzed", value: "Парализованный" },
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "blinded", value: "Ослеплённый" },
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "exhaustion", value: "Истощение" },
  { collections: [["DND5E", "conditionTypes"], ["DND5E", "conditions"], ["DND5E", "statusEffects"]], id: "stunned", value: "Ошеломлённый" },

  // Типы урона.
  { collections: [["DND5E", "damageTypes"]], id: "thunder", value: "Звук" },
  { collections: [["DND5E", "damageTypes"]], id: "radiant", value: "Излучение" },
  { collections: [["DND5E", "damageTypes"]], id: "lightning", value: "Электричество" },
  { collections: [["DND5E", "damageTypes"]], id: "slashing", value: "Рубящий" },
  { collections: [["DND5E", "damageTypes"]], id: "force", value: "Силовой" }
];

/** Возвращает свойство по массиву пути или undefined, если пути нет. */
function getExistingPath(root, path) {
  let target = root;
  for (const part of path) {
    if (target == null || (typeof target !== "object" && typeof target !== "function")
      || !(part in target)) return undefined;
    target = target[part];
  }
  return target;
}

/** Записывает значение по пути только в уже существующее свойство. */
function setExistingPath(root, path, value) {
  if (!root || !Array.isArray(path) || path.length === 0) return false;
  const parent = getExistingPath(root, path.slice(0, -1));
  const last = path[path.length - 1];
  if (parent == null || (typeof parent !== "object" && typeof parent !== "function")
    || !(last in parent)) return false;
  parent[last] = value;
  return true;
}

/**
 * Подменяет ключ локализации, поддерживая оба возможных представления словаря:
 * плоский ключ "DND5E.SkillPrc" и вложенный объект DND5E.SkillPrc.
 */
function setTranslation(root, dottedKey, value) {
  if (!root || typeof root !== "object") return false;
  // Если словарь хранит ключ как одну строку с точками, заменяем его напрямую.
  if (Object.prototype.hasOwnProperty.call(root, dottedKey)) root[dottedKey] = value;

  // Также устанавливаем вложенный путь для словарей, хранящихся как объекты.
  const parts = dottedKey.split(".");
  let target = root;
  for (const part of parts.slice(0, -1)) {
    if (!Object.prototype.hasOwnProperty.call(target, part)
      || target[part] == null || typeof target[part] !== "object") {
      target[part] = {};
    }
    target = target[part];
  }
  target[parts[parts.length - 1]] = value;
  return true;
}

/**
 * Изменяет название одной записи словаря CONFIG, не трогая её внутренний ID.
 * Поддерживает объекты {label/name/title: ...}, строки и массивы записей с id.
 */
function patchDictionaryEntry(collection, id, value) {
  if (!collection) return false;

  let entry;
  let replaceDirect = false;
  if (Array.isArray(collection)) {
    entry = collection.find(item => item && typeof item === "object"
      && [item.id, item.key, item.value].some(candidate => candidate === id));
  } else if (typeof collection === "object" && Object.prototype.hasOwnProperty.call(collection, id)) {
    entry = collection[id];
    replaceDirect = typeof entry === "string";
  } else {
    return false;
  }

  if (replaceDirect) {
    collection[id] = value;
    return true;
  }
  if (!entry || typeof entry !== "object") return false;

  let applied = false;
  for (const field of ["label", "name", "title", "displayName"]) {
    if (Object.prototype.hasOwnProperty.call(entry, field) && typeof entry[field] === "string") {
      entry[field] = value;
      applied = true;
    }
  }
  return applied;
}

/** Пытается изменить строку локализации в i18n-словаре. */
function applyTranslationOverrides() {
  const translations = game.i18n?.translations;
  if (!translations || typeof translations !== "object") return 0;
  let applied = 0;
  for (const [key, value] of Object.entries(TRANSLATION_OVERRIDES)) {
    if (setTranslation(translations, key, value)) applied += 1;
  }
  return applied;
}

/** Применяет точечные поправки к уже существующим свойствам CONFIG. */
function applyConfigPathOverrides() {
  if (game.system?.id !== "dnd5e" || !globalThis.CONFIG) return 0;
  let applied = 0;
  for (const override of CONFIG_OVERRIDES) {
    if (setExistingPath(globalThis.CONFIG, override.path, override.value)) applied += 1;
  }
  return applied;
}

/** Применяет поправки к словарям статусов и типов урона, если они доступны. */
function applyConfigDictionaryOverrides() {
  if (game.system?.id !== "dnd5e" || !globalThis.CONFIG) return 0;
  let applied = 0;
  for (const override of CONFIG_DICTIONARY_OVERRIDES) {
    for (const path of override.collections) {
      const collection = getExistingPath(globalThis.CONFIG, path);
      if (patchDictionaryEntry(collection, override.id, override.value)) applied += 1;
    }
  }
  return applied;
}

/** Точка применения. Функция идемпотентна и может вызываться повторно. */
function applyTerminologyOverrides(stage) {
  const translationsApplied = applyTranslationOverrides();
  const configPathsApplied = applyConfigPathOverrides();
  const configDictionariesApplied = applyConfigDictionaryOverrides();

  console.info(
    `${MODULE_ID} | ${stage}: локализационных поправок ${translationsApplied}/${Object.keys(TRANSLATION_OVERRIDES).length}; `
    + `точечных CONFIG ${configPathsApplied}/${CONFIG_OVERRIDES.length}; `
    + `словарей CONFIG ${configDictionariesApplied}/${CONFIG_DICTIONARY_OVERRIDES.length}.`
  );
}

// i18nInit выполняется после загрузки словарей переводов.
Hooks.once("i18nInit", () => applyTerminologyOverrides("i18nInit"));

// ready служит дополнительным этапом: некоторые значения CONFIG система
// формирует или локализует уже после инициализации словарей.
Hooks.once("ready", () => applyTerminologyOverrides("ready"));
