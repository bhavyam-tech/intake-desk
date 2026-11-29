'use strict';
(function () {
  const {films,createProgramme} = window.Afterframe;
  let storage;
  try { storage = window.localStorage; } catch { storage = null; }
  const state = createProgramme(storage);
  const byId = id => document.getElementById(id);
  const cards = byId('cards');
  const details = byId('details');
  let opened = null;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function styleSave(button, film) {
    const saved = state.isSaved(film.id);
    button.textContent = saved ? 'Saved' : 'Save film';
    button.setAttribute('aria-label', (saved ? 'Saved' : 'Save film') + ' — ' + film.title);
    button.setAttribute('aria-pressed', String(saved));
  }
  function card(film) {
    const article = element('article', 'card');
    const art = element('div', 'art ' + film.motif);
    art.setAttribute('aria-hidden','true');
    art.style.setProperty('--paper',film.colors[0]); art.style.setProperty('--print',film.colors[1]);
    const info = element('div','card-info');
    info.append(element('p','meta',film.slot + '  ·  ' + film.genre + '  ·  ' + film.minutes + ' min'),
      element('h3','',film.title), element('p','credits','Directed by ' + film.director));
    const actions = element('div','actions');
    const open = element('button','open','Screening details');
    open.type = 'button'; open.dataset.detail = film.id; open.setAttribute('aria-haspopup','dialog');
    open.setAttribute('aria-label','Screening details — ' + film.title);
    const save = element('button','fav'); save.type = 'button'; save.dataset.save = film.id; styleSave(save,film);
    actions.append(open,save); info.append(actions); article.append(art,info);
    return article;
  }
  function render() {
    const matches = state.list();
    cards.replaceChildren(...matches.map(card));
    byId('total').textContent = state.count();
    byId('all').setAttribute('aria-pressed',String(!state.getSavedOnly()));
    byId('saved').setAttribute('aria-pressed',String(state.getSavedOnly()));
    byId('result').textContent = matches.length + (matches.length === 1 ? ' film' : ' films') + ' in this view';
    byId('empty').hidden = matches.length !== 0;
    if (!matches.length) {
      const noSearch = !byId('q').value.trim();
      byId('empty-title').textContent = noSearch ? 'Your list is empty' : 'No films match this search';
      byId('empty-copy').textContent = noSearch ? 'Save a film from the programme to keep it here.' : 'Try a shorter title, the director’s name or a genre.';
      byId('reset').textContent = noSearch ? 'Browse all films' : 'Clear search';
    }
  }
  function openDetails(film) {
    opened = film;
    byId('detail-title').textContent = film.title; byId('detail-genre').textContent = film.genre;
    byId('logline').textContent = film.logline;
    const entries = [['Director',film.director],['Screening',film.slot + ' · ' + film.room],['Runtime',film.minutes + ' minutes'],['Language',film.language]];
    byId('facts').replaceChildren(...entries.flatMap(([key,value]) => [element('dt','',key),element('dd','',value)]));
    styleSave(byId('detail-save'),film);
    byId('detail-status').textContent = '';
    details.showModal();
  }
  function toggleFilm(film, inDialog) {
    const update = state.toggle(film.id);
    const message = film.title + (update.added ? ' added to favourites.' : ' removed from favourites.') +
      (update.persisted ? '' : ' Storage is unavailable. This change lasts for this visit.');
    render();
    if (inDialog) {
      styleSave(byId('detail-save'),film); byId('detail-status').textContent = message;
    } else {
      byId('notice').textContent = message;
      (cards.querySelector('[data-save="' + film.id + '"]') || byId('saved')).focus();
    }
    if (!update.persisted) byId('storage-note').hidden = false;
  }
  cards.addEventListener('click', event => {
    const target = event.target.closest('button');
    if (!target) return;
    const film = films.find(item => item.id === (target.dataset.detail || target.dataset.save));
    if (!film) return;
    if (target.dataset.detail) openDetails(film); else toggleFilm(film,false);
  });
  details.addEventListener('close', () => {
    const previous = opened; opened = null;
    if (previous) (cards.querySelector('[data-detail="' + previous.id + '"]') || byId('saved')).focus();
  });
  byId('detail-save').addEventListener('click', () => { if (opened) toggleFilm(opened,true); });
  byId('q').addEventListener('input', e => { state.setQuery(e.target.value); render(); });
  byId('all').addEventListener('click', () => {state.setSavedOnly(false); render();});
  byId('saved').addEventListener('click', () => {state.setSavedOnly(true); render();});
  byId('reset').addEventListener('click', () => {
    if (!byId('q').value.trim()) state.setSavedOnly(false);
    byId('q').value = ''; state.setQuery(''); render(); byId('q').focus();
  });
  render();
})();
