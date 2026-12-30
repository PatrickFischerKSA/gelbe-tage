const $=id=>document.getElementById(id), num=i=>String(i+1).padStart(2,'0'), act=i=>i<6?1:i<10?2:3
let index=0, url='', data={},saved=true
try{data=JSON.parse(localStorage.getItem('gelbe-tage-v1')||'{}')}catch{saved=false}
function persist(){
 try{localStorage.setItem('gelbe-tage-v1',JSON.stringify(data));saved=true}catch{saved=false}
 $('status').textContent=saved?'Lokal in diesem Browser gespeichert':'Speichern blockiert. Bitte Notizbuch exportieren.'
}
function menu(){
 return scenes.map(([t],i)=>([0,6,10].includes(i)?'<h3>'+act(i)+'. Akt</h3>':'')+
 `<a href="#${i+1}" ${index===i?'aria-current="page"':''}><span>${num(i)}</span>${t}${data[i]?.done?' ✓':''}</a>`).join('')
}
function progress(){
 $('menu').innerHTML=menu()
 $('done').textContent=data[index].done?'✓ Gelesen':'Als gelesen markieren'
 $('done').setAttribute('aria-pressed',!!data[index].done)
 $('list').textContent='Szenen '+num(index)+'/17'
}
function render(){
 stopFilm()
 index=Math.max(0,Math.min(16,(parseInt(location.hash.slice(1))||1)-1))
 data[index]??={}
 const [t,page,plot,term,fact,idea,q]=scenes[index]
 document.title=t+' · Gelbe Tage'
 $('content').innerHTML=`<div class="hero"><div><small>Daniela Janjic · Gelbe Tage</small><h1>${t}</h1><b>${act(index)}. Akt &nbsp; / &nbsp; Szene ${num(index)}</b> &nbsp; · &nbsp; S. ${page}</div>${stage(index)}</div>
 ${filmSection(index)}
 <div class="grid"><section><small>Im Text</small><h2>Was geschieht?</h2>${plot}</section><section><small>Sachkommentar</small><h2>${term}</h2>${fact}</section></div>
 <section class="idea"><small>Szenische Skizze &nbsp; / &nbsp; Regieidee</small>${idea}</section>
 ${historyCard(index)}`
 $('note').value=data[index].text||''
 $('question').textContent=q
 $('status').textContent=saved?'Notizen bleiben in diesem Browser.':'Speichern blockiert. Bitte Notizbuch exportieren.'
 $('prev').disabled=index===0
 $('next').textContent=index===16?'Notizbuch →':'Weiter →'
 $('pdf').textContent=url?'PDF S. '+page.split('–')[0]+' ↗':'PDF öffnen ↗'
 progress()
 readScene()
 window.scrollTo(0,0)
}
function show(html){$('sceneFilm')?.pause();$('body').innerHTML=html;$('modal').showModal();$('modal').scrollTop=0}
$('modal').onclick=e=>{
 if(e.target.closest('a[href^="#"]'))$('modal').close()
 if(e.target.id==='loadInterview'){
  const frame=document.createElement('iframe')
  frame.id='interviewPlayer'
  frame.title='arttv · Gelbe Tage mit Daniela Janjic'
  frame.referrerPolicy='no-referrer'
  frame.allowFullscreen=true
  frame.src='https://arttv.ch/videoembed/?vid_id=651'
  e.target.replaceWith(frame)
  frame.scrollIntoView({block:'nearest'})
 }
}
$('modal').addEventListener('close',()=>$('interviewPlayer')?.remove())
$('list').onclick=()=>show('<h2>Alle Szenen</h2><div class="links">'+menu()+'</div>')
$('note').oninput=()=>{data[index].text=$('note').value;persist()}
$('done').onclick=()=>{data[index].done=!data[index].done;persist();progress()}
$('prev').onclick=()=>location.hash=index
$('next').onclick=()=>{if(index===16)$('journal').click();else location.hash=index+2}
$('journal').onclick=()=>{
 show('<h2>Mein Notizbuch</h2>'+scenes.filter((_,i)=>data[i]?.done).length+' von 17 Szenen gelesen · <button id="export">Als Text speichern ↓</button>'+scenes.map(([t],i)=>`<p><a href="#${i+1}">${num(i)} &nbsp; ${t} ${data[i]?.done?'✓':''}</a></p><div class="entry"></div>`).join(''))
 document.querySelectorAll('.entry').forEach((el,i)=>el.textContent=data[i]?.text||'')
 $('export').onclick=()=>{
 const text='Daniela Janjic · Gelbe Tage\n'+scenes.map(([t,p,,,,,q],i)=>`\n${num(i)} ${t} (S. ${p}) ${data[i]?.done?'✓':''}\n${q}\n${data[i]?.text||''}\n`).join('')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download='Gelbe-Tage-Notizen.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
}
$('info').onclick=()=>show(`<small>Daniela Janjic</small><h2>Gelbe Tage</h2>
<p>Wie wird aus einem Mitspieler ein Feind? Folge beim Lesen dem Wort «wir». Zeichne nach jedem Akt einen Kreis um die Figuren, die damit gemeint sind.</p>
<section class="authorBox" aria-labelledby="authorTitle">
<figure class="portrait">
<a href="https://www.archiv.burg-huelshoff.de/programm/kuenstlerinnen/daniela-janjic" target="_blank" rel="noopener noreferrer">
<img src="https://www.archiv.burg-huelshoff.de/media/pages/programm/kuenstlerinnen/daniela-janjic/f30aa3a4c4-1622615948/daniela-janjic-c-daniela-janjic-481x584-q92-500x-q90.jpg" alt="Porträt von Daniela Janjic" referrerpolicy="no-referrer" onerror="this.hidden=true">
</a>
<figcaption>© Daniela Janjic<br><a href="https://www.archiv.burg-huelshoff.de/programm/kuenstlerinnen/daniela-janjic" target="_blank" rel="noopener noreferrer">Burg Hülshoff ↗</a></figcaption>
</figure>
<small>Zur Autorin</small><h3 id="authorTitle">Daniela Janjic</h3>
<p>Daniela Janjic wurde 1984 in Mostar geboren. Sie wuchs in Bosnien und Herzegowina und in Schweden auf. 1993 kam sie in die Schweiz.</p>
<p>Ihr erstes Theaterstück «Gelbe Tage» entstand 2005/06 in der Zürcher Schreibwerkstatt «Dramenprozessor». Janjic lässt den Schauplatz offen. Woran erkennst du in <a href="#9">Szene 9</a>, wie der Krieg die Stadt verändert hat?</p>
<div class="source"><a href="https://www.rowohlt-theaterverlag.de/autor/daniela-janjic-198" target="_blank" rel="noopener">Rowohlt Theater Verlag ↗</a> · <a href="https://mtlproduktionen.ch/produktionen/daniela-janjic" target="_blank" rel="noopener">MTL Produktionen ↗</a></div>
<div class="interview">
<small>Im Gespräch · arttv · 4 Min. 40 Sek.</small>
<h4>Daniela Janjic über «Gelbe Tage»</h4>
<p>Der Beitrag verbindet Szenen aus der Inszenierung mit einem Interview. Die drei Aussagen von Janjic könnt ihr unten direkt mit den Szenen vergleichen.</p>
<button type="button" id="loadInterview">▶ Video von arttv laden</button>
<a class="source" href="https://arttv.ch/buehne/gelbe-tage/" target="_blank" rel="noopener noreferrer">Beitrag bei arttv öffnen ↗</a>
</div>
</section>
<section class="filmIndex"><h3>Daniela Janjic im Gespräch</h3>
<p>Wählt eine Szene für den Interviewausschnitt und die Diskussionsfrage. Die Zuordnungen sind Lesevorschläge. Janjic selbst nennt keine Szenennummern.</p>
${interviews.map(t=>`<div class="talkGroup"><strong>${t.title}</strong>
${cuts.filter(c=>c.interview===t).map(c=>filmButton(c,true)).join('')}</div>`).join('')}
</section>
<section class="filmIndex"><h3>Auf der Bühne · in Filmreihenfolge</h3>
<p>Wähle eine Stelle, um die Szene mit Video und Beobachtungsauftrag zu öffnen.</p>
${cuts.filter(c=>!c.interview).map(c=>filmButton(c,true)).join('')}</section>
<h3>Figuren · S. 2</h3>Die Frau (25) und ihr Bruder (21) zählen zu den «hinterhältigen Kartoffeln». Der Mann (26) gehört zu den «verdorbenen Bauern». Die «roten Aggros» treten als dritte Partei ohne eigene Bühnenfigur auf. Die abwertenden Namen legen keine eindeutige Zuordnung zu realen Bevölkerungsgruppen fest.
<h3>Lesespuren</h3>
<p>Spiel und Bündnis · <a href="#2">Mannschaften</a> → <a href="#5">Allianz</a> → <a href="#8">Bruch</a></p>
<p>Glück und Angst · <a href="#3">Sonne</a> → <a href="#6">Gelber Tag</a> → <a href="#14">Nacht</a></p>
<p>Wer erzählt? · <a href="#7">Graben</a> → <a href="#8">Bruder</a> → <a href="#14">Mann</a> → <a href="#17">Schluss</a></p>
<h3>Zur Arbeit mit dem Text</h3>Die Seiten beziehen sich auf das 42-seitige Manuskript des Rowohlt Theater Verlags. Der Originaltext wird mit dem Passwort im Browser freigeschaltet. Über «PDF öffnen» kannst du zusätzlich dein eigenes Exemplar aufrufen. Die Bilder und Regieideen sind eigene Entwürfe. Die letzten Szenen behandeln häusliche Gewalt, eine Todesdrohung und Suizid.
<h3>Werkangaben</h3>Uraufführung am 26. Januar 2008 im Theater an der Winkelwiese in Zürich unter der Regie von Stephan Roppel. <a target="_blank" rel="noopener" href="https://www.rowohlt-theaterverlag.de/theaterstueck/gelbe-tage-1874">Zum Verlag ↗</a>`)
function openPDF(){window.open(url+'#page='+parseInt(scenes[index][1]),'_blank','noopener')}
$('file').onchange=()=>{const f=$('file').files[0];if(!f)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);$('modal').close();render();openPDF()}
$('pdf').onclick=()=>{if(url)return openPDF();show('<h2>Mit dem Original lesen</h2><p>Wähle dein eigenes PDF von «Gelbe Tage». Es bleibt auf deinem Gerät. Die Seite öffnet das Manuskript in einem neuen Tab. Je nach PDF-Programm musst du die angegebene Seite selbst aufrufen.</p><button id="pick">PDF auswählen</button>');$('pick').onclick=()=>$('file').click()}
window.onhashchange=render
render()
