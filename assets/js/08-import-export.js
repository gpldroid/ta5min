function exportCards() {
  const blob = new Blob([JSON.stringify(cards,null,2)],{type:'application/json;charset=utf-8'});
  const url=URL.createObjectURL(blob);const anchor=document.createElement('a');anchor.href=url;anchor.download=`ta5min-cards-${new Date().toISOString().slice(0,10)}.json`;document.body.append(anchor);anchor.click();anchor.remove();URL.revokeObjectURL(url);showToast(t('exportSuccess'));
}
async function importCards(event) {
  const file=event.target.files?.[0];event.target.value='';if(!file)return;
  try {
    if(file.size>MAX_IMPORT_BYTES)throw new Error('size');
    const parsed=JSON.parse(await file.text());
    if(!Array.isArray(parsed)||parsed.length===0||parsed.length>MAX_CARDS||!parsed.every(isValidCard))throw new Error('schema');
    const normalized=parsed.map(normalizeCard);
    const ids=new Set();for(const card of normalized){if(ids.has(card.id))throw new Error('duplicate');ids.add(card.id);}
    cards=normalized;saveCards();activeCategory='all';searchTerm='';elements.searchInput.value='';focusIndex=0;renderCategories();updateStats();renderCards();showToast(t('importSuccess',{count:cards.length}));
  } catch(error) {console.warn('Import rejected',error);showToast(t('invalidImport'));}
}
function resetProgress() {
  if (!window.confirm(t('resetConfirm'))) return;
  cards=cards.map(card=>({...card,status:null}));saveCards();updateStats();renderCards();showToast(t('resetDone'));
}
function navigateFocus(direction) {
  const count=getFilteredCards().length;if(!count)return;
  focusIndex=(focusIndex+direction+count)%count;renderCards();
}
function shuffleCards() {
  for(let index=cards.length-1;index>0;index--){const swap=Math.floor(Math.random()*(index+1));[cards[index],cards[swap]]=[cards[swap],cards[index]];}
  saveCards();focusIndex=0;renderCards();showToast(t('shuffle'));
}