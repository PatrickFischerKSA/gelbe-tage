// Jede Station enthält Datum, Überschrift, Erläuterung, Kartenobjekte, Szenen und Quellen.
const court='https://www.icty.org/en/about/what-former-yugoslavia'
const references=[
 ['ICTY · Die Konflikte',court+'/conflicts'],
 ['ICTY · Die sechs Republiken',court],
 ['UN · Serbien und Montenegro','https://digitallibrary.un.org/record/1129731?ln=en'],
 ['UN · Kosovo','https://peacekeeping.un.org/en/factsheet/unmik'],
 ['ICTY · Prijedor','https://www.icty.org/en/outreach/bridging-the-gap-with-local-communities/prijedor'],
 ['ICTY · Sarajevo',timeline[2][4]],
 ['ICTY · Mostar',timeline[1][4]],
 ['UN · Resolution 824','https://digitallibrary.un.org/record/166133?ln=en&v=pdf'],
 ['ICTY · Washingtoner Abkommen',timeline[1][6]],
 ['UN · Srebrenica',timeline[3][4]],
 ['bpb · Dayton',timeline[4][4]],
 ['ICTY · Anerkennung Bosniens','https://www.icty.org/x/cases/krstic/tjug/en/krs-tj010802e-1.htm'],
 ['UN · Mitgliedstaaten','https://www.un.org/sites/un2.un.org/files/member_states.pdf#page=5']
]
const periods=[
 [
 ['1990','Sechs Republiken, ein Staat','Die Sozialistische Föderative Republik Jugoslawien umfasste sechs Teilrepubliken. Innerhalb Serbiens lagen die autonomen Provinzen Kosovo und Vojvodina. In der politischen und wirtschaftlichen Krise schürten nationalistische Politiker Misstrauen zwischen Nachbarn.',[],[1,2,3,4],[0,1]],
 ['Juni 1991','Zwei Erklärungen am selben Tag','Slowenien und Kroatien erklärten am 25. Juni ihre Unabhängigkeit. In Slowenien endeten die Kämpfe nach zehn Tagen. In Kroatien dauerte der Krieg bis 1995. Was verschweigt die gleiche Farbe auf der Karte über diese beiden Wege?',['SVN','HRV'],[2,4,5],[0]],
 ['Herbst 1991','Mazedonien löst sich','Die damalige Republik Mazedonien erklärte im September ihre Unabhängigkeit. Die Loslösung verlief friedlich. Seit 2019 trägt der Staat den Namen Nordmazedonien. Vergleiche den Süden der Karte mit dem Nordwesten.',['MKD'],[1,2,4],[0,12]],
 ['April 1992','Ein neuer Staat im Zentrum','Am 6. April erkannte die Europäische Gemeinschaft Bosnien und Herzegowina an. Der Krieg um die Kontrolle des Landes eskalierte. Serbien und Montenegro bildeten die Bundesrepublik Jugoslawien. Auf der zweiten Karte kannst du die Ereignisse in Bosnien und Herzegowina verfolgen.',['BIH'],[4,5,6,7],[1,11]],
 ['2006','Das Ende des Staatenbunds','2003 wurde aus der Bundesrepublik Jugoslawien der Staatenbund Serbien und Montenegro. Im Juni 2006 trennten sich die beiden Staaten. Kosovo stand seit 1999 unter UN-Übergangsverwaltung und ist hier schraffiert. Die Karte endet vor der Unabhängigkeitserklärung Kosovos von 2008.',['SRB','MNE'],[16,17],[2,3]]
 ],
 [
 ['April 1992','Prijedor und Sarajevo','In Sarajevo begann die jahrelange Belagerung. Im Nordwesten übernahmen serbische Kräfte am 30. April die Macht in Prijedor. Tausende nichtserbische Zivilpersonen wurden anschliessend in den Lagern Omarska, Keraterm und Trnopolje festgehalten. Vergleiche die Entfernungen zwischen den beiden Orten.',['Prijedor','Sarajevo'],[6,9,10],[4,5]],
 ['1992–93','Frühere Verbündete in Mostar','Im Raum Mostar hatten bosniakische und bosnisch-kroatische Kräfte 1992 gemeinsam gekämpft. 1993 kämpften sie gegeneinander. Die Stadt zerfiel in einen überwiegend bosniakischen Osten und einen überwiegend kroatischen Westen. Im Drama verdichtet sich der Bruch eines Bündnisses zu einer einzigen Nacht.',['Mostar'],[5,7,8,13],[6,8]],
 ['Mai 1993','Sechs UN-Schutzzonen','Resolution 824 des UN-Sicherheitsrats nannte diese sechs Städte und ihre Umgebung als Schutzzonen. Die Kreise markieren die Stadtzentren. Der Beschluss allein konnte Angriffe auf die Bevölkerung nicht verhindern. Vergleiche die Lage von Bihać im Westen mit den Orten an der Ostgrenze.',['Bihać','Tuzla','Sarajevo','Goražde','Žepa','Srebrenica'],[9,10,14],[7,9]],
 ['1994','Ein Teilfrieden im laufenden Krieg','Das Washingtoner Abkommen beendete im März den Konflikt zwischen bosniakischen und bosnisch-kroatischen Kräften. Damit änderte sich die Lage in Mostar. Zur selben Zeit dauerte die Belagerung Sarajevos an. Was bedeutet es für eine Familie, wenn nur eine Front verschwindet?',['Mostar','Sarajevo'],[7,8,10,13],[8,5]],
 ['Juli 1995','Genozid in Srebrenica','Am 11. Juli nahmen bosnisch-serbische Kräfte die UN-Schutzzone Srebrenica ein. In den folgenden Tagen ermordeten sie mehr als 8 000 bosniakische Männer und Jungen. Internationale Gerichte stuften das Verbrechen als Genozid ein. Szene 14 lässt den Ort offen. Sie ist keine Darstellung dieses konkreten Ereignisses.',['Srebrenica'],[14],[9]],
 ['Ende 1995','Der Frieden von Dayton','Das im November in den USA ausgehandelte und im Dezember in Paris unterzeichnete Abkommen beendete den Krieg. Bosnien und Herzegowina blieb ein Staat mit zwei Teilgebieten. Die Karte hebt nun das ganze Land hervor. Was ändert sich für die Figuren nach dem Frieden, was bleibt?',['Land'],[11,12,15,16,17],[10]]
 ]
]
const sceneMaps=[[0,0],[0,1],[0,0],[0,3],[1,1],[1,0],[1,1],[1,1],[1,2],[1,0],[1,5],[1,5],[1,3],[1,4],[1,5],[1,5],[1,5]]
const republics={
 SVN:['Slowenien',99,63,1],HRV:['Kroatien',192,114,1],BIH:['Bosnien und|Herzegowina',243,201,3],
 SRB:['Serbien',398,185,4],MNE:['Montenegro',329,305,4],MKD:['Mazedonien',459,395,2]
}
// Länge, Breite, horizontaler / vertikaler Versatz der Beschriftung
const towns={
 'Prijedor':[16.71,44.98,0,-10],'Bihać':[15.87,44.82,-8,3],'Mostar':[17.81,43.34,-9,4],
 'Sarajevo':[18.41,43.86,-9,3],'Tuzla':[18.68,44.54,0,-10],
 'Srebrenica':[19.30,44.11,9,-2],'Žepa':[19.13,43.95,10,4],'Goražde':[18.98,43.67,9,5]
}
function mapButton(i){
 const [type,step]=sceneMaps[i]
 return `<button class="mapLink" onclick="atlas(${type},${step})">Karte · ${type?'Bosnienkrieg':'Jugoslawien'} · ${periods[type][step][0]} ↗</button>`
}
function geography(type,step){
 const active=periods[type][step][3]
 const country=(id,fill)=>`<path d="${outlines[id]}" fill="${fill}" stroke="#555949" stroke-width=".85"/>`
 let drawing=''
 if(!type){
  for(const [id,[name,x,y,when]] of Object.entries(republics)){
   const fill=active.includes(id)?'#ffcc23':when<step?'#a7cabe':'#e0ded0'
   drawing+=`<g data-time="${when}"><title>${name.replace('|',' ')} · ${periods[0][when][0]}</title>${country(id,fill)}${id==='SRB'?(step===4?country('KOS','url(#lines)'):`<path d="${outlines.KOS}" stroke="${fill}" stroke-width="2" fill="${fill}"/>`):''}</g>`
  }
  for(const [id,[name,x,y,when]] of Object.entries(republics)){
   drawing+=name.split('|').map((part,j)=>`<text data-time="${when}" x="${x}" y="${y+j*17}">${part}</text>`).join('')
  }
  drawing+='<text x="127" y="298" class="sea">Adria</text>'
 }else{
  for(const id of ['HRV','MNE','SRB'])drawing+=country(id,'#e8e5d9')
  drawing+='<text class="neighbor" x="195" y="119">KROATIEN</text><text class="neighbor" x="365" y="163">SERBIEN</text><text class="neighbor" x="345" y="302">MONTENEGRO</text>'
  drawing+=country('BIH',step===5?'#ffdb61':'#c6d9cd')
  for(const [name,[lon,lat,dx,dy]] of Object.entries(towns)){
   const times=periods[1].flatMap((r,i)=>r[3].includes(name)?[i]:[])
   const go=times.find(i=>i>step)??times[0]
   const on=active.includes(name)
   drawing+=`<g data-time="${go}" transform="translate(${(lon-13)*52},${(47-lat)*72})"><title>${name} · ${periods[1][go][0]}</title><circle r="7" fill="transparent"/><circle r="${on?5:2.4}" fill="${on?'#ffcb14':'#fff'}" stroke="#222" stroke-width="1.2"/><text x="${dx}" y="${dy}" style="text-anchor:${dx<0?'end':dx?'start':'middle'}">${name}</text></g>`
  }
 }
 return `<svg class="land ${type?'war':''}" viewBox="${type?'102 103 293 231':'-3 0 559 461'}" role="img" aria-label="${type?(step===5?'Bosnien und Herzegowina':active.join(', ')):(active.map(id=>republics[id][0].replace('|',' ')).join(', ')||'Sechs Teilrepubliken')}"><defs><pattern id="lines" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><path d="M0 0L6 6" stroke="#43483d"/></pattern></defs>${drawing}</svg>`
}
function atlas(type,step){
 const row=periods[type===2?1:type][step]
 const [date,title,description,active,related,refs]=row
 const links=related.map(n=>`<a href="#${n}" ${n===index+1?'aria-current="page"':''}>${num(n-1)} · ${scenes[n-1][0]}</a>`).join('')
 const controls=(values,key,current)=>values.map((v,i)=>`<button data-${key}="${i}" aria-pressed="${current===i}">${v}</button>`).join('')
 const legend=type?(step===5?'Gelb zeigt das Staatsgebiet.':'Gelbe Punkte markieren die Orte dieser Station. Andere Orte lassen sich ebenfalls auswählen.'):'<i></i> Gemeinsamer Staat &nbsp; <i></i> Trennung in dieser Phase &nbsp; <i></i> Bereits ausgetreten'
 const html=`<div id="atlas"><small>Historische Karten</small>
 <div class="switches">${controls(['Zerfall Jugoslawiens','Bosnienkrieg · Ereignisse','Bosnienkrieg · Fronten'],'map',type)}</div>
 ${type===2?frontPanel([0,1,3,4,6,13][step]):`<div class="years">${controls(periods[type].map(r=>r[0]),'time',step)}</div>
 <div class="panes"><div><div class="geo">${geography(type,step)}</div>
 <div class="key">${legend}</div>
 <p class="hint">${type?'Wähle eine Stadt für die nächste zugehörige Station. Die Karte zeigt ausgewählte Ereignisse. Unter „Bosnienkrieg · Fronten“ kannst du die Kontrollgebiete mit dem Zeitregler vergleichen.':'Wähle eine Republik für den Zeitpunkt der Trennung. Die Farben zeigen politische Schritte, unabhängig von militärischer Kontrolle und internationaler Anerkennung.'}</p></div>
 <div class="story" aria-live="polite"><small>${date} · ${step+1} / ${periods[type].length}</small><h2>${title}</h2><p>${description}</p>
 <div class="source">${refs.map(k=>`<a href="${references[k][1]}" target="_blank" rel="noopener noreferrer">${references[k][0]} ↗</a>`).join(' · ')}</div>
 <h3>Zum Vergleich im Stück</h3><div class="related">${links}</div>
 <p class="hint">Die Schauplätze im Drama bleiben unbenannt. Die Verknüpfungen sind Lesevorschläge.</p></div></div>
 <div class="mapfoot"><button data-time="${step-1}" ${step===0?'disabled':''}>← Früher</button><a target="_blank" rel="noopener" href="https://www.naturalearthdata.com/downloads/50m-cultural-vectors/">Vereinfachte Umrisse · Natural Earth</a><button data-time="${step+1}" ${step===periods[type].length-1?'disabled':''}>Später →</button></div>`}</div>`
 if($('modal').open)$('body').innerHTML=html
 else show(html)
 $('modal').scrollTop=0
 if(type===2)activateFront()
 $('atlas').onclick=e=>{
  const target=e.target.closest('[data-map],[data-time]')
  if(!target)return
  const next=target.dataset.map===undefined?type:Number(target.dataset.map)
  const time=target.dataset.time===undefined?(next===2?(type===1?step:sceneMaps[index][0]===1?sceneMaps[index][1]:0):next===1&&type===2?records[Number($('warTime').value)][1]:sceneMaps[index][0]===next?sceneMaps[index][1]:0):Number(target.dataset.time)
  atlas(next,time)
  document.querySelector('#warTime,.years [aria-pressed=true]').focus({preventScroll:true})
 }
}
document.getElementById('maps').onclick=()=>atlas(...sceneMaps[index])
