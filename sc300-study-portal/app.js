(function(){
var S=window.SC300, $=function(s){return document.querySelector(s)};
var store={get:function(k,d){try{var v=localStorage.getItem('sc300.'+k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem('sc300.'+k,JSON.stringify(v))}catch(e){}}};
var sheets=S.sheets, cur=null;
function esc(s){return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function renderMap(){
  var done=store.get('done',{}),g='',h='';
  sheets.forEach(function(s){
    if(s.group!==g){g=s.group;h+='<h4>'+esc(g)+'</h4>'}
    h+='<a href="#'+s.id+'" data-id="'+s.id+'" class="'+(cur&&cur.id===s.id?'on':'')+'"><i>'+(done[s.id]?'✓':'·')+'</i>'+esc(s.title)+'</a>';
  });
  $('#map').innerHTML=h;
}
function pct(){var d=store.get('done',{}),n=sheets.filter(function(s){return s.study}).length,c=sheets.filter(function(s){return s.study&&d[s.id]}).length;return[c,n]}
var special={
 quiz:function(el){
  el.innerHTML+='<div class="row"><label>Domain: <select id="qd"><option value="all">All</option>'+S.domains.map(function(d){return'<option>'+d+'</option>'}).join('')+'</select></label><button class="pri" id="qgo">Start / reshuffle</button></div><div id="qbody"></div>';
  $('#qgo').onclick=function(){
    var d=$('#qd').value,pool=S.quiz.filter(function(q){return d==='all'||q.d===d});
    pool=pool.slice().sort(function(){return Math.random()-.5}).slice(0,15);
    var h='';pool.forEach(function(q,i){
      var multi=q.a.length>1;
      h+='<div class="q" data-i="'+i+'"><b>'+(i+1)+'. '+esc(q.q)+'</b>'+(multi?' <em>(choose '+q.a.length+')</em>':'')+q.o.map(function(o,j){return'<label><input type="'+(multi?'checkbox':'radio')+'" name="q'+i+'" value="'+j+'"> '+esc(o)+'</label>'}).join('')+'<div class="why" hidden></div></div>';
    });
    h+='<button class="pri" id="qsub">Score it</button> <span id="qscore"></span>';
    $('#qbody').innerHTML=h;
    $('#qsub').onclick=function(){
      var ok=0;pool.forEach(function(q,i){
        var box=document.querySelector('.q[data-i="'+i+'"]'),sel=[].slice.call(box.querySelectorAll('input:checked')).map(function(x){return+x.value}).sort();
        var right=sel.length===q.a.length&&sel.every(function(v,k){return v===q.a.slice().sort()[k]});
        if(right)ok++;box.classList.add(right?'right':'wrong');
        var w=box.querySelector('.why');w.hidden=false;w.textContent=(right?'Correct. ':'Answer: '+q.a.map(function(j){return q.o[j]}).join(' + ')+'. ')+q.w;
      });
      $('#qscore').textContent=ok+' / '+pool.length;
      var hist=store.get('quiz',[]);hist.push({t:Date.now(),s:ok,n:pool.length,d:d});store.set('quiz',hist.slice(-50));
    };
  };
 },
 cards:function(el){
  var deck=S.cards.slice().sort(function(){return Math.random()-.5}),i=0,flip=false,known=store.get('known',{});
  el.innerHTML+='<div id="cbody"></div>';
  function draw(){
    var c=deck[i%deck.length];
    $('#cbody').innerHTML='<p>Card '+(i%deck.length+1)+' / '+deck.length+' · known '+Object.keys(known).length+'</p><div class="card"><div class="face" id="face">'+esc(flip?c[1]:c[0])+'</div></div><div class="row"><button id="flip">Flip</button><button id="no">Still learning</button><button class="pri" id="yes">Got it</button></div>';
    $('#face').onclick=$('#flip').onclick=function(){flip=!flip;draw()};
    $('#yes').onclick=function(){known[c[0]]=1;store.set('known',known);i++;flip=false;draw()};
    $('#no').onclick=function(){delete known[c[0]];store.set('known',known);i++;flip=false;draw()};
  }draw();
 },
 labs:function(el){
  var d=store.get('labs',{});
  el.innerHTML+='<p>Source: <a href="https://github.com/MicrosoftLearning/SC-300-Identity-and-Access-Administrator/tree/master/Instructions/Labs">MicrosoftLearning/SC-300 labs</a>. Use a free Microsoft 365 developer/trial tenant. Tick each as you finish it.</p><div id="lb"></div>';
  $('#lb').innerHTML=S.labs.map(function(l,i){return'<label style="display:block"><input type="checkbox" data-i="'+i+'" '+(d[i]?'checked':'')+'> Lab '+(i<10?'0':'')+i+' — '+esc(l)+'</label>'}).join('');
  $('#lb').onchange=function(e){d[e.target.dataset.i]=e.target.checked;store.set('labs',d)};
 },
 progress:function(el){
  var p=pct(),d=store.get('known',{}),h=store.get('quiz',[]),labs=store.get('labs',{}),nl=Object.keys(labs).filter(function(k){return labs[k]}).length;
  var best={};h.forEach(function(r){var k=r.d;best[k]=Math.max(best[k]||0,Math.round(100*r.s/r.n))});
  el.innerHTML+='<h2>Sheets read</h2><div class="bar"><div style="width:'+(100*p[0]/p[1])+'%"></div></div><p>'+p[0]+' of '+p[1]+'</p><h2>Labs</h2><div class="bar"><div style="width:'+(100*nl/S.labs.length)+'%"></div></div><p>'+nl+' of '+S.labs.length+'</p><h2>Flashcards known</h2><p>'+Object.keys(d).length+' of '+S.cards.length+'</p><h2>Best quiz score by domain</h2><table><tr><th>Domain</th><th>Best</th></tr>'+(Object.keys(best).map(function(k){return'<tr><td>'+esc(k==='all'?'All domains':k)+'</td><td>'+best[k]+'%</td></tr>'}).join('')||'<tr><td colspan=2>No attempts yet</td></tr>')+'</table><button id="reset">Reset all progress</button>';
  $('#reset').onclick=function(){if(confirm('Clear sheets, labs, cards, quiz history and notes?')){Object.keys(localStorage).forEach(function(k){if(k.indexOf('sc300.')===0)localStorage.removeItem(k)});location.reload()}};
 }
};
function show(){
  var id=location.hash.slice(1)||sheets[0].id;cur=sheets.filter(function(s){return s.id===id})[0]||sheets[0];
  var i=sheets.indexOf(cur),el=$('#sheet');
  var d0=store.get('done',{});
  el.innerHTML='<h1>'+esc(cur.title)+'</h1>'+(cur.html||'')+'<div id="extra"></div>'+(cur.study?'<div class="done"><label><input type="checkbox" id="dn" '+(d0[cur.id]?'checked':'')+'> Mark this sheet as studied</label></div>':'')+'<div class="pager"><span>'+(i>0?'<a href="#'+sheets[i-1].id+'">← '+esc(sheets[i-1].title)+'</a>':'')+'</span><span>'+(i<sheets.length-1?'<a href="#'+sheets[i+1].id+'">'+esc(sheets[i+1].title)+' →</a>':'')+'</span></div>';
  if(special[cur.kind])special[cur.kind]($('#extra'));
  if(cur.study)$('#dn').onchange=function(e){d0[cur.id]=e.target.checked;store.set('done',d0);renderMap()};
  $('#ctx').textContent=cur.group+' › '+cur.title;
  var notes=store.get('notes',{});$('#notes').value=notes[cur.id]||'';
  $('#notes').oninput=function(e){notes[cur.id]=e.target.value;store.set('notes',notes)};
  renderMap();$('#map').classList.remove('open');window.scrollTo(0,0);
}
window.addEventListener('hashchange',show);
// display
var disp=store.get('x',null)||{};try{disp=JSON.parse(localStorage.getItem('sc300Display')||'{}')}catch(e){}
function applyD(){var t=disp.theme||'auto';document.documentElement.setAttribute('data-theme',t);document.documentElement.style.setProperty('--fs',(disp.size||100)+'%');$('#themeBtn').textContent='Theme: '+t[0].toUpperCase()+t.slice(1);try{localStorage.setItem('sc300Display',JSON.stringify(disp))}catch(e){}}
$('#themeBtn').onclick=function(){var o=['auto','light','dark'];disp.theme=o[(o.indexOf(disp.theme||'auto')+1)%3];applyD()};
$('#aPlus').onclick=function(){disp.size=Math.min(140,(disp.size||100)+10);applyD()};
$('#aMinus').onclick=function(){disp.size=Math.max(80,(disp.size||100)-10);applyD()};
$('#menuBtn').onclick=function(){$('#map').classList.toggle('open')};
// search palette
var sel=0,list=[];
function openP(){$('#palette').hidden=false;$('#q').value='';filt();$('#q').focus()}
function closeP(){$('#palette').hidden=true}
function filt(){var q=$('#q').value.toLowerCase();list=sheets.filter(function(s){return!q||(s.title+' '+s.group+' '+(s.text||'')).toLowerCase().indexOf(q)>-1}).slice(0,12);sel=0;
  $('#results').innerHTML=list.map(function(s,i){return'<li data-i="'+i+'" class="'+(i===sel?'sel':'')+'">'+esc(s.group)+' › '+esc(s.title)+'</li>'}).join('')}
$('#searchBtn').onclick=openP;$('#q').oninput=filt;
$('#results').onclick=function(e){var li=e.target.closest('li');if(li){location.hash=list[li.dataset.i].id;closeP()}};
document.addEventListener('keydown',function(e){
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openP()}
  else if(e.key==='Escape')closeP();
  else if(!$('#palette').hidden&&e.key==='Enter'&&list[sel]){location.hash=list[sel].id;closeP()}
  else if(!$('#palette').hidden&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:list.length-1))%list.length;[].forEach.call($('#results').children,function(li,i){li.classList.toggle('sel',i===sel)})}
});
$('#palette').onclick=function(e){if(e.target.id==='palette')closeP()};
// index text for search
sheets.forEach(function(s){var d=document.createElement('div');d.innerHTML=s.html||'';s.text=d.textContent});
applyD();show();
})();
