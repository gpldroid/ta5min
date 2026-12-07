function createCardFace(card,flipped) {
  const article = createElement('article',`flashcard${flipped?' is-flipped':''}`);
  article.tabIndex = 0;
  article.setAttribute('role','group');
  article.setAttribute('aria-label',`${localized(card.question)} — ${t('tapToFlip')}`);
  const inner = createElement('div','card-inner');
  const front = createElement('div','card-face card-front');
  const imageWrap = createElement('div','card-image-wrap');
  const emoji = createElement('span','card-emoji',card.emoji || '💡');
  emoji.hidden = Boolean(card.image);
  imageWrap.append(emoji);
  if (card.image) {
    const image = createElement('img','card-image');
    image.src = card.image;
    image.alt = t('cardImageAlt');
    image.loading = 'lazy';
    image.referrerPolicy = 'no-referrer';
    image.addEventListener('error',()=>{image.remove();emoji.hidden=false;},{once:true});
    imageWrap.prepend(image);
  }
  const category = createElement('span','card-category',categoryName(card.category));
  imageWrap.append(category);
  const frontContent = createElement('div','card-front-content');
  frontContent.append(createElement('span','card-kicker',t('question')));
  frontContent.append(createElement('h3','card-question',localized(card.question)));
  const hint = createElement('div','flip-hint');
  hint.append(createElement('span','',t('tapToFlip')),createElement('span','',card.emoji || '✦'));
  frontContent.append(hint);
  front.append(imageWrap,frontContent);

  const back = createElement('div','card-face card-back');
  const top = createElement('div','card-back-top');
  top.append(createElement('span','answer-label',`✓ ${t('answer')}`));
  const speak = createElement('button','speak-button',`◖ ${t('listen')}`);
  speak.type='button';
  speak.addEventListener('click',event=>{event.stopPropagation();speakCard(card);});
  top.append(speak);
  const answer = createElement('div','card-answer',localized(card.answer));
  back.append(top,answer);
  const noteText = localized(card.note);
  if (noteText) back.append(createElement('p','card-note',`✦ ${noteText}`));
  const statusActions = createElement('div','card-status-actions');
  const known = createElement('button','status-button known',t('known'));
  known.type='button';known.setAttribute('aria-pressed',String(card.status==='known'));
  known.addEventListener('click',event=>{event.stopPropagation();setCardStatus(card.id,'known');});
  const review = createElement('button','status-button review',t('needsReview'));
  review.type='button';review.setAttribute('aria-pressed',String(card.status==='review'));
  review.addEventListener('click',event=>{event.stopPropagation();setCardStatus(card.id,'review');});
  statusActions.append(known,review);
  const manage = createElement('div','card-status-actions');
  const edit = createElement('button','status-button',`✎ ${t('edit')}`);edit.type='button';edit.addEventListener('click',event=>{event.stopPropagation();openEditor(card);});
  const remove = createElement('button','status-button',`× ${t('delete')}`);remove.type='button';remove.addEventListener('click',event=>{event.stopPropagation();deleteCard(card.id);});
  manage.append(edit,remove);
  back.append(statusActions,manage);

  const toggle = () => toggleCard(article,card);
  article.addEventListener('click',toggle);
  article.addEventListener('keydown',event=>{if(event.target!==article)return;if(event.key==='Enter'||event.key===' '){event.preventDefault();toggle();}});
  article.append(inner);
  inner.append(front,back);
  return article;
}
function renderCards() {
  const filtered = getFilteredCards();
  if (focusIndex >= filtered.length) focusIndex = Math.max(0,filtered.length-1);
  elements.cardsContainer.replaceChildren();
  elements.cardsContainer.classList.toggle('focus-layout',focusMode && filtered.length>0);
  elements.emptyState.hidden = filtered.length>0;
  elements.focusControls.hidden = !focusMode || filtered.length===0;
  if (focusMode && filtered.length) {
    const card = filtered[focusIndex];
    elements.cardsContainer.append(createCardFace(card,false));
    elements.focusPosition.textContent = t('cardNumber',{current:focusIndex+1,total:filtered.length});
  } else if (filtered.length) {
    filtered.forEach(card=>elements.cardsContainer.append(createCardFace(card,false)));
  }
  elements.resultsLabel.textContent = searchTerm ? t('searchResults',{count:filtered.length}) : `${t('showing')} ${filtered.length} ${t('of')} ${cards.length}`;
  elements.viewToggle.querySelector('span:last-child').textContent = focusMode ? t('gridView') : t('focusView');
}
function updateStats() {
  const known = cards.filter(card=>card.status==='known').length;
  const review = cards.filter(card=>card.status==='review').length;
  const percent = cards.length ? Math.round(known/cards.length*100) : 0;
  elements.totalCount.textContent = String(cards.length);
  elements.knownCount.textContent = String(known);
  elements.reviewCount.textContent = String(review);
  elements.progressPercent.textContent = `${percent}%`;
  elements.progressBar.style.width = `${percent}%`;
}
function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(()=>elements.toast.classList.remove('visible'),2600);
}