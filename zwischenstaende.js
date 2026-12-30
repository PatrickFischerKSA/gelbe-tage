// Quellenkoordinaten und Metadaten. Die nationalen Blätter werden in die
// Übersicht eingepasst. Jedes Regionalpaar verwendet dieselbe Einpassung für beide Stände.
const durham='https://dur.ac.uk/media/durham-university/research-/research-centres/ibru-centre-for-borders-research/maps-and-databases/publications-database/boundary--territory-briefings/btb_1-3.pdf#page='
const commons='https://commons.wikimedia.org/wiki/File:'
const eastSheet=commons+'Map_61_-_Bosnia_-_Srebrenica_%26_Zepa,_July_1995.jpg'
const southSheet=commons+'Map_57_-_Bosnia_-_Croatia_-_Livno_Valley_25-30_July_1995.jpg'
const westSheet=commons+'Map_51_-_Western_Bosnia_-_September-October_1995.jpg'
const octSheet='https://www.loc.gov/item/2009584259/'
const klemen='Mladen Klemenčić, IBRU, Durham 1994, Abb. '
const book='CIA, Balkan Battlegrounds, Karte '
const records=[
 ['jun92',0,['Juni 1992','Juni 1992','Zwei getrennte Fronten im Norden',
 'Folge dem hellen Streifen zwischen dem Raum Tuzla und der kroatischen Grenze. Er trennt auf diesem Blatt die serbisch kontrollierten Gebiete im Westen und Osten. Vergleiche die Lage bei Brčko und Jajce mit November.',
 klemen+'19, S. 45, nach Globus vom 3. Juli 1992. Die helle Fläche fasst alle übrigen Gebiete zusammen.',durham+51,[4,5,6,7,9]]],
 ['nov92',0,['Nov. 1992','November 1992','Ein Korridor im Norden',
 'Bei Brčko verbindet ein schmaler Korridor die serbisch kontrollierten Gebiete. Auch Jajce liegt nun auf der anderen Seite der Front. Die Stadt fiel am 29. Oktober. Blende die Junilinien ein und verfolge den Wechsel.',
 klemen+'20, S. 47, nach Globus vom 6. November 1992. Auch hier fehlt eine Aufteilung der übrigen Flächen.',durham+53,[5,7,8,10]]],
 [0,1,situations[0]],
 ['nov93',2,['Nov. 1993','November 1993','Fronten innerhalb der Front',
 'Neben der äusseren Front zeigt die Quelle eine weitere Trennlinie in Zentralbosnien und der Herzegowina. Dort standen sich die bosnische Regierungsarmee und der HVO gegenüber. Beachte die kleinen eingeschlossenen Gebiete bei Vitez und Maglaj.',
 klemen+'28, S. 64, nach Globus und UNPROFOR. Die gestrichelten Abschnitte und Enklaven sind eine Auswahl. Der schematische Verlauf im Osten erlaubt keine genaue Zuordnung einzelner Orte.',durham+70,[5,7,8,13]]],
 [1,3,situations[1]],[2,4,situations[2]],
 ['east1',4,['Juli 1995','Anfang Juli 1995','Die Enklave Srebrenica',
 'Die Stadt liegt nahe dem Ostrand der eingeschlossenen Fläche. Suche Potočari im Norden und Bučje im Süden. Vergleiche nun den Verlauf südlich der Stadt mit dem 8. Juli.',
 book+'61. Ausgangslinie der bosnischen Regierungsarmee. Die UN-Schutzzone ist kein eigenes militärisches Kontrollgebiet.',eastSheet,[9,10,14]],'Ostbosnien'],
 ['east2',4,['8. Juli','8. Juli 1995','Der Südrand rückt zur Stadt',
 'Die bosnisch-serbischen Truppen sind im Süden in die Enklave vorgedrungen. Die Stadt selbst liegt am 8. Juli noch innerhalb der eingezeichneten Linie. Am 11. Juli nahmen sie Srebrenica ein. In den folgenden Tagen ermordeten sie mehr als 8 000 bosniakische Männer und Jungen.',
 book+'61. Dargestellt ist der eingezeichnete Vorstoss vom 8. Juli. Den Genozid erläutert die Ereigniskarte für Juli 1995.',eastSheet,[10,14]],'Ostbosnien'],
 ['south1',4,['25. Juli','25. Juli 1995 · morgens','Vor dem Vorstoss im Südwesten',
 'Bosansko Grahovo und Glamoč liegen ausserhalb des von kroatischen Kräften kontrollierten Vorsprungs. Verfolge die Linie vom westlichen Kartenrand bis nach Glamoč. Wechsle dann fünf Tage weiter.',
 book+'57. Ausschnitt nördlich von Livno. Die Quelle fasst die kroatische Armee und den Kroatischen Verteidigungsrat zusammen.',southSheet,[7,10,13]],'Südwesten'],
 ['south2',4,['30. Juli','30. Juli 1995 · morgens','Zwei Städte wechseln die Seite',
 'Die Front verläuft nun nördlich von Bosansko Grahovo und Glamoč. Beide Orte liegen auf der Seite der kroatischen Armee und des HVO. Die frühere Linie zeigt, wie weit sich die Front innerhalb weniger Tage verschoben hat.',
 book+'57. Die Karte vergleicht die Morgenstände vom 25. und 30. Juli. Der Ausschnitt endet vor der kroatischen Küste.',southSheet,[8,10,13]],'Südwesten'],
 ['west1',4,['7. Sept.','7. September 1995','Westbosnien vor der Herbstoffensive',
 'Die Front bei Bosanska Krupa und die südliche Front bei Drvar liegen weit auseinander. Dazwischen halten bosnisch-serbische Kräfte unter anderem Sanski Most und Ključ. Vergleiche beide Orte mit dem nächsten Stand.',
 book+'51. Die Farben unterscheiden die beiden Frontseiten. Nur der westliche Ausschnitt des Blatts ist dargestellt.',westSheet,[7,8,10]],'Westbosnien'],
 ['west2',5,['20. Okt.','20. Oktober 1995 · Westbosnien','Die Front vor Prijedor',
 'Die Linie liegt jetzt zwischen Sanski Most und Prijedor. Auch Ključ, Drvar und Jajce befinden sich auf der Seite der verbündeten Kräfte. Wechsle zur Landesansicht desselben Tages, um ihre Kontrollgebiete zu unterscheiden.',
 book+'51. Die gemeinsame Farbe bezeichnet die Seite der ARBiH, der kroatischen Armee und des HVO. Ihre internen Grenzen sind ausgeblendet.',westSheet,[10,11,12]],'Westbosnien'],
 ['oct',5,['20. Okt.','20. Oktober 1995 · landesweit','Vom Westen bis zur Drina',
 'Im Westen schliessen die Gebiete der Regierungsarmee und der kroatischen Kräfte aneinander an. Im Osten ist Goražde weiterhin eingeschlossen. Suche auf der Mai-Karte die beiden anderen östlichen Enklaven und vergleiche ihre Lage.',
 'CIA, Areas of Control, 20. Oktober 1995. Die Schwerpunkte der Karte unterscheiden sich von denen der regionalen Militärkarten. Der Raum südöstlich von Sarajevo ist teilweise als umkämpft markiert.',octSheet,[9,10,11,14,17]]],
 [3,5,situations[3]]
]
const nationalTraces={
 jun92:['.43441 -.00806 .00445 .42767 90.865 23.241',
 'M80 208H220L197 265 190 299 169 322 160 345 77 355Z M359 250L363 298 396 291 437 287 475 313 555 305 566 238Z M128 516L207 459 251 463 271 456 283 478 310 461 313 425 305 403 287 402 290 379 306 379 317 401 342 398 361 382 377 376 380 362 373 351 384 338 401 336 417 351 432 365 442 363 427 342 402 324 413 311 439 295 464 317 469 350 492 360 497 395 477 405 464 427 426 447 409 480 425 496 416 513 397 520 386 541 368 548 366 572 388 597 389 626 381 636 399 675 151 700Z M408 482L423 462 443 461 437 484 424 491Z M477 414L501 402 532 430 559 433 557 448 531 443 513 423 492 414Z M514 459L526 467 523 481 510 482Z M472 506L489 496 506 498 506 515 495 522 479 511Z M464 514L480 521 474 531 462 525Z'],
 nov92:['.45254 -.00499 -.00544 .44364 87.61 21.30',
 'M80 214H224L197 276 170 306 150 321 85 351Z M357 240L365 289 393 284 438 283 464 295 444 253Z M212 466L246 441 267 457 301 458 308 434 327 414 329 393 362 384 376 374 383 356 379 348 388 327 404 330 400 362 421 367 432 355 414 326 412 310 434 293 457 310 465 345 489 358 500 378 470 399 455 414 424 424 406 461 425 481 407 518 388 540 383 562 394 611 409 645 408 664 207 686Z M407 458L423 444 444 449 439 467 424 474Z M482 403L499 388 522 406 547 418 556 432 535 431 503 406Z M512 448L523 450 528 462 513 465Z M481 486L497 481 504 491 496 504 485 498Z'],
 nov93:['.44867 -.00214 -.00143 .44021 91.47 22.8',
 'M77 203H211L185 272 169 281 161 298 142 291 121 326 80 330Z M424 237L439 270 468 298 464 247Z M185 488L243 450 295 469 305 474 314 460 308 438 324 419 331 405 350 394 353 383 367 376 365 366 386 365 398 357 407 382 417 386 424 378 416 346 391 322 412 313 424 294 453 301 461 317 451 331 456 344 478 340 479 366 465 361 458 384 461 405 446 430 436 420 427 428 425 446 401 464 394 485 416 502 411 523 386 520 373 510 369 552 366 568 377 623 427 679 219 702Z M359 334L365 324 377 321 391 350 379 358 362 348Z M405 478L418 461 431 464 435 476 423 471Z M517 409L534 405 541 422 536 430 523 425Z M496 443L507 429 518 434 520 453 512 456Z M461 493L485 477 502 484 500 500 487 510Z'],
 oct:['.276 0 0 .274 90 65',
 'M181 185L254 195 272 257 301 282 309 302 341 307 370 335 383 345 400 390 396 442 245 424 170 366Z M473 538L525 444 540 454 570 418 605 431 624 406 607 376 591 351 626 346 639 401 691 393 669 369 638 351 674 339 699 312 709 291 727 317 762 310 776 320 770 351 752 370 786 397 799 390 783 415 780 449 753 488 731 513 675 544 651 558 648 591 687 601 710 577 694 570 679 584 694 630 681 680 653 685 614 640 615 692 594 709 607 751 594 749 584 716 596 698 561 680 521 674 570 617 541 562 513 574 503 546Z M767 621L783 605 806 610 807 637 785 644 764 634Z',
 'M187 468L254 424 396 442 401 391 458 400 469 423 491 421 526 443 495 495 473 538 503 546 513 574 541 562 570 617 521 674 561 680 596 698 584 716 594 749 607 751 619 842 708 947 178 938Z M707 225L762 249 771 296 738 282Z M605 430L621 405 649 405 651 420 633 431Z M554 503L560 487 586 503 597 502 617 539 652 562 648 590 622 582 632 559 607 546 585 517Z M681 519L688 503 695 503Z']
}
function nationalLayer(key){
 const [matrix,main,croat]=nationalTraces[key]
 const shape=(d,c)=>`<path d="${d}" fill="${c}" stroke="#493934" stroke-linejoin="round" stroke-width=".7" vector-effect="non-scaling-stroke"/>`
 const extra=key==='nov93'?'<path d="M315 461L325 451 338 489 316 504 340 520 363 551 356 572 367 575 M335 413L350 407 369 423 368 431 336 420Z M373 461L381 439 402 456 397 469 381 469Z M365 365L384 364 391 380 374 378Z M409 413L421 406 434 418 424 428Z" stroke="#492e75" stroke-width="3" stroke-dasharray="6 4" fill="none"/>':''
 const un=key==='oct'?shape('M674 599L691 618 681 629 688 648 661 655 662 628Z',traceColors.un):''
 return `<defs><clipPath id="biHoutline"><path d="${outlines.BIH}"/></clipPath></defs><g clip-path="url(#biHoutline)"><path d="${outlines.BIH}" fill="${traceColors.s}"/><g transform="matrix(${matrix})">${shape(main,croat?traceColors.a:'#f9f6e6')}${croat?shape(croat,traceColors.h):''}${un}${extra}</g></g><path d="${outlines.BIH}" fill="none" stroke="#473f32"/>`
}
const sectors={
 east:{
  box:[251,360,513,405],matrix:[.035,0,0,.0344,306.6,187.2],color:'a',
  towns:[['Bratunac',657,453],['Potočari',576,518],['Srebrenica',611,622],['Bučje',514,689],['Nova Kasaba',326,393]],
  start:'M498 684L477 676 467 663 457 662 448 649 411 647 399 600 383 574 390 559 444 524 437 487 449 469 480 458 531 454 563 435 598 441 629 470 671 503 679 574 664 642 667 675',
  ends:['L663 704 646 723 608 727 566 719 518 697Z','L625 669 595 680 556 675 522 672Z']
 },
 south:{
  box:[300,-24,1350,1035],matrix:[.03325,0,0,.033,158.5,195.9],color:'h',
  towns:[['Bosansko Grahovo',490,221],['Glamoč',1251,509],['Popovići',1010,271],['Gubin',1076,821]],
  start:'M646 520L625 446 632 419 681 367 707 370 738 404 773 363 813 288 825 254 849 224 854 196 879 200 910 223 970 247 962 296 974 344 992 404 981 433 1018 512 1039 563 1096 595 1169 599 1219 646 1306 802 1346 810 1556 750 1611 728 1620 711 1750 665',
  ends:['L1750 1180 711 1180 692 1061 783 961 896 887 821 834 742 828 675 774 648 700 650 660 698 620 669 591Z',
   'L1750 1180 711 1180 692 1061 783 961 896 887 821 834 742 828 675 774 648 700 650 660 698 620 669 591 646 520 535 518 422 392 370 382 345 315 332 219 351 132 434 34 475 28 676 96 718 98 812 127 902 144 967 123 1126 100 1237 116 1272 154 1439 351 1604 420 1675 511 1691 556 1750 599Z']
 },
 west:{
  box:[178,250,1250,960],matrix:[.0843,-.001,.00035,.08222,130.35,116.96],color:'allies',
  towns:[['Prijedor',743,356],['Banja Luka',1035,542],['Sanski Most',710,559],['Ključ',774,747],['Jajce',1087,916],['Drvar',534,888],['Bosanska Krupa',394,437]],
  start:'M0 0H509V334',
  ends:['L467 349 417 355 418 377 390 402 399 436 327 474 286 489 281 529 229 568 0 568Z M0 866L397 866 473 896 503 939 582 989 625 1001 668 1028 761 1011 823 1014 881 1089 963 1134 1016 1201 1096 1186 1126 1101 1170 1110 1190 1115 1241 1063 1242 1026 1272 984 1237 962 1293 947 1306 897 1500 812 1500 1400 0 1400Z',
 'L586 361 613 455 676 465 778 530 765 592 826 626 847 699 872 738 915 729 986 736 1023 727 1070 813 1121 814 1166 830 1223 890 1267 908 1341 880 1500 812 1500 1400 0 1400Z']
 }
}
// Bezugspunkte: Gradnetz und Srebrenica, Bosansko Grahovo und Glamoč,
// im Westen u. a. Prijedor, Banja Luka, Ključ und Jajce.
function regionalMap(key,previous,labels,detail=false,inset=false,active=true){
 const area=sectors[key.slice(0,-1)]
 const [x,y,w,h]=area.box
 const second=key.endsWith('2')
 const size=w/31
 const path=which=>area.start+area.ends[which]
 // Am 30. Juli ersetzt die neue, äussere Linie den Verlauf vom 25. Juli.
 const current=key==='south2'?'M1750 599'+area.ends[1]:path(+second)
 const markers=area.towns.map(([name,cx,cy])=>{
  const right=name==='Sanski Most'||(cx>x+w*.61&&name!=='Banja Luka')
  return `<g transform="translate(${cx} ${cy})"><circle r="${size*.18}" stroke="white" stroke-width="${size/18}"/><text y="${size*.29}" x="${size*(right?-.32:.32)}" style="font-size:${size}px;text-anchor:${right?'end':'start'};stroke-width:${size*.16}">${name}</text></g>`
 }).join('')
 const outside=area===sectors.east?'<path fill="#eeeade" d="M700 360L693 413 711 443 702 456 748 481 764 512 764 360Z"/>':area===sectors.west?'<path fill="#eeeade" d="M178 250H565L512 334 446 333 417 318 385 327 344 307 307 291 264 292 212 322 180 322Z M178 560L232 566 260 649 307 705 343 808 397 866 404 923 488 994 503 1118 593 1210H178Z"/>':''
 const id=inset?'eastInset':detail?'detailSheet':'sheet-'+key
 const bounds=`x="${x}" y="${y}" width="${w}" height="${h}"`
 const width=detail?size*.12:1/area.matrix[0]
 const front=`<defs><clipPath id="${id}"><rect ${bounds}/></clipPath></defs>
 <g clip-path="url(#${id})">
 <rect ${bounds} fill="${traceColors.s}"/>
 <path d="${current}" fill="${traceColors[area.color]}" stroke="#352b29" stroke-width="${width}"/>
 ${previous&&second?`<path d="${path(0)}" fill="none" stroke="#17376b" stroke-dasharray="${width*1.7} ${width*1.2}" stroke-width="${width*1.2}"/>`:''}
 ${detail?outside:''}${detail&&labels?markers:''}</g>`
 if(inset)return front
 if(detail)return `<svg class="land war" viewBox="${area.box.join(' ')}" role="img" aria-label="Vergrösserter Frontabschnitt bei ${area.towns[1][0]}">${front}</svg>`
 const transform='matrix('+area.matrix.join(' ')+')'
 return `<g clip-path="url(#biHoutline)"><g class="sector" data-sector="${key}" transform="${transform}">${front}</g></g>
 ${active?`<rect class="coverage" ${bounds} transform="${transform}" fill="none" stroke="#423527" stroke-dasharray="3 2" stroke-width="1.2" vector-effect="non-scaling-stroke"/>`:''}`
}

