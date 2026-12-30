// Handdigitalisierte Stützpunkte in den Koordinaten der Quellenblätter.
// Affine Einpassung an die Ortslagen der Übersicht, dann Zuschnitt auf BIH.
// Die gemeinsamen Kanten der Flächen sind die dargestellten Kontrolllinien.
const maySource='https://www.loc.gov/item/2009584251/'
const marchSource='https://commons.wikimedia.org/wiki/File:Bosnia_areas_of_control_Sep_94.jpg'
const novSource='https://www.loc.gov/item/95685686/'
const situations=[
 ['Jan. 1993','Januar 1993','Gemeinsame Gebiete und Enklaven',
 'Um Srebrenica, Žepa und Goražde waren die von Regierungstruppen gehaltenen Gebiete noch grösser als im Mai 1995. In Teilen Zentralbosniens verzeichnet die Quelle frühere gemeinsame Kontrolle bosnischer und kroatischer Kräfte.',
 'Rückblickende Rekonstruktion aus den Schraffuren der Karte von Ende Mai 1995. Die gemeinsame Kontrolle ist besonders stark vereinfacht.',maySource,[5,7,8,13]],
 ['1994','1994 · Monat unsicher','Getrennte Gebiete im Osten',
 'Im Osten liegen die drei Enklaven getrennt voneinander. Im Zentrum unterbrechen kleine HVO-Gebiete die von der Regierungsarmee kontrollierte Fläche. Die Quelle unterscheidet bei Sarajevo zusätzlich ein UN-Patrouillengebiet.',
 'Balkan Battlegrounds, CIA, 2002. Die Archivbeschreibung nennt März, der Dateiname September. Die Abbildung trägt kein eindeutiges Monatsdatum.',marchSource,[7,9,10,13]],
 ['Mai 1995','Ende Mai 1995','Vor dem Fall der Enklaven',
 'Suche die kleinen Flächen bei Srebrenica und Žepa. Beide waren Ende Mai noch in der Hand der Regierungstruppen. Vergleiche auch den Südwesten bei Livno mit 1994. Dort reicht die kroatisch kontrollierte Fläche weiter nach Nordwesten.',
 'Zeitgenössische CIA-Karte. Die Schraffuren für frühere Gebietswechsel sind ausgeblendet. Die UN-Patrouillenzone südwestlich von Sarajevo ist gesondert markiert.',maySource,[9,10,14]],
 ['Nov. 1995','24. November 1995','Die Front vor der Umsetzung von Dayton',
 'Im Westen ist die Isolation von Bihać aufgehoben. Im Osten sind die Enklaven Srebrenica und Žepa verschwunden, Goražde bleibt bestehen. Vergleiche die vereinbarte Dayton-Linie bei Bihać und Goražde mit der tatsächlichen militärischen Kontrolle.',
 'CIA, 24. November 1995. Die gestrichelte Linie zeigt die Vereinbarung in vereinfachter Form. Der Status von Brčko blieb einem Schiedsverfahren vorbehalten. Details der Aufteilung Sarajevos sind nur im Original erkennbar.',novSource,[11,12,14,16,17]]
]
const traceMay='matrix(.28575 .00366 -.00052 .28351 89.77 64.19)'
const trace94='matrix(.44263 -.00248 -.00566 .44086 89.49 72.97)'
const traceNov='matrix(.29348 .00223 -.00176 .29537 86.82 61.01)'
const traceColors={unknown:'url(#uncertain)',outside:'#eeeade',other:'#f9f6e6',allies:'#86b6ce',a:'#70b7a9',h:'#efc264',s:'#d99189',joint:'url(#joint)',un:'#8ca3cf',west:'#b9a3d2'}
function controlAreas(n,changes={}){
 if(typeof n==="string")return nationalLayer(n)
 const poly=(party,d)=>`<path fill="${traceColors[party]}" d="${d}" stroke="#493934" stroke-width=".65" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`
 let layers=''
 if(n===0||n===2){
  layers+=poly('h','M245 600L310 499 345 508 384 531 419 525 448 532 467 512 505 532 550 576 572 657 581 720 599 796 594 816 682 888 678 940 230 930Z M680 232L741 230 745 284 725 277 702 263Z')
  layers+=poly('a','M168 212L245 207 275 249 271 277 260 297 234 301 223 323 202 337 172 330Z M464 512L510 475 528 453 557 403 580 414 599 389 580 382 570 339 607 337 618 389 629 400 645 411 650 435 660 437 679 383 659 371 649 342 611 331 629 316 653 317 676 294 693 313 711 314 727 302 750 311 744 329 754 337 732 346 730 363 750 363 763 390 782 365 788 395 777 416 758 410 741 471 719 480 710 500 690 501 660 525 637 531 625 551 632 568 661 576 679 557 694 551 675 549 658 553 653 564 669 589 656 641 648 657 620 662 589 630 590 675 573 691 584 726 572 724 564 697 576 669 554 655 516 655 500 639 550 592 522 543 505 540 496 555Z M746 588L771 581 781 607 766 622 739 608Z')
  if(!changes.srebrenica)layers+=poly('a','M814 472L838 478 834 501 813 505 808 493Z')
  if(!changes.zepa)layers+=poly(changes.srebrenica?'unknown':'a','M805 519L822 515 833 538 810 544Z')
  layers+=poly('h','M590 416L596 390 620 389 631 397 616 418Z M531 481L541 463 560 472 587 502 589 516 565 493 546 492Z M587 552L605 523 629 544 619 564Z M657 493L668 484 681 495 670 504Z')
  if(n===0){
   layers+=poly('s','M284 510L331 497 370 512 386 532 340 547Z M429 535L459 520 471 501 510 537 493 556Z M214 304L220 294 234 289 248 294 225 318 220 312 216 310Z M185 311L191 311 200 326 199 335 184 334Z M535 440L555 404 581 413 586 401 619 403 616 416 561 424Z M642 483L665 472 692 496 676 510Z')
   layers+=poly('a','M767 448L791 429 819 448 840 454 859 476 909 507 884 531 828 517 815 543 792 552 789 530 800 505 789 478Z M636 581L671 593 712 611 665 651 640 654Z M734 597L749 588 775 580 808 586 818 602 777 620 753 621 737 613Z')
   layers+=poly('joint','M463 510L517 463 552 469 576 488 622 490 608 523 631 551 607 577 596 612 590 673 575 689 554 658 512 654 500 640 550 592 523 544 499 554Z')
  }else{
   if(!changes.velika)layers+=poly('west','M171 199L231 194 222 219 207 239 189 241Z')
   layers+=poly('un','M652 581L668 593 657 607 672 620 656 633 639 623 641 604Z')
  }
 }else if(n===1){
  layers+=poly('h','M208 390L274 336 314 350 363 325 388 381 389 465 398 495 391 514 445 562 409 620 200 594Z M438 128L476 138 483 177 455 161Z')
  layers+=poly('a','M103 123L149 115 182 155 173 182 139 204 119 190Z M306 327L330 300 341 284 358 280 353 262 380 258 387 238 373 214 399 210 403 235 440 237 421 217 405 209 411 195 426 194 439 180 456 193 471 188 489 200 483 211 474 213 482 231 503 227 517 225 506 254 490 260 482 287 487 298 471 297 466 312 440 309 442 326 416 334 408 356 437 369 431 411 416 415 390 390 386 429 374 439 383 457 372 452 370 436 379 423 370 414 339 412 328 401 346 391 360 373 346 359 345 340 334 337 328 347 315 349Z M431 347L440 344 448 350 438 358 431 356Z M525 296L542 295 547 309 536 317 525 310Z M527 323L536 327 537 337 525 342Z M484 368L502 365 511 382 488 393 479 382Z')
  layers+=poly('h','M379 258L388 240 413 245 403 258Z M386 345L393 327 401 330 410 352 400 356Z')
  layers+=poly('un','M415 362L435 370 429 382 438 393 416 400 411 386 421 376Z')
 }else{
  layers+=poly('h','M217 476L266 404 335 419 390 424 401 381 453 384 478 408 517 422 541 480 558 508 583 707 599 804 665 868 642 929 200 908Z M683 228L731 231 739 285 714 278 694 264Z')
  layers+=poly('a','M166 203L260 197 284 277 302 299 318 308 352 306 365 316 365 336 390 355 401 381 390 424 335 419 266 404 181 362Z M469 512L513 427 532 432 551 402 581 412 596 392 582 359 592 342 609 347 619 373 668 375 653 359 624 344 614 334 631 320 653 322 661 301 680 297 690 318 717 307 733 309 743 330 724 346 731 367 749 384 771 367 770 398 747 424 726 442 716 467 691 493 660 504 645 529 633 525 628 550 650 552 674 544 661 560 648 573 663 595 655 643 631 647 592 609 591 662 575 678 584 710 571 708 563 679 576 660 558 646 521 642 504 623 554 582 529 539 515 536 504 547 497 545 491 518Z M739 579L763 575 772 603 754 612 731 601Z')
  layers+=poly('h','M582 413L596 388 616 387 627 397 619 413Z M537 477L547 465 565 484 579 483 593 508 608 525 627 538 627 555 603 557 586 537 598 522 582 509 574 493 552 488Z M655 493L660 482 670 483 665 490Z')
  layers+='<path class="daytonLine" d="M637 256L653 268 679 251 M685 248L704 270 732 279 M285 270L292 299 317 307 353 307 385 323 401 381 392 393 338 386 327 400 350 423 398 459 439 500 466 504 475 482 458 428 465 406 489 407 520 431 537 432 569 414 588 407 591 383 577 353 590 340 611 344 616 374 663 372 650 356 616 337 627 323 651 322 663 292 680 288 692 310 715 298 739 308 741 335 727 345 725 366 750 384 775 367 765 399 742 423 730 442 740 476 705 501 682 536 686 559 654 560 674 588 709 595 736 573 765 575 787 600 744 624 677 603 658 643 629 647 600 642 593 655 594 702 591 718 601 747 590 754 596 801 644 852 685 871"/>'
 }
 return `<defs><clipPath id="biHoutline"><path d="${outlines.BIH}"/></clipPath>${changes.srebrenica&&!changes.zepa?'<pattern id="uncertain" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#fff"/><rect width="4" height="10" fill="#514c41"/></pattern>':''}<pattern id="joint" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="18" height="18" fill="#70b7a9"/><rect width="9" height="18" fill="#efc264"/></pattern></defs><g clip-path="url(#biHoutline)"><path d="${outlines.BIH}" fill="${traceColors.s}"/><g transform="${[traceMay,trace94,traceMay,traceNov][n]}">${layers}</g></g><path d="${outlines.BIH}" fill="none" stroke="#473f32" stroke-width="1"/>`
}
function frontPanel(initial){
 const width=records.length-1
 return `<div id="frontPanel">
 <div class="frontHead"><label for="warTime">Gebietskontrolle</label><output for="warTime" id="when"></output></div>
 <input id="warTime" type="range" min="0" max="${width}" step="1" value="${initial}">
 <div class="ticks">${records.map(([key,station,[label,date],region],n)=>`<button data-snap="${n}" title="${date}" aria-label="${date}">${label}${region?' ◇':''}</button>`).join('')}</div>
 <div class="scope" id="scope"></div>
 <div class="panes"><div>
 <div class="geo" id="field"></div>
 <div id="stand" hidden></div><div id="parties"></div>
 <div class="toggles"><label><input type="checkbox" checked id="townLabels"> Orte</label>
 <label><input type="checkbox" id="prior"> <span id="compareLabel">Vorherige Linien</span></label>
 <label id="peace"><input type="checkbox" checked id="dayton"> Dayton-Linie</label></div>
 </div><div class="story" id="report" aria-live="polite"></div></div>
 <details><summary>Wie genau sind die Linien?</summary><p>Der Regler springt zwischen datierten Kartenblättern mit unterschiedlich langen Zeitabständen. ◇ bezeichnet eine regionale Quelle. Der gestrichelte Rahmen zeigt, wo ihre Daten in die Landeskarte eingepasst sind. Ausserhalb des Rahmens bleibt der letzte belegte Verlauf erhalten. Bei Überschneidungen hat die neuere Karte Vorrang. Ein übernommener Verlauf belegt nur den Stand seiner Quelle. Neue Landeskarten ersetzen frühere Teilstände. Die gestrichelten Rahmen sind keine Fronten. Vergleiche beziehen sich auf den letzten Stand derselben Region oder auf die vorherige landesweite Quelle. Kleine Unterschiede können durch den Quellenwechsel entstehen. Die Linien folgen den Rändern militärischer Kontrollgebiete und zeigen keine einzelnen Truppenstellungen. Auch zwischen verbündeten Kräften gab es Gebietsgrenzen.</p>
 <p>Die Flächen sind aus historischen Karten von Hand übertragen und an Ortslagen der heutigen Übersicht angepasst. Kleine Enklaven, Korridore und geteilte Städte sind nur näherungsweise erfasst. Die Quellen fassen mehrere Verbände zusammen, darunter kroatische Kräfte im Herbst 1995. Die Mai-Karte kennzeichnet bei Velika Kladuša ein Gebiet unter gemeinsamer Kontrolle von Krajina-Serben und lokalen Abspaltern. Andere Blätter differenzieren dort weniger stark. Die Farben geben weder die Bevölkerungszusammensetzung noch völkerrechtliche Grenzen an.</p>
 <a href="https://www.naturalearthdata.com/downloads/50m-cultural-vectors/" target="_blank" rel="noopener">Landesumriss · Natural Earth ↗</a></details></div>`
}
function activateFront(){
 const range=$('warTime')
 const draw=()=>{
  const pos=Number(range.value)
  const [n,station,[,date,title,body,source,link,related],region]=records[pos]
  const earlier=records.slice(0,pos).reverse().find(r=>r[3]===region)
  const simple=['jun92','nov92','nov93'].includes(n)
  const regional=Boolean(region)
  $('when').textContent=date
  $('scope').textContent=region?'◇ '+region+' · Letzter belegter Stand je Gebiet':'Landeskarte · ◇ kennzeichnet regionale Ergänzungen'
  range.setAttribute('aria-valuetext',date)
  document.querySelectorAll('[data-snap]').forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset.snap)===pos))
  $('prior').disabled=!earlier
  $('compareLabel').textContent=earlier?'Vergleich mit '+earlier[2][1]:'Erster Stand dieses Ausschnitts'
  $('prior').parentElement.hidden=!earlier
  $('peace').hidden=n!==3
  const more=region==='Westbosnien'?{'Ključ':[16.77,44.54,-6,0],'Drvar':[16.38,44.37,-5,4],'Jajce':[17.27,44.34,6,4]}:region==='Südwesten'?{'Bosansko Grahovo':[16.36,44.18,-7,-2],'Glamoč':[16.85,44.045,7,1]}:{}
  const names={...towns,...more,...(n==='nov93'?{'Vitez':[17.79,44.15,-6,2],'Maglaj':[18.1,44.55,-4,13]}:{}),...(simple&&n!=='nov93'?{'Jajce':[17.27,44.34,-7,2]}:{}),'Sarajevo':[18.41,43.86,8,4],'Livno':[17.01,43.83,-8,4],'Banja Luka':[17.19,44.77,0,12],'Brčko':[18.81,44.87,8,-3]}
  if(region==='Ostbosnien'){
   names.Srebrenica=[19.30,44.11,11,-3]
   names.Žepa=[19.13,43.95,18,9]
  }
  const markers=Object.entries(names).map(([name,[x,y,dx,dy]])=>`<g transform="translate(${(x-13)*52} ${(47-y)*72})"><circle r="${regional?1.35:2}" stroke="white" stroke-width=".7"/><text x="${dx}" y="${dy}" style="text-anchor:${dx<0?'end':dx?'start':'middle'}">${name==='Bosansko Grahovo'?'Bosansko<tspan x="-7" dy="10">Grahovo</tspan>':name}</text></g>`).join('')
  const compare=earlier&&$('prior').checked
  const prior=compare&&!regional?`<g class="old">${controlAreas(earlier[0]).replaceAll('biHoutline','oldOutline').replaceAll('joint','oldJoint')}</g>`:''
  const composite=regional?accumulatedMap(pos,compare):null
  const layer=composite?.map??controlAreas(n)
  const inset=region==='Ostbosnien'?eastInset(n,compare,$('townLabels').checked):''
  $('field').innerHTML=`<svg viewBox="102 103 293 231" class="land war" role="img" aria-label="Kontrollgebiete, ${date}. ${title}">${layer}${prior}${inset}${$('townLabels').checked?markers:''}</svg>`
  if(n===3)$('field').querySelector('.daytonLine').style.display=$('dayton').checked?'':'none'
  $('stand').hidden=!regional
  $('stand').innerHTML=regional?`<strong>Quellenstände 1995</strong> · ${composite.sources.join(' · ')}${composite.note?'<p>'+composite.note+'</p>':''}`:''
  const items=[['s',simple?'Serbisch kontrolliert':'Bosnisch-serbische Kräfte (VRS)']]
  if(simple)items.push(['other','Übrige Gebiete · keine durchgehende Zuordnung'])
  else{
   items.push(['a','Armee der Republik Bosnien und Herzegowina (ARBiH)'],['h','Kroatische Kräfte (HVO u. a.)'])
   if(n==='south1')items.push(['unknown','Žepa · Lage am Morgen unsicher'])
   if(region==='Westbosnien')items.push(['allies','Regierungsarmee und kroatische Verbündete'])
   if(n===0)items.push(['joint','Frühere gemeinsame Kontrolle von ARBiH und HVO'])
   if(n===1||n===2||n==='oct'||regional)items.push(['un','UN-Patrouillengebiet'])
   if(n===2||(regional&&n!=='west2'&&n!=='west1'))items.push(['west','Krajina-Serben und lokale Abspalter um Velika Kladuša'])
  }
  $('parties').innerHTML=items.map(([key,t])=>`<div><b style="background:${key==='unknown'?'repeating-linear-gradient(45deg,white 0 3px,#514c41 3px 5px)':key==='joint'?'repeating-linear-gradient(45deg,#70b7a9 0 4px,#efc264 4px 8px)':traceColors[key]}"></b>${t}</div>`).join('')+
  '<div><b class="edge"></b>Kontrolllinie, teils Front</div>'+(regional?'<div><b class="frameKey"></b>Bereich der regionalen Quelle</div>':'')+(n==='nov93'?'<div><b class="peaceLine"></b>Front zwischen HVO und Regierungsarmee (Auswahl)</div>':'')+(compare?'<div><b class="past"></b>Vergleich · '+earlier[2][1]+'</div>':'')+(n===3&&$('dayton').checked?'<div><b class="peaceLine"></b>Vereinbarte Dayton-Linie</div>':'')
  const zoomOpen=$('zoom')?.open
  $('report').innerHTML=`<small>${region|| (n===0?'Rekonstruktion':'Landesansicht')} · ${pos+1} / ${records.length}</small><h2>${title}</h2><p>${body}</p>
  ${regional?`<p class="hint">Der Rahmen zeigt die aktuelle regionale Quelle. Die übrigen Flächen stammen aus den jeweils letzten Belegen. Zwischenstände werden nicht interpoliert.</p><details id="zoom"><summary>${region} vergrössern</summary>${regionalMap(n,compare,$('townLabels').checked,true)}</details>`:''}
  <p class="hint">${source}</p><a class="source" href="${link}" target="_blank" rel="noopener">Kartenquelle ansehen ↗</a>
  <h3>Zum Vergleich im Stück</h3><div class="related">${related.map(k=>`<a href="#${k}">${num(k-1)} · ${scenes[k-1][0]}</a>`).join('')}</div>
  <p class="hint">Die Orte im Stück bleiben offen. Zwischen den Kartenständen liegen unterschiedlich lange Zeiträume. Die Linien sind vereinfacht.</p>`
  if(regional&&zoomOpen)$('zoom').open=true
 }
 $('frontPanel').oninput=draw
 $('frontPanel').onclick=e=>{if(e.target.hasAttribute('data-snap')){range.value=e.target.dataset.snap;draw()}}
 draw()
}
