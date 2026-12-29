/* Venda Azul animada: marquee, capas, tour, flutuantes. Sem alterar links/preços. */
(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const go=id=>{const e=document.getElementById(id);if(e)e.scrollIntoView({behavior:'smooth',block:'start'});};
/* Marquee no topo */
const items='✦ KITS COMPLETOS ✦ PLANILHAS EDITÁVEIS ✦ EBOOKS E GUIAS ✦ ECOSSISTEMA AZUL (SaaS) ✦ ACESSO IMEDIATO ✦ GARANTIA DE 7 DIAS ✦ PIX · CARTÃO · BOLETO ';
const mq=document.createElement('div');mq.className='va-marquee';mq.setAttribute('aria-hidden','true');
mq.innerHTML='<div class="va-track"><span>'+items.repeat(3)+'</span><span>'+items.repeat(3)+'</span></div>';
document.body.prepend(mq);
/* Faixa de capas de TODOS os produtos (clona as capas existentes) */
const covers=$$('img[alt^="Capa"]');
if(covers.length){const strip=document.createElement('section');strip.className='va-covers';strip.setAttribute('aria-label','Capas de todos os produtos');
strip.innerHTML='<h2 class="va-covers-title">📚 Kits, planilhas, ebooks e SaaS — <span>tudo passando por aqui</span></h2><p>Toque numa capa para ir aos produtos. Planilha que organiza, guia que ensina, sistema que gere.</p>';
const rail=document.createElement('div');rail.className='va-rail';const track=document.createElement('div');track.className='va-rail-track';
const make=()=>covers.forEach((im,i)=>{const b=document.createElement('button');b.type='button';b.className='va-cover';b.style.setProperty('--d',(i%7)*0.35+'s');b.title=im.alt.replace('Capa: ','');const c=im.cloneNode();c.loading='lazy';const t=document.createElement('span');t.textContent=im.alt.replace('Capa: ','');b.append(c,t);b.onclick=()=>go(i<9?'kits':'guias');track.append(b);});
make();make();rail.append(track);strip.append(rail);
const vid=document.getElementById('video');if(vid&&vid.parentNode)vid.parentNode.insertBefore(strip,vid);else document.querySelector('main').append(strip);}
/* Mini planilha + ebook mexendo */
const demo=document.createElement('div');demo.className='va-demo';demo.setAttribute('aria-hidden','true');
demo.innerHTML='<div class="va-sheet"><b>📊 Planilha viva</b><i style="--w:82%"></i><i style="--w:58%"></i><i style="--w:94%"></i><em>totais automáticos ✓</em></div><div class="va-book"><b>📖 Ebook</b><span>guia passo<br>a passo</span></div><div class="va-saas"><b>☁️ SaaS</b><span>Fluxo · Agenda<br>· Assistente</span></div>';
const hero=document.getElementById('inicio');if(hero)hero.append(demo);
/* Botões flutuantes */
const fab=document.createElement('nav');fab.className='va-fabs';fab.setAttribute('aria-label','Atalhos animados');
fab.innerHTML='<button data-go="video">▶ Vídeo</button><button data-go="kits">🧰 Kits</button><button data-go="guias">📚 Ebooks</button><button data-go="ecossistema">☁️ SaaS</button><button id="va-tour-btn">✨ Tour</button><button data-go="inicio">↑ Topo</button>';
document.body.append(fab);fab.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
/* Tour guiado pelas seções */
const steps=[['inicio','👋 Bem-vindo à Venda Azul','Kits, guias e o sistema Ecossistema Azul num só lugar.'],['video','▶ Vídeo explicando tudo','Em pouco mais de 1 minuto você vê cada produto.'],['categorias','🧭 Compre por categoria','Negócios, Educação e Estudos, organizados para você.'],['kits','🧰 Kits + planilhas','Planilhas editáveis que se mexem com você: Excel, Sheets e celular.'],['guias','📚 Ebooks e guias','O método completo em PDF, direto ao ponto.'],['ecossistema','☁️ Ecossistema Azul (SaaS)','Fluxo, Agenda e Assistente: gestão completa, 14 dias grátis.'],['como-funciona','🛒 Como funciona','Escolha, pague com segurança e receba na hora.'],['faq','❓ Dúvidas frequentes','Garantia de 7 dias e respostas rápidas por aqui.']];
const card=document.createElement('div');card.className='va-tour';card.hidden=true;
card.innerHTML='<button class="va-x" aria-label="Fechar tour">×</button><small></small><h3></h3><p></p><div class="va-bar"><i></i></div><div class="va-tour-btns"><button class="va-prev">← Anterior</button><button class="va-next">Próximo →</button></div>';
document.body.append(card);let idx=0;
const show=()=>{const[id,t,d]=steps[idx];card.querySelector('small').textContent='Tour '+(idx+1)+' de '+steps.length;card.querySelector('h3').textContent=t;card.querySelector('p').textContent=d;card.querySelector('.va-bar i').style.width=((idx+1)/steps.length*100)+'%';card.querySelector('.va-next').textContent=idx===steps.length-1?'Concluir ✓':'Próximo →';$$('.va-spot').forEach(e=>e.classList.remove('va-spot'));const el=document.getElementById(id);if(el){el.classList.add('va-spot');el.scrollIntoView({behavior:'smooth',block:'start'});}};
document.getElementById('va-tour-btn').onclick=()=>{idx=0;card.hidden=false;show();};
card.querySelector('.va-x').onclick=()=>{card.hidden=true;$$('.va-spot').forEach(e=>e.classList.remove('va-spot'));};
card.querySelector('.va-prev').onclick=()=>{idx=Math.max(0,idx-1);show();};
card.querySelector('.va-next').onclick=()=>{if(idx===steps.length-1){card.hidden=true;go('kits');}else{idx++;show();}};
/* Revelação animada ao rolar: seções, cards, capas, vídeos */
const els=$$('section,article,video,img[alt^="Capa"]');els.forEach((e,i)=>{e.classList.add('va-reveal');e.style.setProperty('--d',(i%6)*0.08+'s');});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('va-in');io.unobserve(e.target);}}),{threshold:0.08});els.forEach(e=>io.observe(e));
/* Vídeos explicando: tocam mudos ao aparecer, pausam ao sair */
$$('video').forEach(v=>{v.muted=true;v.playsInline=true;v.classList.add('va-video');new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)v.play().catch(()=>{});else v.pause();}),{threshold:0.35}).observe(v);});
})();
