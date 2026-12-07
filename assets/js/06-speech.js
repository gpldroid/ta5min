function toggleCard(article,card) {
  const flipped = article.classList.toggle('is-flipped');
  if (flipped && autoSpeak) speakCard(card);
  else if (!flipped && currentUtteranceCard===card.id) stopSpeech();
}
function speakCard(card) {
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {showToast(t('speechUnsupported'));return;}
  const speech = card.speechText || localized(card.answer);
  if (!speech) {showToast(t('noSpeechText'));return;}
  stopSpeech();
  const utterance = new SpeechSynthesisUtterance(speech);
  utterance.lang = card.speechLang || ({ar:'ar-SA',en:'en-US',fr:'fr-FR'}[settings.language]);
  utterance.rate = speechRate;
  currentUtteranceCard = card.id;
  utterance.onend = utterance.onerror = ()=>{if(currentUtteranceCard===card.id)currentUtteranceCard=null;};
  window.speechSynthesis.speak(utterance);
}
function stopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  currentUtteranceCard = null;
}
function setCardStatus(id,status) {
  const card = cards.find(item=>item.id===id);
  if (!card) return;
  card.status = card.status===status ? null : status;
  saveCards();updateStats();renderCards();
  if (focusMode && card.status==='known') {focusIndex=Math.min(focusIndex+1,Math.max(0,getFilteredCards().length-1));renderCards();}
}