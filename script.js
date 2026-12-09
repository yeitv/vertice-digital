const articles = window.VERTICE_ARTICLES || [];
const grid=document.getElementById("articleGrid"), techCards=document.getElementById("techCards");
const filters=document.getElementById("filters"), search=document.getElementById("searchInput"), empty=document.getElementById("emptyState");
let activeFilter="Todos";
const byId=id=>articles.find(a=>a.id===id);
function openArticle(id){if(!byId(id))return;window.location.href=`articulos/${encodeURIComponent(id)}.html`;}
function closeArticle(){const m=document.getElementById("articleModal");m.classList.remove("open");m.setAttribute("aria-hidden","true");document.body.style.overflow="";}
function card(a,cls="library-card"){return `<article class="${cls}"><img src="${a.img}" alt="${a.title}" loading="lazy"><div class="${cls}-body"><span>${a.cat.toUpperCase()}</span><h3>${a.title}</h3><p>${a.summary}</p><button data-article="${a.id}">Leer artículo ↗</button></div></article>`;}
function bindArticleButtons(root=document){root.querySelectorAll("[data-article]").forEach(b=>b.addEventListener("click",()=>openArticle(b.dataset.article)));}
function renderLibrary(){const q=search.value.trim().toLocaleLowerCase("es");const list=articles.filter(a=>(activeFilter==="Todos"||a.cat===activeFilter)&&`${a.title} ${a.summary} ${a.cat}`.toLocaleLowerCase("es").includes(q));grid.innerHTML=list.map(a=>card(a)).join("");empty.hidden=list.length>0;bindArticleButtons(grid);}
techCards.innerHTML=articles.filter(a=>["Tecnología","Informática","Programación","Seguridad","Guías"].includes(a.cat)).slice(0,3).map(a=>card(a,"tech-card")).join("");bindArticleButtons(techCards);
// Enlaza también el botón estático del especial gaming.
bindArticleButtons(document.querySelector(".gaming-banner"));
filters.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;filters.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));renderLibrary();});
search.addEventListener("input",renderLibrary);
document.getElementById("modalClose").addEventListener("click",closeArticle);
document.getElementById("modalBackdrop").addEventListener("click",closeArticle);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeArticle();});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
renderLibrary();
