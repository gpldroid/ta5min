function openEditor(card=null) {
  elements.cardForm.reset();
  elements.editingId.value = card?.id || '';
  elements.dialogTitle.textContent = card ? t('editCard') : t('createCard');
  elements.cardCategory.value = card?.category || 'languages';
  elements.cardEmoji.value = card?.emoji || '💡';
  elements.cardImage.value = card?.image || '';
  elements.questionAr.value = card?.question?.ar || '';
  elements.answerAr.value = card?.answer?.ar || '';
  elements.questionEn.value = card?.question?.en || '';
  elements.answerEn.value = card?.answer?.en || '';
  elements.questionFr.value = card?.question?.fr || '';
  elements.answerFr.value = card?.answer?.fr || '';
  elements.speechLanguage.value = card?.speechLang || 'ar-SA';
  elements.speechText.value = card?.speechText || '';
  elements.cardNote.value = card?.note?.[settings.language] || card?.note?.ar || '';
  elements.formError.textContent = '';
  elements.cardDialog.showModal();
}
function closeEditor() { if (elements.cardDialog.open) elements.cardDialog.close(); }
function handleSaveCard(event) {
  event.preventDefault();
  const question = {ar:elements.questionAr.value.trim(),en:elements.questionEn.value.trim(),fr:elements.questionFr.value.trim()};
  const answer = {ar:elements.answerAr.value.trim(),en:elements.answerEn.value.trim(),fr:elements.answerFr.value.trim()};
  if (!question.ar || !answer.ar) {elements.formError.textContent = t('questionAr')+' / '+t('answerAr');return;}
  let image = elements.cardImage.value.trim();
  if (image) {try {const url=new URL(image);if(url.protocol!=='https:')throw new Error();} catch {elements.formError.textContent=t('imageUrl')+' — HTTPS';return;}}
  const id = elements.editingId.value || `card-${crypto.randomUUID()}`;
  const previous = cards.find(card=>card.id===id);
  const card = normalizeCard({id,category:elements.cardCategory.value,emoji:elements.cardEmoji.value.trim()||'💡',image,question,answer,speechLang:elements.speechLanguage.value,speechText:elements.speechText.value.trim(),note:{ar:elements.cardNote.value.trim(),en:elements.cardNote.value.trim(),fr:elements.cardNote.value.trim()},status:previous?.status??null});
  if (previous) cards = cards.map(item=>item.id===id?card:item); else {if(cards.length>=MAX_CARDS){elements.formError.textContent=`${MAX_CARDS}`;return;}cards.unshift(card);}
  saveCards();activeCategory='all';searchTerm='';elements.searchInput.value='';focusIndex=0;renderCategories();updateStats();renderCards();closeEditor();showToast(t(previous?'updated':'added'));
}
function deleteCard(id) {
  if (!window.confirm(t('confirmDelete'))) return;
  cards=cards.filter(card=>card.id!==id);saveCards();renderCategories();updateStats();renderCards();showToast(t('deleted'));
}