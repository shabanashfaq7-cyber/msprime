var EMAIL='shabanashfaq7@gmail.com';
var GISCUS={repo:'YOUR-USERNAME/YOUR-REPO',repoId:'',category:'',categoryId:''};
(function(){
var h='<header><a class="logo" href="/index.html">The Candlelit <i>Archive</i></a><nav><a href="/index.html#stories">Stories</a><a href="/about.html">About</a><a href="/contact.html">Contact</a></nav></header>';
var f='<footer><p><a href="/about.html">About</a><a href="/contact.html">Contact</a><a href="/privacy.html">Privacy Policy</a><a href="/terms.html">Terms</a></p><p>Jumeirah Lakes Towers, Dubai, UAE &middot; <a href="mailto:'+EMAIL+'">'+EMAIL+'</a></p><p>&copy; 2026 The Candlelit Archive. Stories are fiction inspired by real history.</p></footer>';
var a=document.getElementById('hd'),b=document.getElementById('ft');if(a)a.innerHTML=h;if(b)b.innerHTML=f;
var g=document.getElementById('grid');
if(g){
g.innerHTML=S.map(function(s){return '<a class="card '+s.t+'" href="/'+s.id+'.html"><div class="yr">'+s.y+'</div><div class="place">'+s.p+'</div><h3>'+s.n+'</h3><p>'+s.d+'</p><div class="meta"><span>'+(s.t=='h'?'Horror':'Romance')+'</span><span>'+s.m+' min read</span></div></a>'}).join('');
var tb=document.querySelectorAll('.tabs button'),cs=g.children;
function F(k){tb.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.f===k)});[].forEach.call(cs,function(c,i){c.classList.toggle('hide',k!=='all'&&S[i].t!==k)})}
tb.forEach(function(x){x.onclick=function(){F(x.dataset.f)}});
document.querySelectorAll('.door').forEach(function(d){d.onclick=function(){F(d.dataset.go)}});
}
var st=document.getElementById('story');
if(st){var id=new URLSearchParams(location.search).get('s'),s=S.filter(function(x){return x.id===id})[0];
if(!s){st.innerHTML='<h1>Story not found</h1><p><a href="/index.html#stories" style="color:var(--candle)">Back to all stories</a></p>'}
else{document.title=s.n+' | The Candlelit Archive';
st.innerHTML='<div class="yr" style="color:var(--'+(s.t=='h'?'frost':'rose')+')">'+s.y+'</div><div class="place">'+s.p+' &middot; '+s.m+' min read</div><h1>'+s.n+'</h1><div class="txt">'+s.b.map(function(p){return '<p>'+p+'</p>'}).join('')+'</div><div class="act"><button class="btn" id="dl">Download story</button><button class="btn alt" id="pd">Save as PDF</button></div><div class="rate"><span>Rate this story</span><div id="rt"></div></div><div id="cm"></div><p style="margin-top:30px"><a href="/index.html#stories" style="color:var(--candle)">More stories</a></p>';
document.getElementById('dl').onclick=function(){var t=s.n+'\n'+s.p+', '+s.y+'\n\n'+s.b.join('\n\n')+'\n\n(c) The Candlelit Archive - msprime.online',a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download=s.id+'.txt';a.click()};
document.getElementById('pd').onclick=function(){window.print()};
var rt=document.getElementById('rt'),k='rate_'+s.id,cur=0;try{cur=+localStorage.getItem(k)||0}catch(e){}
function R(){rt.innerHTML=[1,2,3,4,5].map(function(n){return '<button aria-label="'+n+' stars" data-n="'+n+'" class="'+(n<=cur?'on':'')+'">&#9733;</button>'}).join('');[].forEach.call(rt.children,function(b){b.onclick=function(){cur=+b.dataset.n;try{localStorage.setItem(k,cur)}catch(e){}R()}})}R();
if(GISCUS.repo.indexOf('YOUR')<0){var c=document.createElement('script');c.src='https://giscus.app/client.js';c.async=true;c.crossOrigin='anonymous';
var at={'repo':GISCUS.repo,'repo-id':GISCUS.repoId,'category':GISCUS.category,'category-id':GISCUS.categoryId,'mapping':'specific','term':s.id,'reactions-enabled':'1','theme':'dark','lang':'en'};
for(var x in at)c.setAttribute('data-'+x,at[x]);document.getElementById('cm').appendChild(c)}
}}
var cf=document.getElementById('cf');
if(cf)cf.onsubmit=function(e){e.preventDefault();var d=new FormData(cf);location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Message from '+d.get('n'))+'&body='+encodeURIComponent(d.get('m')+'\n\nFrom: '+d.get('n')+' ('+d.get('e')+')')};
})();
