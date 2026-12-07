const elements = Object.fromEntries(['languageSelect','themeToggle','speechToggle','speechRateToggle','addCardButton','focusButton','shuffleButton','totalCount','knownCount','reviewCount','progressPercent','progressBar','searchInput','viewToggle','categoryTabs','resultsLabel','exportButton','importInput','resetButton','cardsContainer','emptyState','emptyAddButton','focusControls','previousCard','nextCard','focusPosition','cardDialog','cardForm','dialogTitle','closeDialog','cancelDialog','editingId','cardCategory','cardEmoji','cardImage','questionAr','answerAr','questionEn','answerEn','questionFr','answerFr','speechLanguage','speechText','cardNote','formError','toast'].map(id=>[id,document.getElementById(id)]));

let cards = [];
let activeCategory = 'all';
let searchTerm = '';
let focusMode = false;
let focusIndex = 0;
let autoSpeak = false;
let speechRate = 1;
let toastTimeout;
let currentUtteranceCard = null;
let settings = {language:'ar',theme:'dark'};

function t(key, replacements={}) {
  let value = translations[settings.language]?.[key] ?? translations.en[key] ?? key;
  for (const [name,replacement] of Object.entries(replacements)) value = value.replaceAll(`{${name}}`,String(replacement));
  return value;
}
function localized(value) {
  if (typeof value === 'string') return value;
  return value?.[settings.language] || value?.en || value?.ar || '';
}