import {frameImage,frameSticker} from './framing.mjs';
const canvas=document.querySelector('#art'),ctx=canvas.getContext('2d');
const people=[{id:'marvin',name:'Marvin',quotes:['A constância transforma o impossível em inevitável.','Um passo de cada vez também te leva longe.','Devagar também é uma direção. E hoje você chegou.']},{id:'zoe',name:'Zoe',quotes:['Se foi com sorriso no final, já valeu cada passo!','Sua melhor companhia é quem comemora com você.','Hoje a alegria cruzou a linha de chegada!']},{id:'mestre-otto',name:'Mestre Otto',quotes:['O caminho se revela a quem continua.','A disciplina fica quando a vontade descansa.','Respeite o esforço que ninguém viu.']},{id:'lyz',name:'Lyz',quotes:['Até que você corre bem quando para de inventar desculpas.','Pode se achar um pouco. Hoje você mereceu.','Eu apostei que você ia desistir. Que inconveniente.']},{id:'maia',name:'Maia',quotes:['Sem alarde. Só mais um passo bem dado.','Ouça o próprio ritmo. Ele também sabe levar você longe.','Guarde essa sensação: cada quilômetro foi conquistado.']},{id:'duke',name:'Duke',quotes:['Você veio buscar seu melhor — e chegou mais perto.','Desempenho se constrói repetindo o esforço.','Hoje você provou que ainda tinha mais um passo.']}];
let selected=0,quote=0,style='comic',photo,ready=false,quoteMode='suggested',customQuote='';const images={};
function load(src){return new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src})}
function box(x,y,w,h,color,r=0){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function text(t,x,y,size,color='#111a15',font='800',align='left'){ctx.textAlign=align;ctx.fillStyle=color;ctx.font=`${font} ${size}px "Barlow Condensed", Impact, sans-serif`;ctx.fillText(t,x,y)}
function wrap(t,x,y,width,size,color,font='italic 800'){ctx.font=`${font} ${size}px "Barlow Condensed", Impact, sans-serif`;let line='',yy=y;for(const word of t.split(' ')){if(ctx.measureText(line+word).width>width&&line){text(line.trim(),x,yy,size,color,font);yy+=size*1.12;line=''}line+=word+' '}text(line.trim(),x,yy,size,color,font);return yy}
const missionVariants=[
 {label:'Sair, correr, sobreviver',title:'MISSÃO CUMPRIDA',items:['SAIR','CORRER','SOBREVIVER']},
 {label:'Tênis, coragem e chegada',title:'PLANO EXECUTADO',items:['CALÇAR O TÊNIS','CRIAR CORAGEM','CRUZAR A LINHA']},
 {label:'Vencer a preguiça',title:'VITÓRIA DO DIA',items:['VENCER A PREGUIÇA','DAR O PRIMEIRO PASSO','VOLTAR COM ORGULHO']},
 {label:'No meu ritmo',title:'DO MEU JEITO',items:['RESPEITAR O RITMO','SEGUIR EM FRENTE','COMEMORAR CADA KM']},
 {label:'Acordar e fazer acontecer',title:'TÁ NA CONTA',items:['ACORDAR CEDO','ENCARAR O PERCURSO','FAZER ACONTECER']}
];
const bubbleVariants=[
 {label:'Pernas tremem, mas deu certo',lines:['PERNAS?','TREMEM.','MAS DEU','CERTO!']},
 {label:'Fôlego sumiu, orgulho sobrou',lines:['FÔLEGO?','SUMIU.','ORGULHO?','SOBROU!']},
 {label:'Cansaço passa, conquista fica',lines:['CANSAÇO?','PASSA.','CONQUISTA?','FICA!']},
 {label:'Ritmo próprio, missão feita',lines:['RITMO?','O MEU.','MISSÃO?','FEITA!']},
 {label:'Suor de sobra, sorriso também',lines:['SUOR?','DE SOBRA.','SORRISO?','TAMBÉM!']}
];
const finishVariants=['SOBREVIVI!','EU CONSEGUI!','TÁ NA CONTA!','MAIS UMA PRA CONTA!','FUI LÁ E FIZ!'];
let missionIndex=0,bubbleIndex=0,finishIndex=0;
let suggestionProfile='celebration';
const visiblePanels={mission:true,bubble:true,quote:true,avatar:true,finish:true,pack:true};
const recommendations={
 'tired|met|pace':{person:'maia',quote:1,why:'Você alcançou o ritmo que queria. Maia celebra uma conquista feita no seu próprio passo.'},
 'spent|missed|finished':{person:'marvin',quote:2,why:'Mesmo sem chegar à meta desejada, você concluiu. Marvin valoriza a constância e o esforço de hoje.'},
 'spent|missed|showed':{person:'marvin',quote:0,why:'Hoje, aparecer e fazer o que deu já conta. Marvin lembra que cada passo soma.'},
 'fresh|exceeded|pace':{person:'duke',quote:0,why:'Você superou sua meta. Duke puxa a conversa para o próximo passo do seu desempenho.'},
 'fresh|met|finished':{person:'zoe',quote:2,why:'Você concluiu do jeito que queria. Zoe transforma essa chegada em celebração.'},
 'tired|none|challenge':{person:'mestre-otto',quote:2,why:'Foi um desafio sem uma meta numérica. Mestre Otto reconhece o esforço que ninguém viu.'}
};
function chooseRecommendation(){
 const value=name=>document.querySelector(`input[name="${name}"]:checked`)?.value;
 const fatigue=value('fatigue'),goal=value('goal'),celebrate=value('celebrate');
 let rec=recommendations[`${fatigue}|${goal}|${celebrate}`];
 if(!rec&&goal==='missed')rec={person:'marvin',quote:2,why:'A meta não veio hoje, mas terminar a corrida também é uma conquista. Marvin reconhece o caminho feito.'};
 if(!rec&&goal==='exceeded')rec={person:'duke',quote:0,why:'Você foi além da meta. Duke celebra o resultado e o trabalho que trouxe você até aqui.'};
 if(!rec&&fatigue==='spent')rec={person:'marvin',quote:2,why:'Foi uma corrida puxada e você chegou ao fim. Marvin lembra que o esforço de hoje merece respeito.'};
 if(!rec&&celebrate==='pace')rec={person:'maia',quote:1,why:'Você quer guardar o seu ritmo de hoje. Maia celebra correr no próprio passo.'};
 if(!rec&&celebrate==='challenge')rec={person:'mestre-otto',quote:2,why:'Você encarou um desafio. Mestre Otto reconhece o esforço que ninguém viu.'};
 rec=rec||{person:'zoe',quote:2,why:'Você concluiu a corrida. Zoe ajuda a comemorar a chegada de hoje.'};
 suggestionProfile=goal==='missed'||fatigue==='spent'?'resilience':celebrate==='pace'?'pace':celebrate==='challenge'?'challenge':goal==='exceeded'?'achievement':'celebration';
 return rec;
}
function openEditor(rec){if(rec){selected=people.findIndex(p=>p.id===rec.person);quote=rec.quote;missionIndex=bubbleIndex=finishIndex=0;Object.keys(visiblePanels).forEach(k=>visiblePanels[k]=true);quoteMode='suggested';customQuote='';document.querySelector('#quoteMode').value='suggested';document.querySelectorAll('.character').forEach((el,j)=>el.setAttribute('aria-pressed',j===selected));draw();document.querySelector('#recommendationText').textContent=rec.why;document.querySelector('#recommendationCard').hidden=false}document.querySelector('#postRun').hidden=true;document.querySelector('#mainContent').hidden=false;}
let runDistance=5,runLocation='Novo trajeto',runDate='9 de dezembro de 2026';
document.querySelectorAll('[data-distance]').forEach(button=>button.onclick=()=>{runDistance=Number(button.dataset.distance);document.querySelectorAll('[data-distance]').forEach(item=>item.setAttribute('aria-pressed',item===button));document.querySelector('#customDistance').value=''});
document.querySelector('#customDistance').addEventListener('input',event=>{const value=Number(event.target.value);if(value>0&&value<=100){runDistance=value;document.querySelectorAll('[data-distance]').forEach(item=>item.setAttribute('aria-pressed','false'))}});
document.querySelector('#startRun').onclick=()=>{document.querySelector('#preRun').hidden=true;document.querySelector('#routeRun').hidden=false;document.querySelector('#trail').innerHTML='PRÉ-CORRIDA <b>02</b>'};
document.querySelector('#backDistance').onclick=()=>{document.querySelector('#routeRun').hidden=true;document.querySelector('#preRun').hidden=false;document.querySelector('#trail').innerHTML='PRÉ-CORRIDA <b>01</b>'};
document.querySelector('#confirmRoute').onclick=()=>{const route=document.querySelector('input[name="route"]:checked').value;document.querySelector('#routeRun').hidden=true;document.querySelector('#postRun').hidden=false;document.querySelector('#trail').innerHTML='CORRIDA CONCLUÍDA <b>✓</b>';const option=document.querySelector(`input[name="route"][value="${route}"]`).nextElementSibling;runLocation=route==='new'?'Novo trajeto':option.querySelector('strong').textContent;runDate=route==='new'?'9 de dezembro de 2026':option.querySelector('small').textContent.split(' · ').at(-1);status(`Boa corrida de ${runDistance} km em ${runLocation}!`);draw()};
document.querySelector('#recommend').onclick=()=>openEditor(chooseRecommendation());
document.querySelector('#skipQuestions').onclick=()=>openEditor();
function syncInteractions(){
 const mission=document.querySelector('#nextMission'),bubble=document.querySelector('#nextBubble'),message=document.querySelector('#nextQuote'),avatar=document.querySelector('#nextAvatar');
 mission.hidden=bubble.hidden=style!=='comic';
 const finish=document.querySelector('#nextFinish');finish.hidden=style!=='comic';finish.setAttribute('aria-label',`Trocar conclusão: ${finishVariants[finishIndex]}. Opção ${finishIndex+1} de ${finishVariants.length}`);
 mission.setAttribute('aria-label',`Trocar missão: ${missionVariants[missionIndex].label}. Opção ${missionIndex+1} de ${missionVariants.length}`);
 bubble.setAttribute('aria-label',`Trocar balão: ${bubbleVariants[bubbleIndex].label}. Opção ${bubbleIndex+1} de ${bubbleVariants.length}`);
 message.className='art-hotspot quote-hotspot quote-'+style;
 document.querySelector('#removeQuote').classList.toggle('remove-quote-pack',style==='pack');
 message.setAttribute('aria-label',ownQuote()?'Editar minha frase':`Próxima frase. Opção ${quote+1} de ${quotePool().length}`);
 message.title=ownQuote()?'Clique para editar sua frase':'Clique para trocar a frase';
 avatar.hidden=style!=='comic';
 avatar.setAttribute('aria-label',`Próximo avatar: ${people[(selected+1)%people.length].name}. Opção ${(selected+1)%people.length+1} de ${people.length}`);
 for(const [panel,id] of Object.entries({mission:'removeMission',bubble:'removeBubble',quote:'removeQuote',avatar:'removeAvatar',finish:'removeFinish',pack:'removePack'})){const button=document.querySelector('#'+id);button.hidden=!visiblePanels[panel]||(panel==='mission'||panel==='bubble'||panel==='finish'||panel==='avatar'?style!=='comic':panel==='pack'?style!=='pack':false);if(panel==='quote')button.hidden=!visiblePanels.quote;const hotspot=document.querySelector('#next'+panel[0].toUpperCase()+panel.slice(1));if(hotspot){hotspot.hidden=panel==='quote'?false:panel==='pack'?style!=='pack':style!=='comic';hotspot.classList.toggle('restore-hotspot',!visiblePanels[panel]);hotspot.setAttribute('aria-label',visiblePanels[panel]?hotspot.getAttribute('data-active-label')||hotspot.getAttribute('aria-label'):`Restaurar ${panel==='bubble'?'balão':panel==='quote'?'quadro da frase':panel==='avatar'?'avatar':panel==='finish'?'conclusão':panel==='pack'?'imagem da matilha':'missão'}`);}}
 document.querySelector('#restorePanels').hidden=Object.values(visiblePanels).every(Boolean);
}
function cyclePanel(panel){if(!ready)return;let note;if(panel==='mission'){missionIndex=(missionIndex+1)%missionVariants.length;note=`Missão ${missionIndex+1} de ${missionVariants.length}: ${missionVariants[missionIndex].label}`}else if(panel==='bubble'){bubbleIndex=(bubbleIndex+1)%bubbleVariants.length;note=`Balão ${bubbleIndex+1} de ${bubbleVariants.length}: ${bubbleVariants[bubbleIndex].label}`}else if(panel==='finish'){finishIndex=(finishIndex+1)%finishVariants.length;note=`Conclusão ${finishIndex+1} de ${finishVariants.length}: ${finishVariants[finishIndex]}`}else{if(quoteMode==='custom'){const input=document.querySelector('#customQuote');input.focus();input.scrollIntoView({block:'center',behavior:'smooth'});return}quote=(quote+1)%quotePool().length;note=`Frase ${quote+1} de ${quotePool().length}: ${activeQuote()}`}draw();document.querySelector('#panelStatus').textContent=note;}
function suggestedMission(){return missionVariants[{celebration:0,resilience:2,pace:3,challenge:1,achievement:4}[suggestionProfile]]}
function suggestedBubble(){return bubbleVariants[{celebration:0,resilience:1,pace:3,challenge:2,achievement:4}[suggestionProfile]]}
function suggestedFinish(){return `${formatDistance()} KM NA CONTA!`}
function formatDistance(){return Number.isInteger(runDistance)?String(runDistance):String(runDistance).replace('.',',')}
function fitLine(t,x,y,width,size,color='#162219',align='left',font='italic 800'){while(size>18){ctx.font=`${font} ${size}px "Barlow Condensed", Impact, sans-serif`;if(ctx.measureText(t).width<=width)break;size--}text(t,x,y,size,color,font,align)}
const packQuotes=['A Matilha celebra com você. Cada passo seu merece essa comemoração.','Você conseguiu! A Matilha está com você em cada conquista.','Sua conquista merece aplausos de toda a Matilha.'];
function quotePool(){return style==='pack'?packQuotes:people[selected].quotes}
function ownQuote(){return quoteMode==='custom'&&customQuote.trim().length>0}
function activeQuote(){return ownQuote()?customQuote.trim():quotePool()[quote]}
function syncQuotes(){document.querySelector('#customField').hidden=quoteMode!=='custom';document.querySelector('#quoteCount').textContent=customQuote.length+' / 120 caracteres';}
function fittedQuote(t,x,y,w,h,maxSize,color,align='left'){
 let lines=[],size=maxSize;
 for(;size>=22;size--){ctx.font=`italic 800 ${size}px "Barlow Condensed", Impact, sans-serif`;lines=[];let line='';for(const char of t.replace(/\s+/g,' ')){if(line&&ctx.measureText(line+char).width>w){const space=line.lastIndexOf(' ');if(space>0){lines.push(line.slice(0,space));line=line.slice(space+1)+char}else{lines.push(line);line=char}}else line+=char}if(line.trim())lines.push(line.trim());if(lines.length*size*1.15<=h)break}
 lines.forEach((line,i)=>text(line,x,y+size+i*size*1.15,size,color,'italic 800',align));
}
function cover(i,x,y,w,h){let ratio=Math.max(w/i.width,h/i.height);ctx.drawImage(i,x+(w-i.width*ratio)/2,y+(h-i.height*ratio)/2,i.width*ratio,i.height*ratio)}
const frames={photo:{zoom:1,x:0,y:0},pack:{zoom:1,x:0,y:0}};
let target='photo';
const areas={photo:{x:20,y:160,w:1040,h:1740},pack:{x:65,y:1025,w:950,h:630}};
function drawFramed(image,key){const a=areas[key],r=(key==='pack'?frameSticker:frameImage)(image,a,frames[key]);ctx.save();ctx.beginPath();if(key==='pack')ctx.rect(24,200,1032,1580);else ctx.rect(a.x,a.y,a.w,a.h);ctx.clip();ctx.drawImage(image,r.x,r.y,r.w,r.h);ctx.restore()}
function syncFraming(){document.querySelector('#framingTargetLabel').hidden=style!=='pack';if(style!=='pack')target='photo';document.querySelector('#framingTarget').value=target;document.querySelector('#zoom').min=target==='pack'?'0.5':'1';document.querySelector('#zoom').value=frames[target].zoom;document.querySelector('#zoomValue').textContent=Math.round(frames[target].zoom*100)+'%';}
function ribbon(t,x,y,w,h,size){ctx.save();ctx.translate(x,y);ctx.rotate(-.045);box(5,10,w,h,'#0c1d17');box(0,0,w,h,'#ffda20');while(size>22){ctx.font=`italic 900 ${size}px "Barlow Condensed", Impact, sans-serif`;if(ctx.measureText(t).width<=w-40)break;size--}text(t,w/2,h*.76,size,'#111c16','italic 900','center');ctx.restore()}
function draw(){document.querySelector('#panelStatus').textContent='';syncFraming();syncQuotes();syncInteractions();if(!ready)return;const p=people[selected];ctx.clearRect(0,0,1080,1920);box(0,0,1080,1920,'#143a30');if(photo)drawFramed(photo,'photo');let grad=ctx.createLinearGradient(0,800,0,1920);grad.addColorStop(0,'#08271c00');grad.addColorStop(1,'#08271cf5');ctx.fillStyle=grad;ctx.fillRect(20,20,1040,1880);ctx.strokeStyle=style==='minimal'?'#f9f1d9':'#ffda20';ctx.lineWidth=8;ctx.strokeRect(24,24,1032,1872);
box(55,65,970,120,'#10231fe8',14);text('FERARUN',85,112,36,'#ffda20','italic 900');text('CONQUISTA',85,149,24,'#faf0ce');for(const [i,a]of[[formatDistance().padStart(2,'0')+',00','KM'],['5:11','/KM'],['52:04','TEMPO']].entries()){const x=425+i*225;text(a[0],x,122,48,'#fff','800','center');text(a[1],x,155,21,'#c3cbbb','600','center')}
if(style==='minimal'){text(formatDistance()+' KM',78,440,170,'#fff','900');text('COMPLETOS.',82,510,76,'#ffda20','800');fittedQuote(activeQuote(),82,1430,916,280,58,'#fff');}
else if(style==='comic'){ribbon(formatDistance()+' KM COMPLETOS!',50,235,980,166,109);const mission=missionVariants[missionIndex]||suggestedMission();if(visiblePanels.mission){ctx.save();ctx.translate(67,700);ctx.rotate(-.07);box(8,10,315,260,'#0e1b13');box(0,0,315,260,'#fff0c9');fitLine(mission.title,25,50,270,36);mission.items.forEach((t,i)=>{box(25,78+i*54,35,35,'#207745',3);text('✓',42,107+i*54,33,'#fff','800','center');fitLine(t,75,108+i*54,220,35)});ctx.restore()}if(visiblePanels.bubble){ctx.save();ctx.translate(780,600);ctx.rotate(.06);box(-27,0,260,300,'#131d17',95);box(-35,-8,260,300,'#fff1cc',95);const lines=(bubbleIndex===0?suggestedBubble():bubbleVariants[bubbleIndex]).lines;fitLine(lines[0],95,56,220,41,'#162219','center');fitLine(lines[1],95,105,220,46,'#b13123','center','italic 900');fitLine(lines[2],95,163,220,43,'#162219','center');box(-5,179,204,65,'#ffda20',8);fitLine(lines[3],95,231,190,49,'#162219','center','italic 900');ctx.restore()}}
if(style==='pack'){ribbon('VOCÊ CONSEGUIU!',50,235,980,166,108);if(visiblePanels.pack)drawFramed(images.matilha,'pack');if(visiblePanels.quote){ctx.save();ctx.shadowColor='#071d14';ctx.shadowBlur=14;fittedQuote(activeQuote(),540,1645,950,130,49,'#fff0d0','center');ctx.restore();}}
if(style==='comic'){const img=images[p.id];if(visiblePanels.avatar){ctx.save();ctx.beginPath();ctx.arc(240,1390,202,0,Math.PI*2);ctx.clip();ctx.drawImage(img,0,0,img.width*.49,img.height*.43,38,1188,404,404);ctx.restore();ctx.strokeStyle='#ffda20';ctx.lineWidth=8;ctx.beginPath();ctx.arc(240,1390,202,0,Math.PI*2);ctx.stroke()}if(visiblePanels.quote){box(435,1320,575,280,'#fff0d0',7);text(ownQuote()?'MINHA CONQUISTA':p.name.toUpperCase(),465,1370,34,'#71531b','900');fittedQuote('“'+activeQuote()+'”',465,1395,510,185,46,'#172b21')}if(visiblePanels.finish)ribbon((finishIndex===0?suggestedFinish():finishVariants[finishIndex])+'  ✓',510,1660,490,100,66)}
box(40,1760,1000,130,'#143a30e8');fitLine(`${runLocation.toUpperCase()}  ·  ${runDate.toUpperCase()}`,540,1800,900,22,'#ffda20','center','700');text('⌁ FERARUN',80,1858,62,'#fff1cf','italic 900');fitLine('SUA CORRIDA TEM HISTÓRIA',995,1850,470,25,'#fff1cf','right','italic 700');document.querySelector('#characterPicker').hidden=style==='pack';}
people.forEach((p,i)=>{const b=document.createElement('button');b.className='character';b.setAttribute('aria-pressed',i===0);b.innerHTML=`<span class="avatar"><img src="assets/${p.id}.png" alt=""></span>${p.name}`;b.onclick=()=>{selected=i;quote=0;document.querySelectorAll('.character').forEach((el,j)=>el.setAttribute('aria-pressed',i===j));draw()};document.querySelector('#characters').append(b)});
document.querySelectorAll('[data-style]').forEach(b=>b.onclick=()=>{style=b.dataset.style;document.querySelectorAll('[data-style]').forEach(el=>el.setAttribute('aria-pressed',el===b));draw()});document.querySelector('#photoButton').onclick=()=>document.querySelector('#photo').click();document.querySelector('#photo').onchange=async e=>{if(!e.target.files[0])return;const url=URL.createObjectURL(e.target.files[0]);try{photo=await load(url);frames.photo={zoom:1,x:0,y:0};draw();status('Sua foto está na conquista.')}catch{status('Não foi possível abrir esta foto. Tente JPG ou PNG.')}finally{URL.revokeObjectURL(url)}};
function status(t){document.querySelector('#status').textContent=t}function blob(){return new Promise(r=>canvas.toBlob(r,'image/png'))}async function download(){const b=await blob(),url=URL.createObjectURL(b),a=document.createElement('a');a.href=url;a.download='ferarun-minha-conquista.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);status('Imagem pronta. Abra o Instagram e adicione ao seu Stories.')}document.querySelector('#download').onclick=download;document.querySelector('#share').onclick=async()=>{const file=new File([await blob()],'ferarun-minha-conquista.png',{type:'image/png'});if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:'Minha conquista FeraRun'});status('Conquista compartilhada!')}catch(e){if(e.name!=='AbortError')await download()}}else await download()};
Promise.all([load('assets/matilha-transparente.png').then(i=>images.matilha=i),document.fonts.ready,load('assets/corredora.png').then(i=>photo=i),...people.map(p=>load('assets/'+p.id+'.png').then(i=>images[p.id]=i))]).then(()=>{ready=true;draw()}).catch(()=>status('Não foi possível carregar a prévia. Recarregue a página.'));

const pointers=new Map();let gesture;
function point(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}}
function startGesture(){const pts=[...pointers.values()];gesture={points:pts.map(p=>({...p})),frame:{...frames[target]}}}
canvas.addEventListener('pointerdown',e=>{if(!ready||e.button>0)return;e.preventDefault();canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,point(e));startGesture();canvas.classList.add('dragging')});
canvas.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,point(e));const pts=[...pointers.values()],f=frames[target],g=gesture;if(pts.length===1){f.x=g.frame.x+pts[0].x-g.points[0].x;f.y=g.frame.y+pts[0].y-g.points[0].y}else if(g.points.length>=2){const distance=p=>Math.hypot(p[1].x-p[0].x,p[1].y-p[0].y);const d=distance(g.points);if(d>0){f.zoom=Math.max(target==='pack'?0.5:1,Math.min(3,g.frame.zoom*distance(pts)/d));const a=areas[target],cx=a.x+a.w/2,cy=a.y+a.h/2,mid=p=>({x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2}),before=mid(g.points),after=mid(pts),ratio=f.zoom/g.frame.zoom;f.x=after.x-cx-(before.x-cx-g.frame.x)*ratio;f.y=after.y-cy-(before.y-cy-g.frame.y)*ratio}}draw()});
function endPointer(e){pointers.delete(e.pointerId);if(pointers.size)startGesture();else{gesture=null;canvas.classList.remove('dragging')}}
for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,endPointer);
canvas.addEventListener('keydown',e=>{const f=frames[target],step=e.shiftKey?60:20,moves={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]};if(moves[e.key]){e.preventDefault();f.x+=moves[e.key][0];f.y+=moves[e.key][1];draw()}});
document.querySelector('#zoom').addEventListener('input',e=>{frames[target].zoom=Number(e.target.value);draw()});
document.querySelector('#resetFrame').onclick=()=>{frames[target]={zoom:1,x:0,y:0};draw()};
document.querySelector('#framingTarget').onchange=e=>{target=e.target.value;syncFraming()};

