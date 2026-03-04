
const sections = [
  {id:'overview', title:'Home & Overview', file:'overview.html'},
  {id:'assign', title:'Assign Expressions', file:'assign.html'},
  {id:'filter', title:'Filter Structures', file:'filter.html'},
  {id:'variants', title:'Create & Manage Variants', file:'variants.html'},
  {id:'rules', title:'Conditional Rules', file:'rules.html'},
  {id:'exercises', title:'Quick Exercises', file:'exercises.html'},
  {id:'checks', title:'Knowledge Checks', file:'checks.html'},
  {id:'resources', title:'Resources & Legal', file:'resources.html'}
];
const routes = Object.fromEntries(sections.map(s=>['#/'+s.id, s.file]));
routes[''] = 'overview.html';

async function load(){
  const path = routes[location.hash] || routes[''];
  const el = document.getElementById('content');
  try{ const res = await fetch('sections/'+path); el.innerHTML = await res.text(); }
  catch(e){ el.innerHTML = '<div class="card">Failed to load content.</div>'; }
}

// Simple full-site search: loads all sections and scans text
async function siteSearch(q){
  q = (q||'').trim().toLowerCase();
  const box = document.getElementById('search-results');
  if(!q){ box.innerHTML=''; return; }
  box.innerHTML = '<div class="small">Searching…</div>';
  const results = [];
  for(const s of sections){
    const res = await fetch('sections/'+s.file);
    const html = (await res.text());
    const text = html.replace(/<[^>]+>/g,' ').toLowerCase();
    if(text.includes(q)){
      // capture a short snippet
      const i = text.indexOf(q);
      const start = Math.max(0, i-60);
      const end = Math.min(text.length, i+60);
      const snippet = html.replace(/<[^>]+>/g,' ').slice(start,end).replace(/\s+/g,' ').trim();
      results.push({id:s.id, title:s.title, snippet});
    }
  }
  if(!results.length){ box.innerHTML = '<div class="small">No matches in this site.</div>'; return; }
  box.innerHTML = results.map(r=>`<div class="search-hit"><a href="#/${r.id}"><strong>${r.title}</strong></a><div class="small">… ${r.snippet} …</div></div>`).join('');
}

window.addEventListener('hashchange', load);
window.addEventListener('DOMContentLoaded', load);
