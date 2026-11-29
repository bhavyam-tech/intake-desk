const test = require('node:test');
const assert = require('node:assert/strict');
const {films, createProgramme} = require('./programme.js');

function memory(initial = null) {
  let data = initial;
  return {getItem:() => data, setItem:(_key, value) => { data = value; }};
}

test('blank search preserves programme order', () => {
  const state = createProgramme(memory());
  state.setQuery('   ');
  assert.deepEqual(state.list(), films);
});

test('mixed, case-insensitive terms match across title and director', () => {
  const state = createProgramme(memory());
  state.setQuery('sen PLATFORM');
  assert.deepEqual(state.list().map(film => film.id), ['last-platform']);
});

test('keyboard-friendly unaccented director search finds Inés Ríos', () => {
  const state = createProgramme(memory());
  state.setQuery('ines rios');
  assert.deepEqual(state.list().map(film => film.title), ['Cuarto Azul']);
});

test('a no-match search returns an empty collection', () => {
  const state = createProgramme(memory());
  state.setQuery('nonexistent');
  assert.deepEqual(state.list(), []);
});

test('favourites persist after a new session and can be removed', () => {
  const storage = memory();
  const first = createProgramme(storage);
  assert.deepEqual(first.toggle('hinge'), {changed:true, added:true, persisted:true});
  const second = createProgramme(storage);
  second.setSavedOnly(true);
  assert.deepEqual(second.list().map(film => film.id), ['hinge']);
  assert.equal(second.toggle('hinge').added, false);
  assert.equal(createProgramme(storage).count(), 0);
});

test('saved filter intersects search and can return to the full list', () => {
  const state = createProgramme(memory());
  state.toggle('hinge'); state.setSavedOnly(true); state.setQuery('paper');
  assert.deepEqual(state.list(), []);
  state.setSavedOnly(false);
  assert.equal(state.list()[0].id, 'paper-tide');
});

test('bad stored JSON, unknown identifiers and duplicates are harmless', () => {
  for (const value of ['{', '{}', '["alien","hinge","hinge"]']) {
    const state = createProgramme(memory(value));
    assert.equal(state.count(), value.startsWith('[') ? 1 : 0);
    assert.deepEqual(state.toggle('alien'), {changed:false});
  }
});

test('a denied storage write preserves this session and reports its lifetime', () => {
  const state = createProgramme({getItem:() => null, setItem:() => { throw Error('denied'); }});
  assert.deepEqual(state.toggle('paper-tide'), {changed:true, added:true, persisted:false});
  assert.equal(state.isSaved('paper-tide'), true);
});