// Ein kompletter Kartenstand ersetzt alle älteren Teilstände. Überlappende
// Blätter werden chronologisch gezeichnet, unabhängig von der Reglerrichtung.
function accumulatedMap(pos,compare){
 const current=records[pos][0]
 const october=current==='west2'
 const base=october?'oct':2
 const start=october?pos:records.findIndex(row=>row[0]===base)+1
 const latest=new Map()
 for(const row of records.slice(start,pos+1)){
  latest.delete(row[3])
  latest.set(row[3],row)
 }
 const changes={
  srebrenica:latest.has('Südwesten'),
  zepa:latest.get('Südwesten')?.[0]==='south2',
  velika:latest.has('Westbosnien')
 }
 // Der Fall der Enklave beendet die Front vom 8. Juli.
 if(changes.srebrenica)latest.delete('Ostbosnien')
 const layers=[...latest.values()]
 const map=controlAreas(base,changes)+layers.map(([key])=>
  regionalMap(key,key===current&&compare,false,false,false,key===current)
 ).join('')+`<path d="${outlines.BIH}" fill="none" stroke="#473f32" stroke-width=".85"/>`
 const sources=[`<a href="${october?octSheet:maySource}" target="_blank" rel="noopener">Landeskarte · ${october?'20. Oktober':'Ende Mai'}</a>`]
 for(const [key,,[,date,,,,link],region] of layers){
  sources.push(`<a href="${link}" target="_blank" rel="noopener">${region} · ${date.split(' 1995')[0]}</a>`)
 }
 if(changes.srebrenica)sources.push(`<a href="https://digitallibrary.un.org/record/191398/files/S_1995_987-EN.pdf#page=4" target="_blank" rel="noopener">Srebrenica · 11. Juli${changes.zepa?' und Žepa · 25. Juli':''}</a>`)
 if(changes.velika)sources.push('<a href="https://www.refworld.org/reference/countryrep/hrw/1996/en/39823" target="_blank" rel="noopener">Velika Kladuša · August</a>')
 const note=current==='south1'?'Žepa fiel am 25. Juli. Für den Morgen ist die genaue Lage offen. Die Schraffur markiert diese Unsicherheit.':changes.srebrenica?'Die früheren Enklaven Srebrenica und Žepa sind nach ihrer Einnahme nicht mehr als getrennte Gebiete eingezeichnet.':''
 return {map,sources,note}
}

// Feste Vergrösserung im freien Südwesten des Kartenrahmens.
function eastInset(key,compare,labels){
 return `<g transform="translate(109 246)">
  <text x="0" y="-5" style="text-anchor:start;font-size:8px">Detail · Srebrenica</text>
  <svg width="96" height="76" viewBox="251 360 513 405">
   ${regionalMap(key,compare,false,true,true)}
   ${labels?'<circle cx="611" cy="622" r="10" stroke="#fff" stroke-width="4"/><text x="585" y="631" style="text-anchor:end;font-size:38px;stroke-width:8px">Srebrenica</text>':''}
  </svg>
  <rect width="96" height="76" fill="none" stroke="#423527" stroke-width=".6"/>
 </g>`
}
