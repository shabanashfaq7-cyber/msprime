var EMAIL='shabanashfaq7@gmail.com';
var S=[
{id:'the-bell-of-eyam',t:'h',y:'1665',p:'Eyam, England',n:'The Bell of Eyam',d:'A village seals itself off to stop the plague. Then the bell starts ringing at night.',m:9,b:['The rector had ordered the church bell silent after the third burial that week. Silence, he said, was the only mercy left to a village that could not leave. So when it rang again on the night of the first frost, Margaret Hadfield sat up in bed and listened with her whole body.','It rang seven times, slow and even, the way it had for funerals. She counted the graves in her head. There were six fresh ones that week.']},
{id:'letters-from-the-crimea',t:'r',y:'1855',p:'Sevastopol, Crimea',n:'Letters from the Crimea',d:'A nurse and a wounded officer fall in love through letters that never quite reach each other.',m:11,b:['Eleanor wrote her first letter by lamplight in the hospital tent, because the captain in the third bed had asked her to write to his mother and then forgotten what to say. She wrote what she herself would have wanted to hear.','Three weeks later a reply came, but it was not from his mother.']},
{id:'candles-in-the-gaol',t:'h',y:'1692',p:'Salem, Massachusetts',n:'Candles in the Gaol',d:'The jailer counts his prisoners every evening. One night the count is wrong by one.',m:8,b:['Josiah Pruitt counted his prisoners every evening, always in the same order, always aloud. Eleven women and four men, and the count had never once failed him.','On the night the snow came early he counted sixteen. He counted again, and the sixteenth stood in the corner where the candle did not reach.']},
{id:'the-last-waltz',t:'r',y:'1789',p:'Versailles, France',n:'The Last Waltz',d:'A maid and a young musician share one dance in a palace that is about to fall.',m:10,b:['Nobody at Versailles noticed Camille. That was her talent. She could cross the Hall of Mirrors with a tray of glasses and leave no reflection behind.','Only the second violinist saw her, and he missed a note because of it.']},
{id:'the-convent-wall',t:'h',y:'1634',p:'Loudun, France',n:'The Convent Wall',d:'Sisters begin whispering in voices that are not their own. The priest has a secret of his own.',m:12,b:['It began with one sister who stopped eating and started speaking Latin she had never been taught. By the feast of Saint Agnes, half the convent was awake at night, whispering against the wall.','Father Aubin was sent to listen. He did not tell the bishop what the wall said back.']},
{id:'the-lighthouse-keepers-letters',t:'r',y:'1891',p:'Cornwall, England',n:"The Lighthouse Keeper's Letters",d:'Every storm night, a lamp is lit for a ship that sailed twenty years ago.',m:9,b:['Every storm night, old Tamsin climbed the ninety-one steps to light a second lamp. The keeper never asked why. He only knew the ship she waited for had sailed twenty years before he was born.','That winter a boat came in with a letter addressed to her, in handwriting the sea had not managed to erase.']}
];
(function(){
var h='<header><a class="logo" href="index.html">The Candlelit <i>Archive</i></a><nav><a href="index.html#stories">Stories</a><a href="about.html">About</a><a href="contact.html">Contact</a></nav></header>';
var f='<footer><p><a href="about.html">About</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms</a></p><p>Jumeirah Lakes Towers, Dubai, UAE &middot; <a href="mailto:'+EMAIL+'">'+EMAIL+'</a></p><p>&copy; 2026 The Candlelit Archive. Stories are fiction inspired by real history.</p></footer>';
var a=document.getElementById('hd'),b=document.getElementById('ft');if(a)a.innerHTML=h;if(b)b.innerHTML=f;
var g=document.getElementById('grid');
if(g){
g.innerHTML=S.map(function(s){return '<a class="card '+s.t+'" href="story.html?s='+s.id+'"><div class="yr">'+s.y+'</div><div class="place">'+s.p+'</div><h3>'+s.n+'</h3><p>'+s.d+'</p><div class="meta"><span>'+(s.t=='h'?'Horror':'Romance')+'</span><span>'+s.m+' min read</span></div></a>'}).join('');
var tb=document.querySelectorAll('.tabs button'),cs=g.children;
function F(k){tb.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.f===k)});[].forEach.call(cs,function(c,i){c.classList.toggle('hide',k!=='all'&&S[i].t!==k)})}
tb.forEach(function(x){x.onclick=function(){F(x.dataset.f)}});
document.querySelectorAll('.door').forEach(function(d){d.onclick=function(){F(d.dataset.go)}});
}
var st=document.getElementById('story');
if(st){var id=new URLSearchParams(location.search).get('s'),s=S.filter(function(x){return x.id===id})[0];
if(!s){st.innerHTML='<h1>Story not found</h1><p><a href="index.html#stories" style="color:var(--candle)">Back to all stories</a></p>'}
else{document.title=s.n+' | The Candlelit Archive';
st.innerHTML='<div class="yr" style="color:var(--'+(s.t=='h'?'frost':'rose')+')">'+s.y+'</div><div class="place">'+s.p+' &middot; '+s.m+' min read</div><h1>'+s.n+'</h1><div class="txt">'+s.b.map(function(p){return '<p>'+p+'</p>'}).join('')+'</div><p style="margin-top:30px"><a href="index.html#stories" style="color:var(--candle)">More stories</a></p>'}}
var cf=document.getElementById('cf');
if(cf)cf.onsubmit=function(e){e.preventDefault();var d=new FormData(cf);location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Message from '+d.get('n'))+'&body='+encodeURIComponent(d.get('m')+'\n\nFrom: '+d.get('n')+' ('+d.get('e')+')')};
})();
