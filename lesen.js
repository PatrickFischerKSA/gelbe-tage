let pages=null
function displayPages(target,start,end){
 target.replaceChildren()
 for(let n=start;n<=end;n++){
  const label=document.createElement('small')
  label.textContent='Seite '+n
  target.append(label)
  let block
  for(const [text,style] of pages[n-1]){
   const role=text.match(/^(MANN\/BRUDER|MANN|BRUDER|FRAU)(?: |$)/)
   if(!block || role || style!==block.className || style==='b' || text==='-' || block.textContent==='-'){
    block=document.createElement('p')
    block.className=style
    target.append(block)
   }else block.append(document.createElement('br'))
   if(role){
    const speaker=document.createElement('strong')
    speaker.textContent=role[1]
    block.append(speaker,' ')
   }
   block.append(text.slice(role?.[0].length||0))
  }
 }
 target.scrollTop=0
}
function readScene(){
 const locked=!pages
 $('access').hidden=!locked
 $('script').hidden=$('lock').hidden=$('front').hidden=locked
 $('reader').classList.toggle('open',!locked)
 if(locked){$('script').replaceChildren();return}
 const [from,to=from]=scenes[index][1].split('–').map(Number)
 displayPages($('script'),from,to)
}
document.getElementById('access').onsubmit=async event=>{
 event.preventDefault()
 $('error').textContent=''
 $('unlock').disabled=true
 try{
  const bytes=Uint8Array.from(atob(edition),c=>c.charCodeAt(0))
  const source=await crypto.subtle.importKey('raw',new TextEncoder().encode($('password').value),'PBKDF2',false,['deriveKey'])
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:bytes.slice(0,16),iterations:650000,hash:'SHA-256'},source,{name:'AES-GCM',length:256},false,['decrypt'])
  const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(16,28)},key,bytes.slice(28))
  pages=JSON.parse(new TextDecoder().decode(raw))
  readScene()
  $('script').focus({preventScroll:true})
 }catch(e){
  $('error').textContent=e.name==='OperationError'?'Passwort stimmt nicht. Bitte erneut eingeben.':'Öffnen fehlgeschlagen. Bitte die Seite neu über HTTPS laden.'
 }finally{
  $('password').value=''
  $('unlock').disabled=false
 }
}
document.getElementById('front').onclick=()=>{
 show('<div id="credits"></div>')
 displayPages($('credits'),1,2)
}
document.getElementById('lock').onclick=()=>{
 pages=null
 $('body').replaceChildren()
 readScene()
}
