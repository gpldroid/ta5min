function applyLanguage() {
  const lang = settings.language;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  elements.languageSelect.value = lang;
  document.querySelectorAll('[data-i18n]').forEach(node => {
    const key = node.dataset.i18n;
    const translated = t(key);
    if (translated.includes('<span>')) node.innerHTML = translated;
    else node.textContent = translated;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node => node.placeholder = t(node.dataset.i18nPlaceholder));
  document.querySelectorAll('[data-i18n-aria-label]').forEach(node => node.setAttribute('aria-label',t(node.dataset.i18nAriaLabel)));
  document.querySelectorAll('[data-i18n-title]').forEach(node => node.title = t(node.dataset.i18nTitle));
  document.title = lang === 'ar' ? 'Ta5min — بطاقات التعلّم التفاعلية' : lang === 'fr' ? 'Ta5min — Cartes d’apprentissage' : 'Ta5min — Interactive learning cards';
  renderCategories();
  renderCards();
  updateStats();
}
function applyTheme() {
  document.body.dataset.theme = settings.theme;
  elements.themeToggle.textContent = settings.theme === 'dark' ? '☼' : '☾';
  elements.themeToggle.setAttribute('aria-label',settings.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  elements.speechToggle.setAttribute('aria-pressed',String(autoSpeak));
  elements.speechToggle.style.color = autoSpeak ? 'var(--green)' : 'var(--muted)';
  elements.speechToggle.title = t('speechAuto');
  elements.speechToggle.setAttribute('aria-label',t('speechAuto'));
  elements.speechRateToggle.textContent = speechRate === 1 ? '1×' : '0.75×';
  elements.speechRateToggle.title = t('speechRate');
}
function saveSettings() {
  try { localStorage.setItem(SETTINGS_KEY,JSON.stringify(settings)); } catch (error) { console.warn('Unable to save settings',error); }
}
function isValidCard(card) {
  if (!card || typeof card !== 'object' || Array.isArray(card)) return false;
  const validText = value => typeof value === 'string' && value.length <= 600;
  const validLocalized = value => typeof value === 'string' ? value.length <= 600 : value && typeof value === 'object' && ['ar','en','fr'].every(key => value[key] === undefined || validText(value[key]));
  const imageOkay = !card.image || (typeof card.image === 'string' && card.image.length <= 2048 && (()=>{try{return new URL(card.image).protocol === 'https:';}catch{return false;}})());
  return (typeof card.id === 'string' || typeof card.id === 'number') && ['languages','places','science','skills'].includes(card.category) && validLocalized(card.question) && validLocalized(card.answer) && imageOkay && (card.note === undefined || validLocalized(card.note)) && (card.status === null || card.status === 'known' || card.status === 'review');
}
function normalizeCard(card,index=0) {
  const question = typeof card.question === 'string' ? {ar:card.question,en:card.question,fr:card.question} : card.question;
  const answer = typeof card.answer === 'string' ? {ar:card.answer,en:card.answer,fr:card.answer} : card.answer;
  const note = typeof card.note === 'string' ? {ar:card.note,en:card.note,fr:card.note} : (card.note || {ar:'',en:'',fr:''});
  return {id:String(card.id ?? `import-${Date.now()}-${index}`),category:card.category,emoji:typeof card.emoji==='string'?card.emoji.slice(0,8):'💡',image:card.image || '',question,answer,speechText:typeof card.speechText==='string'?card.speechText.slice(0,300):'',speechLang:typeof card.speechLang==='string'?card.speechLang:'ar-SA',note,status:card.status === 'known' || card.status === 'review' ? card.status : null};
}
function migrateLegacyCards(legacy) {
  return legacy.map((card,index)=>normalizeCard({...card,category:({ 'لغات العالم':'languages','معالم ودول':'places','أدوات ومهن':'skills','طبيعة وعلوم':'science'}[card.category] || 'languages')},index));
}
function loadCards() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length <= MAX_CARDS && parsed.every(isValidCard)) { cards = parsed.map(normalizeCard); return; }
    }
    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (Array.isArray(parsed) && parsed.length <= MAX_CARDS) {
        const migrated = migrateLegacyCards(parsed).filter(isValidCard);
        if (migrated.length) { cards = migrated; saveCards(); return; }
      }
    }
  } catch (error) { console.warn('Stored cards could not be read; loading starter deck.',error); }
  cards = seedCards.map(normalizeCard);
  saveCards();
}
function saveCards() {
  try { localStorage.setItem(STORAGE_KEY,JSON.stringify(cards)); return true; }
  catch (error) { console.error('Unable to persist cards',error); showToast(t('storageError')); return false; }
}