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
(function(){
if(!document.getElementById('feat'))return;
var f=S.slice().sort(function(a,b){return b.b.join('').length-a.b.join('').length})[0];
document.getElementById('feat').innerHTML='<div class="fb rv"><div class="cover '+f.t+'"><div class="cy">'+f.y+'</div><div class="cp">'+f.p+'</div></div><div class="in2"><small>Featured story &middot; '+f.m+' min read</small><h2>'+f.n+'</h2><p>'+f.b[0]+'</p><div><a class="btn" href="/'+f.id+'.html">Read the story</a></div></div></div>';
document.getElementById('tl').innerHTML=S.slice().sort(function(a,b){return a.y-b.y}).map(function(s){return '<a href="/'+s.id+'.html"><b>'+s.y+'</b><span>'+s.p+'</span></a>'}).join('');
var q=document.getElementById('q'),cs=document.getElementById('grid').children;
q.oninput=function(){var v=q.value.toLowerCase();[].forEach.call(cs,function(c,i){var s=S[i];c.classList.toggle('sh',(s.n+s.p+s.y+s.d).toLowerCase().indexOf(v)<0)})};
var els=document.querySelectorAll('.card,.fb,.tl,.tagline');els.forEach(function(e){e.classList.add('rv')});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08});document.querySelectorAll('.rv').forEach(function(e){io.observe(e)})}else document.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')});
var d=document.querySelector('.doors'),l=document.getElementById('lamp');
d.addEventListener('mousemove',function(e){var r=d.getBoundingClientRect();l.style.setProperty('--x',e.clientX-r.left+'px');l.style.setProperty('--y',e.clientY-r.top+'px')});
var c=document.getElementById('fx'),x=c.getContext('2d'),P=[],W,H;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
function rs(){W=c.width=d.clientWidth;H=c.height=d.clientHeight}rs();window.addEventListener('resize',rs);
for(var i=0;i<70;i++)P.push({x:Math.random(),y:Math.random(),r:Math.random()*1.8+.4,v:Math.random()*.35+.12,p:Math.random()*6,a:Math.random()*.6+.25});
(function t(){x.clearRect(0,0,W,H);P.forEach(function(p){p.y-=p.v/H*1.6;p.p+=.02;if(p.y<-.02){p.y=1.02;p.x=Math.random()}
var px=(p.x+Math.sin(p.p)*.012)*W,py=p.y*H,warm=p.x>.5;x.beginPath();x.arc(px,py,p.r,0,6.3);x.fillStyle=warm?'rgba(255,190,110,'+p.a*(.6+.4*Math.sin(p.p*3))+')':'rgba(190,215,230,'+p.a*.5+')';x.fill()});requestAnimationFrame(t)})();
})();
