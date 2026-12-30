const foto=p=>String(p.foto||'').split('|').filter(Boolean);
const dlg=document.body.appendChild(document.createElement('dialog'));
const ofertas=document.createElement('div');$('#chips').before(ofertas);
let visto=false;
function ver(id){const p=P.find(p=>p.id===id);if(!p)return;const f=foto(p),url=location.origin+location.pathname+'?p='+encodeURIComponent(id),wa='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent('Hola, quiero preguntar por: '+p.nombre+' '+url);
 dlg.innerHTML=`<button class="cerrar">Cerrar</button><div class="pista">${f.map(u=>`<img src="${esc(u)}" alt="${esc(p.nombre)}">`).join('')}</div>${f.length>1?'<small>Desliza para ver más fotos</small> <button class="ant">Anterior</button> <button class="sig">Siguiente</button>':''}<h2>${esc(p.nombre)}</h2><p>${esc(p.descripcion)}</p><h2>${soles(precio(p))}</h2><button class="add" ${p.stock>0?'':'disabled'}>${p.stock>0?'Agregar al carrito':'Agotado'}</button> <a class="btn" href="${esc(wa)}" target="_blank">Preguntar por WhatsApp</a> <button class="share">Compartir</button>`;
 dlg.onclick=e=>{const c=e.target.className,t=dlg.querySelector('.pista');
  if(c==='cerrar')dlg.close();
  if(c==='ant'||c==='sig')t.scrollBy({left:(c==='sig'?1:-1)*t.clientWidth,behavior:'smooth'});
  if(c==='add'){car[id]=Math.min((car[id]||0)+1,p.stock);req=crypto.randomUUID();carro();dlg.close();}
  if(c==='share')navigator.share?navigator.share({title:p.nombre,url}).catch(()=>{}):window.open('https://wa.me/?text='+encodeURIComponent(p.nombre+' '+url));};
 dlg.showModal();}
document.addEventListener('click',e=>{const el=e.target.closest('.card .foto,.card>b');if(el)ver(el.closest('.card').querySelector('[data-id]').dataset.id)});
ofertas.onclick=e=>{const id=e.target.dataset.id;if(id)ver(id)};
function extra(){if(!P.length)return;
 const o=P.filter(p=>+p.oferta>0&&+p.oferta<+p.precio);
 ofertas.innerHTML=o.length?'<h2>Ofertas</h2><div class="fila-of">'+o.map(p=>`<div class="card">${foto(p)[0]?`<img src="${esc(foto(p)[0])}" alt="">`:''}<b>${esc(p.nombre)}</b><br><strong>${soles(p.oferta)}</strong> <s>${soles(p.precio)}</s><br><button data-id="${esc(p.id)}">Ver oferta</button></div>`).join('')+'</div>':'';
 if(visto)return;visto=true;
 const imgs=[C.promo_imagen,C.promo_imagen2,C.promo_imagen3].filter(Boolean);let i=0;
 if(imgs.length){$('#promo').hidden=false;$('#pi').hidden=false;$('#pi').src=imgs[0];if(imgs.length>1)setInterval(()=>$('#pi').src=imgs[++i%imgs.length],4000);}
 const q=new URLSearchParams(location.search).get('p');if(q)ver(q);
}
new MutationObserver(extra).observe($('#lista'),{childList:true});extra();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();const b=document.createElement('button');b.textContent='Instalar app';b.onclick=()=>{e.prompt();b.remove()};$('header').append(b)});
