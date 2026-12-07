function bindEvents() {
  const topbarMenu = document.getElementById('topbarMenu');
  topbarMenu.addEventListener('click',event=>{if(event.target.closest('button'))topbarMenu.open=false;});
  topbarMenu.addEventListener('change',event=>{if(event.target.matches('select'))topbarMenu.open=false;});
  document.addEventListener('click',event=>{if(!topbarMenu.contains(event.target))topbarMenu.open=false;});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')topbarMenu.open=false;});
  elements.languageSelect.addEventListener('change',()=>{settings.language=elements.languageSelect.value;saveSettings();applyLanguage();});
  elements.themeToggle.addEventListener('click',()=>{settings.theme=settings.theme==='dark'?'light':'dark';saveSettings();applyTheme();});
  elements.speechToggle.addEventListener('click',()=>{autoSpeak=!autoSpeak;if(!autoSpeak)stopSpeech();applyTheme();showToast(t('speechAuto')+': '+(autoSpeak?'ON':'OFF'));});
  elements.speechRateToggle.addEventListener('click',()=>{speechRate=speechRate===1?0.75:1;applyTheme();showToast(t('speechRate')+': '+(speechRate===1?'1×':'0.75×'));});
  elements.addCardButton.addEventListener('click',()=>openEditor());
  elements.emptyAddButton.addEventListener('click',()=>openEditor());
  elements.closeDialog.addEventListener('click',closeEditor);
  elements.cancelDialog.addEventListener('click',closeEditor);
  elements.cardForm.addEventListener('submit',handleSaveCard);
  elements.cardDialog.addEventListener('click',event=>{if(event.target===elements.cardDialog)closeEditor();});
  elements.searchInput.addEventListener('input',event=>{searchTerm=event.target.value;focusIndex=0;renderCards();});
  elements.viewToggle.addEventListener('click',()=>{focusMode=!focusMode;focusIndex=0;stopSpeech();renderCards();});
  elements.focusButton.addEventListener('click',()=>{focusMode=true;focusIndex=0;renderCards();document.querySelector('.library-section').scrollIntoView({behavior:'smooth'});});
  elements.shuffleButton.addEventListener('click',shuffleCards);
  elements.previousCard.addEventListener('click',()=>navigateFocus(-1));
  elements.nextCard.addEventListener('click',()=>navigateFocus(1));
  elements.exportButton.addEventListener('click',exportCards);
  elements.importInput.addEventListener('change',importCards);
  elements.resetButton.addEventListener('click',resetProgress);
  document.addEventListener('keydown',event=>{
    if(elements.cardDialog.open||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return;
    if(!focusMode)return;
    if(event.code==='Space'){event.preventDefault();const card=getFilteredCards()[focusIndex];const article=elements.cardsContainer.querySelector('.flashcard');if(card&&article)toggleCard(article,card);}
    else if(event.key==='ArrowLeft')navigateFocus(settings.language==='ar'?1:-1);
    else if(event.key==='ArrowRight')navigateFocus(settings.language==='ar'?-1:1);
    else if(event.key.toLowerCase()==='r'){const card=getFilteredCards()[focusIndex];if(card)speakCard(card);}
  });
}
function init() {
  try {const saved=localStorage.getItem(SETTINGS_KEY);if(saved){const parsed=JSON.parse(saved);if(['ar','en','fr'].includes(parsed.language))settings.language=parsed.language;if(['dark','light'].includes(parsed.theme))settings.theme=parsed.theme;}} catch(error){console.warn('Settings could not be loaded',error);}
  loadCards();bindEvents();applyTheme();applyLanguage();updateStats();
}
init();