function categoryName(category) { return t(category === 'all' ? 'all' : category); }
function getFilteredCards() {
  const query = searchTerm.trim().toLocaleLowerCase(settings.language);
  return cards.filter(card => {
    const categoryMatch = activeCategory === 'all' || card.category === activeCategory;
    const text = [localized(card.question),localized(card.answer),localized(card.note),...['ar','en','fr'].flatMap(lang=>[card.question?.[lang],card.answer?.[lang],card.note?.[lang]])].filter(Boolean).join(' ').toLocaleLowerCase();
    return categoryMatch && (!query || text.includes(query));
  });
}
function createElement(tag,className,text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function renderCategories() {
  elements.categoryTabs.replaceChildren();
  const categories = ['all','languages','places','science','skills'];
  for (const category of categories) {
    const button = createElement('button','category-tab',`${categoryName(category)} · ${category === 'all' ? cards.length : cards.filter(card=>card.category===category).length}`);
    button.type = 'button';
    button.setAttribute('aria-pressed',String(activeCategory===category));
    button.addEventListener('click',()=>{activeCategory=category;focusIndex=0;renderCategories();renderCards();});
    elements.categoryTabs.append(button);
  }
}