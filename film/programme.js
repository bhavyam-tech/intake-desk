'use strict';

(function (root) {
  const films = [
    {id:'last-platform', title:'The Last Platform', director:'Mira Sen', genre:'Drama', minutes:14, language:'Hindi', slot:'16:00', room:'The Atrium', motif:'rail', colors:['#273747','#eb994e'], logline:'On the last evening before a station closes, a ticket clerk sets aside one unclaimed ticket.'},
    {id:'paper-tide', title:'Paper Tide', director:'Noor Elmi', genre:'Animation', minutes:8, language:'Wordless', slot:'16:25', room:'Studio B', motif:'tide', colors:['#20303d','#97c1bf'], logline:'Paper boats made from unsent letters cross a flooded kitchen, each crease carrying a different memory.'},
    {id:'cuarto-azul', title:'Cuarto Azul', director:'Inés Ríos', genre:'Documentary', minutes:17, language:'Spanish', slot:'17:00', room:'The Atrium', motif:'room', colors:['#1d315b','#aba5e3'], logline:'A young sound recordist measures how the echo changes as her grandmother moves out, one object at a time.'},
    {id:'signal-fern', title:'Signal Fern', director:'Ari Vale', genre:'Sci-fi', minutes:11, language:'English', slot:'17:30', room:'Studio B', motif:'pulse', colors:['#203529','#afcd6c'], logline:'A campus radio volunteer picks up a strange signal from the greenhouse just before the midnight broadcast.'},
    {id:'soft-corner', title:'Soft Corner', director:'Rhea Sol', genre:'Comedy', minutes:12, language:'Gujarati', slot:'18:00', room:'The Atrium', motif:'square', colors:['#542e30','#efbd99'], logline:'Two rival set designers are forced to share a single sheet of plywood on opening night.'},
    {id:'hinge', title:'Hinge', director:'Sam Ko', genre:'Experimental', minutes:6, language:'Wordless', slot:'18:30', room:'Studio B', motif:'half', colors:['#413546','#d8beda'], logline:'A dance for two bodies and one revolving door, filmed from the same point for an entire afternoon.'}
  ];
  const key = 'afterframe.favourites.v1';

  function normalize(value) {
    return String(value).normalize('NFKD').replace(/\p{M}/gu, '').trim().toLowerCase();
  }

  function createProgramme(storage) {
    const ids = new Set(films.map(film => film.id));
    let stored;
    try { stored = JSON.parse(storage.getItem(key) || '[]'); } catch { stored = []; }
    const saved = new Set(Array.isArray(stored) ? stored.filter(id => ids.has(id)) : []);
    let query = '';
    let savedOnly = false;
    function list() {
      const words = normalize(query).split(/\s+/).filter(Boolean);
      return films.filter(film => {
        const haystack = normalize([film.title, film.director, film.genre, film.language].join(' '));
        return (!savedOnly || saved.has(film.id)) && words.every(word => haystack.includes(word));
      });
    }
    function toggle(id) {
      if (!ids.has(id)) return {changed:false};
      const added = !saved.has(id);
      if (added) saved.add(id); else saved.delete(id);
      try {
        storage.setItem(key, JSON.stringify([...saved]));
        return {changed:true, added, persisted:true};
      } catch {
        return {changed:true, added, persisted:false};
      }
    }
    return {
      list, toggle, isSaved:id => saved.has(id), count:() => saved.size,
      setQuery:value => { query = String(value); },
      setSavedOnly:value => { savedOnly = Boolean(value); },
      getSavedOnly:() => savedOnly
    };
  }

  const api = {films, createProgramme};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Afterframe = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
