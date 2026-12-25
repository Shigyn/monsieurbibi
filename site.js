(function(){
var U=26,COLS=24,ROWS=10;
// l, h en cases ; v en m3
var O={
canape:{n:'Canapé',p:'canapés',l:10,h:4,v:2,d:function(w,h){return r(8,0,w-16,h*.72,14,'#4f7d94')+r(0,h*.3,34,h*.62,12,'#3c6377')+r(w-34,h*.3,34,h*.62,12,'#3c6377')+r(34,h*.5,(w-72)/2,h*.34,8,'#6b9ab0')+r(38+(w-72)/2,h*.5,(w-72)/2,h*.34,8,'#6b9ab0')+r(24,h*.92,14,h*.08,2,'#e8cfa4')+r(w-38,h*.92,14,h*.08,2,'#e8cfa4')}},
lit:{n:'Lit',p:'lits',l:12,h:3,v:1.6,d:function(w,h){return r(0,0,14,h,4,'#a86f3a')+r(w-14,h*.35,14,h*.65,4,'#a86f3a')+r(14,h*.62,w-28,h*.2,0,'#c98f52')+r(14,h*.24,w-28,h*.4,12,'#f3efe6')+r(20,h*.1,62,h*.26,10,'#fff')+r(110,h*.24,w-124,h*.4,10,'#d9a441')}},
armoire:{n:'Armoire',p:'armoires',l:4,h:8,v:1.6,d:function(w,h){return r(1,0,w-2,h,4,'#a86f3a')+r(8,10,w/2-11,h-28,3,'#c98f52')+r(w/2+3,10,w/2-11,h-28,3,'#c98f52')+r(w/2-12,h*.45,5,24,2,'#5b3717')+r(w/2+7,h*.45,5,24,2,'#5b3717')}},
commode:{n:'Commode',p:'commodes',l:4,h:3,v:.5,d:function(w,h){return r(1,0,w-2,h,4,'#8c9f78')+[0,1,2].map(function(i){return r(8,7+i*23,w-16,18,3,'#aabd95')+r(w/2-8,14+i*23,16,4,2,'#465238')}).join('')}},
table:{n:'Table',p:'tables',l:6,h:3,v:.7,d:function(w,h){return r(0,0,w,14,4,'#c98f52')+r(10,14,11,h-14,2,'#a86f3a')+r(w-21,14,11,h-14,2,'#a86f3a')}},
frigo:{n:'Frigo',p:'frigos',l:3,h:7,v:.8,d:function(w,h){return r(1,0,w-2,h,7,'#e6ebef')+r(1,h*.34,w-2,4,0,'#aeb8c1')+r(w-16,h*.12,5,h*.16,2,'#7b8792')+r(w-16,h*.42,5,h*.22,2,'#7b8792')}},
lavelinge:{n:'Lave-linge',p:'lave-linge',l:3,h:3,v:.4,d:function(w,h){return r(1,0,w-2,h,6,'#f7f9fa')+r(9,7,26,7,3,'#aeb8c1')+'<circle cx="'+w/2+'" cy="'+h*.6+'" r="23" fill="#aeb8c1"/><circle cx="'+w/2+'" cy="'+h*.6+'" r="16" fill="#4f7d94"/>'}},
velo:{n:'Vélo',p:'vélos',l:5,h:3,v:.5,d:function(w,h){return '<g fill="none" stroke="#f3efe6" stroke-width="5"><circle cx="27" cy="'+(h-25)+'" r="22"/><circle cx="'+(w-27)+'" cy="'+(h-25)+'" r="22"/></g><path fill="none" stroke="#e2574c" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" d="M27 '+(h-25)+'L48 22H86L62 '+(h-25)+'H27M62 '+(h-25)+'L45 12M'+(w-27)+' '+(h-25)+'L84 8H98M38 12H52"/>'}},
cartons:{n:'4 cartons',p:'cartons',f:4,l:3,h:2,v:.3,d:function(w,h){return r(1,1,w-2,h-2,3,'#cf9f63')+r(1,h/2-1,w-2,2,0,'#94652f')+r(w/2-1,1,2,h-2,0,'#94652f')+r(w/4-5,1,10,h-2,0,'#e8cfa4')+r(w*.75-5,1,10,h-2,0,'#e8cfa4')}}};
function r(x,y,w,h,q,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+q+'" fill="'+c+'"/>'}
var N;try{N=JSON.parse(sessionStorage.getItem('bibi'))}catch(e){}
if(!N)N={canape:1,armoire:1,cartons:2};
function phrase(){return Object.keys(O).filter(function(k){return N[k]}).map(function(k){var o=O[k],q=N[k]*(o.f||1);return q+' '+(q>1?o.p:o.n.toLowerCase())}).join(', ')}
function volume(){return Object.keys(O).reduce(function(s,k){return s+(N[k]||0)*O[k].v},0)}
var tm,ch=document.getElementById('charge'),vus={},bilan=document.getElementById('bilan');
function range(){
 var L=[];Object.keys(O).forEach(function(k){for(var i=0;i<(N[k]||0);i++)L.push({id:k+i,o:O[k]})});
 L.sort(function(a,b){return b.o.h-a.o.h||b.o.l-a.o.l});
 var B=[];
 L.forEach(function(t){for(var b=0;;b++){if(!B[b])B[b]=new Array(COLS).fill(0);var H=B[b],m=null;
  for(var x=0;x+t.o.l<=COLS;x++){var s=H.slice(x,x+t.o.l),top=Math.max.apply(0,s);if(top+t.o.h>ROWS)continue;var c=s.reduce(function(a,y){return a+top-y},0)*4+top*10+x*.1;if(!m||c<m.c)m={c:c,x:x,top:top}}
  if(m){for(var j=0;j<t.o.l;j++)H[m.x+j]=m.top+t.o.h;t.b=b;t.x=m.x;t.y=ROWS-m.top-t.o.h;return}}});
 return {L:L,n:B.length}}
function dessine(){
 var P=range(),garde={};ch.classList.remove('fixe');clearTimeout(tm);tm=setTimeout(function(){ch.classList.add('fixe')},750);
 P.L.forEach(function(t){if(t.b)return;garde[t.id]=1;var g=vus[t.id],neuf=!g;
  if(neuf){g=vus[t.id]=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=t.o.d(t.o.l*U,t.o.h*U);g.style.transform='translate(660px,'+t.y*U+'px)';ch.appendChild(g);g.getBoundingClientRect()}
  g.style.transform='translate('+t.x*U+'px,'+t.y*U+'px)'});
 Object.keys(vus).forEach(function(i){if(!garde[i]){vus[i].remove();delete vus[i]}});
 var v=volume(),reste=P.L.filter(function(t){return t.b}).length;
 bilan.innerHTML=!v?'<b>Camion vide</b>Ajoutez vos premiers meubles.':'<b>Environ '+(Math.round(v*10)/10).toString().replace('.',',')+' m³</b>'+(P.n>1?'Il faudra '+P.n+' voyages.':'Tout tient en un voyage.');
 document.querySelectorAll('[data-k]').forEach(function(d){var q=N[d.dataset.k]||0;d.querySelector('output').textContent=q;d.querySelector('.moins').disabled=!q;d.classList.toggle('pris',q>0)});
 try{sessionStorage.setItem('bibi',JSON.stringify(N))}catch(e){}}
document.querySelectorAll('[data-objets]').forEach(function(z){z.dataset.objets.split(',').forEach(function(k){var d=document.createElement('div');d.dataset.k=k;d.innerHTML='<span>'+O[k].n+'</span><button type="button" class="moins" aria-label="Enlever : '+O[k].n+'">−</button><output>0</output><button type="button" class="plus" aria-label="Ajouter : '+O[k].n+'">+</button>';
 d.querySelector('.plus').onclick=function(){N[k]=Math.min(20,(N[k]||0)+1);dessine()};d.querySelector('.moins').onclick=function(){N[k]=Math.max(0,(N[k]||0)-1);dessine()};z.appendChild(d)})});
if(ch)dessine();
var vd=document.getElementById('vider');if(vd)vd.onclick=function(){N={};dessine()};
var li=document.getElementById('liste'),dep;try{dep=sessionStorage.getItem('bibi')}catch(e){}
if(li&&dep&&volume())li.value=phrase().replace(/^./,function(c){return c.toUpperCase()})+'. Environ '+(Math.round(volume()*10)/10).toString().replace('.',',')+' m³.';
var f=document.getElementById('form');if(f)f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('merci').hidden=false});
})();
