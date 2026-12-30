// Schnittpositionen im arttv-Beitrag (Sekunden bei 25 Bildern pro Sekunde).
const filmURL='https://arttv.ch/videos/mainvideos/gelbe_tage.mov'
const cuts=[
 {scene:3,start:10,end:25.96,page:'7',title:'Vorspann · Bildvergleich',prompt:'Was siehst du von der liegenden Frau und vom Raum um sie herum? Vergleiche das Bild mit der ersten Regieanweisung. Der Vorspann enthält keinen Dialog.'},
 {scene:3,start:34.08,end:48.68,page:'7–8',title:'Das Glück ausrufen',prompt:'Achte auf die Lautstärke der Frau und die Antwort des Mannes. Was verändert der Schnitt von einem Gesicht zum anderen?'},
 {scene:2,start:63.36,end:92.56,page:'5–6',title:'Die Mannschaften',prompt:'Hör auf den Rhythmus, mit dem der Bruder die Gruppen aufzählt. Wie klingt danach seine Behauptung, es sei nur ein Spiel?'},
 {scene:1,start:108.84,end:140.84,page:'4',title:'Ein Streit wird körperlich',prompt:'Wann kippt das Raufen der Geschwister in Stille? Beschreibe die Körperhaltung beider Figuren vor und nach dem Lachen.'},
 {scene:6,start:170.92,end:179.8,page:'15',title:'Der gelbe Tag',prompt:'Folge dem Blick der Frau, während der Mann antwortet. Wirkt sie ihm zugewandt oder schon in ihrer Erinnerung versunken? Nenne ein sichtbares Detail.'},
 {scene:8,start:202.44,end:210.16,page:'21',title:'Der Blick des Bruders',prompt:'Was macht die Frau mit ihren Händen, während der Bruder von Freiheit spricht? Vergleiche die Nähe der Körper mit dem Wortwechsel.'},
 {scene:15,start:236.92,end:267.68,page:'38',title:'Die Drohung in der Pause',prompt:'Achte auf die Pausen und die wiederholte Frage des Mannes. Wann wird seine Stimme bedrohlich? Beschreibe, was du dabei in seinem Gesicht siehst.'}
]
const interviews=[
 {start:92.56,end:108.84,title:'Die Zweifel des Bruders',
  summary:'Janjic erklärt, dass der Bruder die Beziehung wegen der unterschiedlichen ethnischen Herkunft für aussichtslos hält.',
  questions:[
   [1,'Im Gespräch der Geschwister fällt das Wort Religion. Was verändert sich, wenn ihr den Streit mit Janjics Hinweis auf Herkunft lest?']
  ]},
 {start:140.84,end:170.92,title:'Warum «Gelbe Tage» im Plural?',
  summary:'Janjic führt den Titel auf eine Erinnerung der Frau zurück. Das Unbehagen reicht für sie von der Zeit vor dem Krieg bis in die Nachkriegszeit.',
  questions:[
   [6,'Wann wird der Abend mit dem Eis unheimlich? Was spricht dafür, dass die Frau dieses Gefühl auch beim Abschied erlebt?'],
   [14,'Würdet ihr die schlaflose Nacht nach dem Krieg zu den «gelben Tagen» zählen? Welche Erinnerung des Paars spricht dafür oder dagegen?']
  ]},
 {start:210.16,end:236.92,title:'Wie kann es dazu kommen?',
  summary:'Janjic wollte möglichst wenig werten. Sie liess reale Parteinamen weg, damit die Geschichte auch ausserhalb des Balkans spielen könnte.',
  questions:[
   [2,'Was hört ihr in den erfundenen Mannschaftsnamen? Wie würde sich euer Urteil über das Spiel mit realen Gruppennamen ändern?'],
   [8,'Der Bruder erzählt vom Angriff und davon, wie er den Mann gerettet hat. Wie viel Spielraum lässt euch die Reaktion der Schwester für ein eigenes Urteil?'],
   [15,'Wo stösst der Versuch, wenig zu werten, bei der Drohung mit dem Revolver an Grenzen? Begründet eure Sicht mit einer Regieanweisung.']
  ]}
]
for(const interview of interviews){
 for(const [scene,prompt] of interview.questions){
  cuts.push({scene,prompt,interview,page:scenes[scene-1][1],title:interview.title,start:interview.start,end:interview.end})
 }
}
function filmTime(seconds){
 return Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0')
}
function filmButton(clip,overview){
 const name=overview?(clip===cuts[0]?'Vorspann · Vergleich mit Szene 3':clip.scene+'. '+scenes[clip.scene-1][0]):clip.title
 return `<button class="filmJump" data-cut="${cuts.indexOf(clip)}"><span>▶ ${filmTime(clip.start)}</span>${name}</button>`
}
function filmSection(i){
 const list=cuts.filter(c=>c.scene===i+1)
 if(!list.length)return ''
 const stage=list.filter(c=>!c.interview)
 const talk=list.find(c=>c.interview)
 return `<section class="filmSection">
 ${stage.length?'<small>Auf der Bühne · arttv</small>':''}
 ${stage.map(c=>`<div class="filmTask">${filmButton(c,false)}<p><strong>S. ${c.page}</strong> · ${c.prompt}</p></div>`).join('')}
 ${talk?`<div class="filmTask discussion"><small>Daniela Janjic im Interview · arttv</small>
 ${filmButton(talk,false)}<p>${talk.interview.summary}</p>
 <p><strong>Zur Diskussion · S. ${talk.page}</strong><br>${talk.prompt}</p></div>`:''}
 <div id="filmSlot"></div>
 <div class="source">Video von <a href="https://arttv.ch/buehne/gelbe-tage/" target="_blank" rel="noopener noreferrer">arttv ↗</a> · Lädt erst beim Abspielen.</div></section>`
}
function stopFilm(){
 const player=$('sceneFilm')
 if(player){player.pause();player.removeAttribute('src');player.load();player.remove()}
}
function playCut(clip){
 if($('modal').open){
  $('interviewPlayer')?.remove()
  $('modal').close()
 }
 if(index!==clip.scene-1){
  history.pushState(null,'','#'+clip.scene)
  render()
 }
 stopFilm()
 const textPane=$('script')
 const page=[...textPane.querySelectorAll('small')].find(el=>el.textContent==='Seite '+parseInt(clip.page))
 if(page&&!textPane.hidden)textPane.scrollTop+=page.getBoundingClientRect().top-textPane.getBoundingClientRect().top-12
 const slot=$('filmSlot')
 const section=document.querySelector('.filmSection')
 section.querySelectorAll('[data-cut]').forEach(btn=>btn.setAttribute('aria-pressed',cuts[Number(btn.dataset.cut)]===clip))
 const task=section.querySelector('[aria-pressed="true"]').closest('.filmTask')
 task.append(slot)
 slot.innerHTML=`<video id="sceneFilm" controls playsinline aria-label="arttv · ${clip.title}"></video>
 <div class="filmBar"><button id="replay">↺ Wiederholen</button><button id="hideFilm">Schliessen</button></div>
 <div id="filmStatus" role="status" class="source"></div>`
 const player=$('sceneFilm')
 const status=$('filmStatus')
 const url=filmURL+'#t='+clip.start+','+clip.end
 status.textContent='Ausschnitt wird geladen …'
 player.src=filmURL
 player.onloadedmetadata=()=>{player.currentTime=clip.start}
 let timer
 player.onpause=()=>cancelAnimationFrame(timer)
 function checkEnd(){
  if(player.paused||!player.isConnected)return
  if(player.currentTime>=clip.end-.025){player.pause();return}
  timer=requestAnimationFrame(checkEnd)
 }
 player.ontimeupdate=()=>{
  if(player.currentTime>=clip.end&&!player.paused)player.pause()
 }
 player.onplay=()=>{
  if(player.readyState&& (player.currentTime>=clip.end-.1||player.currentTime<clip.start-.1))player.currentTime=clip.start
 }
 player.onplaying=()=>{status.textContent='';cancelAnimationFrame(timer);checkEnd()}
 player.onerror=()=>{
  status.innerHTML=`Video hier nicht abspielbar. <a href="${url}" target="_blank" rel="noopener noreferrer">Bei ${filmTime(clip.start)} öffnen ↗</a> oder die Zeit im <a href="https://arttv.ch/buehne/gelbe-tage/" target="_blank" rel="noopener noreferrer">arttv-Beitrag ↗</a> wählen.`
 }
 function start(){
  player.play().catch(error=>{
   if(error.name==='NotAllowedError')status.textContent='Zum Starten im Video auf Wiedergabe tippen.'
  })
 }
 $('replay').onclick=()=>{player.currentTime=clip.start;start()}
 $('hideFilm').onclick=()=>{stopFilm();slot.replaceChildren()
  section.querySelectorAll('[data-cut]').forEach(btn=>btn.removeAttribute('aria-pressed'))}
 start()
 task.scrollIntoView({block:'center'})
}
document.addEventListener('click',event=>{
 const btn=event.target.closest('[data-cut]')
 if(btn)playCut(cuts[Number(btn.dataset.cut)])
})
