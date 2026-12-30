const synth=window.speechSynthesis
let speaking=false,paused=false,lines=[],line=0,serial=0,voiceRate=1
const ready=!!(synth&&window.SpeechSynthesisUtterance)
$('#reader').innerHTML='<button id="listen">▶ Listen</button><button id="silence" hidden>Stop</button><select aria-label="Reading speed" id="speed"><option value=".8">0.8×</option><option selected value="1">1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select><small id="speechStatus" role="status"></small>'
function controlsRead(info=''){
 if($('#readQ'))$('#readQ').textContent=speaking?'Stop reading':(run?.stage===2?'▶ Read feedback':'▶ Read prompt')
 $('#listen').textContent=speaking?'Ⅱ Pause':paused?'▶ Resume':'▶ Listen'
 $('#silence').hidden=!(speaking||paused)
 $('#speechStatus').textContent=ready?info:'Read aloud is unavailable in this browser.'
 $('#listen').disabled=$('#speed').disabled=!ready
}
function cancelLine(){
 serial++
 if(speaking&&ready)synth.cancel()
 speaking=false
}
function stopReading(info=''){
 cancelLine();paused=false;line=0;controlsRead(typeof info==='string'?info:'')
}
function spokenText(){
 const t=topics[index]
 let parts=[t.title]
 if(mode===0)parts.push('When to use it.',t.cue,t.cost,'Decision rule.',t.rule,'Watch for.',t.trap,t.q,t.answer)
 if(mode===1)parts.push(t.desc,t.cost,'Walkthrough.',...t.lesson.frames.map((f,i)=>'Step '+(i+1)+'. '+f.note),t.drill||extensions[index])
 if(mode===2)parts.push($('article h2').textContent,...list('#answer p').map(x=>x.textContent))
 if(mode!==2){
 const live=$('#lab [aria-live]')||$('#lab [role=status]')
 if(live?.textContent)parts.push(live.textContent)
 }
 return parts.filter(Boolean).flatMap(p=>p.replaceAll('C#','C sharp').replaceAll('O(1)','constant').replaceAll('O(n)','linear').replaceAll('O(log n)','logarithmic').replaceAll('·',', ').match(/.{1,165}(?:[.!?](?=\s|$)|\s|$)/g)||[p])
}
function speakLine(){
 if(line>=lines.length){stopReading('Finished');return}
 const id=++serial
 const u=new SpeechSynthesisUtterance(lines[line])
 u.lang='en-US';u.rate=voiceRate
 const voice=synth.getVoices().find(v=>v.localService&&/^en[-_]/i.test(v.lang))
 if(voice){u.voice=voice;u.lang=voice.lang}
 u.onend=()=>{if(id===serial){line++;speakLine()}}
 u.onerror=()=>{if(id===serial)stopReading('Could not play. Check your device’s English speech voices and try again.')}
 speaking=true;paused=false;controlsRead((line+1)+' / '+lines.length)
 try{synth.speak(u)}catch{stopReading('Speech unavailable. Check your device settings.')}
}
$('#listen').onclick=()=>{
 if(!ready)return
 if(speaking){cancelLine();paused=true;controlsRead('Resume repeats the current passage.');return}
 if(!paused){lines=spokenText();line=0}
 speakLine()
}
$('#silence').onclick=()=>stopReading()
$('#speed').onchange=e=>{voiceRate=Number(e.target.value);if(speaking){cancelLine();speakLine()}}
window.addEventListener('pagehide',()=>stopReading())
controlsRead()
