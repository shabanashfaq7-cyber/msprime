(function(){
var a=document.getElementById('art');if(!a)return;
var id=a.dataset.id,tx=document.getElementById('txt'),bar=document.getElementById('bar');
function L(k){try{return localStorage.getItem(k)}catch(e){return null}}function W(k,v){try{localStorage.setItem(k,v)}catch(e){}}
window.addEventListener('scroll',function(){var h=document.documentElement;bar.style.width=Math.min(100,h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
var fs=+L('fs')||19,md=L('md')||'parchment';
function A(){tx.style.fontSize=fs+'px';tx.className='txt m-'+md;document.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===md)})}
document.getElementById('fp').onclick=function(){fs=Math.min(26,fs+1);W('fs',fs);A()};
document.getElementById('fm').onclick=function(){fs=Math.max(15,fs-1);W('fs',fs);A()};
document.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){md=b.dataset.m;W('md',md);A()}});A();
document.getElementById('dl').onclick=function(){var t=a.dataset.title+'\n\n'+[].map.call(tx.querySelectorAll('p'),function(p){return p.textContent}).join('\n\n')+'\n\n(c) The Candlelit Archive - msprime.online',l=document.createElement('a');l.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));l.download=id+'.txt';l.click()};
document.getElementById('pd').onclick=function(){window.print()};
var rt=document.getElementById('rt'),k='rate_'+id,cur=+L(k)||0;
function R(){rt.innerHTML=[1,2,3,4,5].map(function(n){return '<button aria-label="'+n+' stars" data-n="'+n+'" class="'+(n<=cur?'on':'')+'">&#9733;</button>'}).join('');[].forEach.call(rt.children,function(b){b.onclick=function(){cur=+b.dataset.n;W(k,cur);R()}})}R();
if(typeof GISCUS!=='undefined'&&GISCUS.repo.indexOf('YOUR')<0){var c=document.createElement('script');c.src='https://giscus.app/client.js';c.async=true;c.crossOrigin='anonymous';
var at={'repo':GISCUS.repo,'repo-id':GISCUS.repoId,'category':GISCUS.category,'category-id':GISCUS.categoryId,'mapping':'specific','term':id,'reactions-enabled':'1','theme':'dark','lang':'en'};
for(var x in at)c.setAttribute('data-'+x,at[x]);document.getElementById('cm').appendChild(c)}
})();