document.querySelector('#quoteMode').onchange=e=>{quoteMode=e.target.value;draw()};
document.querySelector('#customQuote').oninput=e=>{customQuote=e.target.value.slice(0,120);draw()};

document.querySelector('#nextMission').onclick=()=>cyclePanel('mission');
document.querySelector('#nextBubble').onclick=()=>cyclePanel('bubble');
document.querySelector('#nextQuote').onclick=()=>cyclePanel('quote');

document.querySelector('#nextFinish').onclick=()=>cyclePanel('finish');
document.querySelector('#nextAvatar').onclick=()=>{if(!ready)return;selected=(selected+1)%people.length;quote=0;document.querySelectorAll('.character').forEach((el,j)=>el.setAttribute('aria-pressed',j===selected));draw();document.querySelector('#panelStatus').textContent=`Avatar ${selected+1} de ${people.length}: ${people[selected].name}`};
for(const [panel,id] of Object.entries({mission:'removeMission',bubble:'removeBubble',quote:'removeQuote',avatar:'removeAvatar',finish:'removeFinish',pack:'removePack'}))document.querySelector('#'+id).onclick=()=>{visiblePanels[panel]=false;draw();document.querySelector('#panelStatus').textContent='Elemento removido. Clique na área vazia para restaurá-lo.'};
for(const panel of Object.keys(visiblePanels)){const hotspot=document.querySelector('#next'+panel[0].toUpperCase()+panel.slice(1));if(hotspot)hotspot.addEventListener('click',()=>{if(!visiblePanels[panel]){visiblePanels[panel]=true;draw();document.querySelector('#panelStatus').textContent='Elemento restaurado na colagem.'}})}
document.querySelector('#restorePanels').onclick=()=>{Object.keys(visiblePanels).forEach(panel=>visiblePanels[panel]=true);draw();document.querySelector('#panelStatus').textContent='Todos os quadros foram restaurados.'};

document.querySelector('#retakeQuestions').onclick=()=>{document.querySelector('#recommendationCard').hidden=true;document.querySelector('#mainContent').hidden=true;document.querySelector('#postRun').hidden=false};
