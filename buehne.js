function stage(i){
const ink='#21211e',paper='#f6f3e9',yellow='#ffcb18'
const p=(d,c=ink)=>'<path fill="'+c+'" d="'+d+'"/>'
const line=(d,w=2,c=ink)=>'<path stroke="'+c+'" stroke-width="'+w+'" fill="none" d="'+d+'"/>'
const at=(x,y,s,a,r=1)=>'<g transform="translate('+x+' '+y+') scale('+s*r+' '+s+')">'+a+'</g>'
const human=(x,s=1,r=1,f=false,y=293)=>at(x,y,s,
p('M-12 -160 Q-25 -187 2 -189 Q17 -188 15 -174 L20 -165 16 -164 13 -155 5 -155 5 -147 17 -139 10 -94 13 -67 8 -9 22 -2 22 0 1 0 -4 -68 -16 -8 -6 -2 -7 0 -29 0 -22 -51 -19 -98 -24 -135 -9 -146Z')+
(f?p('M-8 -190 Q-29 -189 -22 -160 L-32 -140 -11 -145 3 -175 16 -177 Q12 -195 -8 -190 M-17 -112 L10 -111 28 -44 -39 -38Z'):'')+
line('M-15 -132 L-11 -93 -4 -76 M11 -138 L7 -116',1.3,paper)+p('M-18 -96 L-8 -98 3 -69 -5 -65Z'),r)
const door=(x)=>at(x,293,1,p('M-8 0V-241L105 -235V0H98V-228H0V0Z M0 -228L62 -207V-13L0 0Z')+line('M52 -107h-12',3,paper))
const ledge=p('M0 224L94 202 205 219 300 200 430 215 600 191V307H0Z')
const pair=human(186,.94,1,true)+human(396,1.08,-1)
const chair=at(0,293,1,p('M-49 -138L-41 -138 -25 -57H43V-49H32L40 -5H35L24 -49H-20L-31 -3H-38L-26 -51Z M-23 -142Q-34 -171 -9 -170Q10 -169 4 -141L-4 -139 10 -84 47 -73 58 -16 73 -9H44L28 -55H-23L-34 -121Z')+line('M-65 -14Q0 13 69 -14',5))
const art=[
at(310,293,1,p('M-66 0L-52 -261 57 -251 60 0Z')+p('M-60 -5L-47 -255 51 -245 55 -5Z',paper)+line('M-52 -115L48 -204 M-54 -103L31 -178 M12 -94L52 -128',1))+human(294,.91,1,true,287)+human(378,1.15,-1,true)+human(105,.94),
pair+'<circle cx="339" cy="269" r="24"/>'+line('M320 273l17 -13 11 21M337 260l-3 -12',2,paper),
p('M40 29L51 30 88 298H73Z M535 23H548L513 298H498Z M66 101Q276 310 529 96Q285 416 66 101Z M193 191Q169 149 206 154L231 179Q243 138 270 175L390 187 440 160Q360 260 193 191Z'),
pair+human(492,.93,-1,true)+line('M211 161L262 133 M212 162L251 177',8),
human(252,.88,-1)+human(369,1)+p('M0 23L208 65 314 42 200 73 265 114 170 71 0 48Z')+Array.from({length:44},(_,k)=>at(45+k*7,58+Math.sin(k*47)*26+(k%6)**2*4,1,p('M0 0Q-8 -13 6 -8Q10 -1 0 0',k%3?paper:ink))).join(''),
pair+'<circle cx="285" cy="247" r="34" fill="none" stroke="#21211e" stroke-width="6"/>',
human(203,.87,1,false,338)+human(394,.91,-1,false,330)+ledge+line('M61 236L202 249 377 224 M246 244L555 219',1,paper),
door(236)+human(175,.9,1,true)+human(399,1,-1),
p('M0 0H292L260 310H0Z M312 0H600V310H470Z')+human(307,.74,1,true),
pair+p('M381 294V260H430V226H480V192H530V158H600V300Z'),
human(335,.88,-1,false,332)+p('M112 284V194Q113 173 144 185V160H446V183Q474 171 478 192V282H458V297H446V282H142V297H130V284Z')+line('M146 193V232H444V191M147 244H444',2,paper),
door(160)+human(298,.9,-1,true)+p('M423 127q-25 -30 1 -36q26 0 14 32l18 24 -12 69 -10 70 6 7h-27l9 -77 -18 -9 2 -63Z')+line('M401 142L384 293',5),
door(424)+human(112,1)+human(266,.89,-1,true),
pair+line('M0 176L160 165 355 180 600 157',4)+p('M0 259L132 252 212 271 600 224V310H0Z'),
door(339)+human(322,1.16,-1)+human(229,.84),
human(145,1)+line('M385 0V65L332 86H437L385 65')+p('M345 82H361Q383 124 408 82H425L453 125 428 139 414 114 408 160 448 263 320 258 361 160 354 117 340 138 314 121Z'),
at(109,0,1,chair)+at(490,0,1,chair,-1)+line('M281 155Q364 210 251 300 M295 155Q392 197 308 300',2)
]
return `<svg role="img" aria-label="Bühnenentwurf zu ${scenes[i][0]}" viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg"><defs><filter id="rough"><feTurbulence baseFrequency=".085" numOctaves="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3"/></filter><filter id="noise"><feTurbulence baseFrequency=".48" numOctaves="3" stitchTiles="stitch"/></filter></defs><rect width="600" height="340" fill="${paper}"/><g filter="url(#rough)" fill="${ink}"><circle cx="${[365,220,300,365,214,298,380,345,300,430,280,342,225,330,318,375,300][i]}" cy="${i>=6&&i<=9?210:164}" r="141" fill="${yellow}"/>${line('M14 297L575 291 M25 301L548 296 M108 305L419 300',1)}${art[i]}${p('M36 294L527 291 581 298 147 301Z')}</g><rect width="600" height="340" filter="url(#noise)" opacity=".22" style="mix-blend-mode:multiply"/></svg>`
}
