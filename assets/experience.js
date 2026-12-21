const memoryAudio=$('#memory-audio');
const tabs=$$('.tab'), panels=$$('.demo-panel');
function choose(name,scroll=false){tabs.forEach(t=>{const on=t.dataset.tab===name;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1});panels.forEach(p=>p.hidden=p.id!=='panel-'+name);if(name!=='memory'){stopAuto();memoryAudio.pause()}if(scroll){$('#experience').scrollIntoView({behavior:'smooth'});$('#tab-'+name).focus({preventScroll:true})}}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>choose(t.dataset.tab));t.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();choose(tabs[j].dataset.tab);tabs[j].focus()})});
$$('[data-demo]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.demo,true)));
const moods={warm:['어쿠스틱 발라드','피아노 · 어쿠스틱 기타','72–84 BPM','차분한 전개에서 따뜻한 후렴으로'],bright:['어쿠스틱 팝','기타 · 가벼운 퍼커션','105–120 BPM','밝은 리듬과 기억하기 쉬운 멜로디'],deep:['서정적 피아노 팝','피아노 · 스트링','60–75 BPM','여백 있는 도입부에서 감정이 깊어지는 전개']};
$('#generate').addEventListener('click',()=>{const s=$('#story').value.trim();if(!s){$('#song-result').textContent='먼저 이야기 또는 주제를 입력해 주세요.';$('#story').focus();return}const [g,i,b,d]=moods[$('#mood').value];$('#song-result').textContent='주제: '+s+'\n장르: '+g+'\n악기: '+i+'\n템포: '+b+'\n연출: '+d+'\n\n이 설계를 바탕으로 음악 생성 도구에 전달할 프롬프트를 구체화할 수 있습니다.'});
$('#album-title').addEventListener('input',()=>$('#preview-title').textContent=$('#album-title').value.trim()||'나만의 앨범');$('#theme').addEventListener('change',()=>$('#phone-screen').dataset.theme=$('#theme').value);$('#tag-sim').addEventListener('click',()=>$('#tag-result').hidden=false);
let frame=0,timer=null;const captions=['함께한 첫 순간','소중했던 오늘','다시 만나는 기억'];
function move(n){frame=(frame+n+captions.length)%captions.length;$('#memory-frame').dataset.frame=frame;$('#memory-caption').textContent=captions[frame];$('#frame-count').textContent=(frame+1)+' / '+captions.length}
function stopAuto(){if(timer){clearInterval(timer);timer=null}$('#auto').textContent='자동 슬라이드 시작';$('#auto').setAttribute('aria-pressed','false')}
$('#prev').addEventListener('click',()=>move(-1));$('#next').addEventListener('click',()=>move(1));$('#auto').setAttribute('aria-pressed','false');$('#auto').addEventListener('click',()=>{if(timer){stopAuto()}else{timer=setInterval(()=>move(1),5000);$('#auto').textContent='자동 슬라이드 정지';$('#auto').setAttribute('aria-pressed','true')}});

const startTab=new URLSearchParams(location.search).get('demo');if(['song','nfc','memory'].includes(startTab))choose(startTab);
