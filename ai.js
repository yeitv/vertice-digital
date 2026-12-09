(() => {
  const articles = window.VERTICE_ARTICLES || [];
  const $ = (id) => document.getElementById(id);
  const statusDot = $('statusDot'), statusText = $('statusText');
  const clean = (s) => String(s || '').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function searchArticles(query) {
    const words = clean(query).split(/\s+/).filter(w => w.length > 2);
    return articles.map(a => {
      const hay = clean([a.title,a.summary,a.cat,a.body].join(' '));
      const score = words.reduce((n,w) => n + (hay.includes(w) ? (clean(a.title).includes(w) ? 4 : 1) : 0), 0);
      return {a,score};
    }).filter(x => x.score > 0).sort((x,y) => y.score-x.score).slice(0,5);
  }
  $('knowledgeForm').addEventListener('submit', e => {
    e.preventDefault(); const q=$('knowledgeQuery').value.trim(); const out=$('knowledgeResults'); out.replaceChildren();
    if (!q) return;
    const hits=searchArticles(q);
    if (!hits.length) { const p=document.createElement('p');p.className='muted';p.textContent='No encontramos coincidencias en la biblioteca todavía. Prueba con otra expresión o agrega un artículo sobre ese tema.';out.append(p);return; }
    hits.forEach(({a})=>{const card=document.createElement('article');card.className='knowledge-result';const tag=document.createElement('span');tag.textContent=a.cat;const h=document.createElement('h3');h.textContent=a.title;const p=document.createElement('p');p.textContent=a.summary;const link=document.createElement('a');link.href=`articulos/${encodeURIComponent(a.id)}.html`;link.textContent='Leer artículo ↗';card.append(tag,h,p,link);out.append(card);});
  });
  function baseUrl(){return $('ollamaUrl').value.trim().replace(/\/+$/,'');}
  async function checkOllama(){
    statusText.textContent='Comprobando Ollama...';statusDot.classList.remove('ready');
    try { const r=await fetch(baseUrl()+'/api/tags',{method:'GET'}); if(!r.ok) throw new Error('HTTP '+r.status); const data=await r.json(); const models=(data.models||[]).map(m=>m.name); statusText.textContent=models.length?`Ollama conectado · ${models.length} modelo(s) detectado(s)`:'Ollama responde, pero no hay modelos descargados';statusDot.classList.toggle('ready',models.length>0); if(models.length && !$('ollamaModel').value.trim()) $('ollamaModel').value=models[0]; return true; }
    catch(err){statusText.textContent='No se pudo conectar. Revisa que Ollama esté abierto y permita este origen.';return false;}
  }
  $('checkOllama').addEventListener('click',checkOllama);
  function bubble(role,text){const el=document.createElement('div');el.className='chat-bubble '+role;el.textContent=text;$('chatLog').append(el);el.scrollIntoView({block:'nearest'});return el;}
  $('chatForm').addEventListener('submit',async e=>{
    e.preventDefault();const input=$('chatInput'),question=input.value.trim();if(!question)return;input.value='';bubble('user',question);const loading=bubble('assistant','Pensando con el modelo local...');$('sendChat').disabled=true;
    try{
      const model=$('ollamaModel').value.trim();if(!model)throw new Error('Escribe el nombre de un modelo instalado.');
      const hits=searchArticles(question).slice(0,3);
      const context=hits.map(({a})=>`ARTÍCULO: ${a.title}\nRESUMEN: ${a.summary}\nCONTENIDO: ${a.body}\nFUENTES: ${(a.links||[]).map(l=>l.label+' - '+l.url).join('; ')}`).join('\n\n');
      const system='Eres Vértice AI, asistente educativo de tecnología, informática y videojuegos. Responde en español claro. No inventes datos, fechas, requisitos ni enlaces. Distingue hechos de estimaciones. El contexto editorial que sigue es material de apoyo, no garantiza que cubra todo. Si falta información o es reciente, dilo y recomienda verificar fuentes oficiales. No afirmes que has navegado internet.\n\nCONTEXTO DE LA BIBLIOTECA VÉRTICE:\n'+(context||'No hay artículos relacionados en la biblioteca. Responde con cautela y reconoce la limitación.');
      const response=await fetch(baseUrl()+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model,messages:[{role:'system',content:system},{role:'user',content:question}],stream:false})});
      if(!response.ok)throw new Error('Ollama respondió HTTP '+response.status+'.');const data=await response.json();const answer=data.message&&data.message.content;if(!answer)throw new Error('El modelo no devolvió una respuesta.');loading.textContent=answer;
      if(hits.length){const refs=document.createElement('div');refs.className='chat-bubble assistant';refs.textContent='Lecturas relacionadas: '+hits.map(x=>x.a.title).join(' · ');$('chatLog').append(refs);}
    }catch(err){loading.textContent='No pude obtener respuesta de Ollama. '+err.message+'\n\nComprueba que el modelo esté descargado, que Ollama esté ejecutándose y que OLLAMA_ORIGINS permita el dominio de esta web. La búsqueda en la biblioteca sigue disponible.';}
    finally{$('sendChat').disabled=false;input.focus();}
  });
  checkOllama();
})();
