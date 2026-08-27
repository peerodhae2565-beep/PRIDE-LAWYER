const cards=[
["องค์ประกอบความผิด","ฝึกแยก: ผู้กระทำ → การกระทำ → ผล → ความสัมพันธ์ของเหตุและผล → สภาพจิตใจ/เงื่อนไขตามกฎหมาย"],
["การวิเคราะห์ข้อเท็จจริง","อย่าสรุปก่อน ต้องเรียงเหตุการณ์และแยกการกระทำของแต่ละบุคคล"],
["เจตนา / ประมาท","ดูพฤติการณ์แวดล้อมจากข้อเท็จจริง ไม่ใช้ความรู้สึกส่วนตัวแทนเหตุผล"],
["ทรัพย์ของผู้อื่น","เป็นประเด็นสำคัญเมื่อวิเคราะห์ความผิดเกี่ยวกับทรัพย์ ต้องดูสิทธิและสถานะของทรัพย์"],
["สิทธิในสัญญา vs อาญา","ข้อพิพาทจากสัญญาไม่ได้แปลว่าจะเป็นความผิดอาญาเสมอ ต้องแยกองค์ประกอบ"],
["ตอบข้อเขียนให้ได้คะแนน","ตั้งประเด็น → ยกหลัก → ปรับเข้าข้อเท็จจริง → สรุปอย่างมีเหตุผล"]
];
const qs=[
{q:"เมื่อเจอโจทย์กฎหมายข้อเขียน สิ่งแรกที่ควรทำคืออะไร?",o:["ท่องมาตราให้มากที่สุด","แยกบุคคล เหตุการณ์ และประเด็น","เขียนสรุปว่าฝ่ายใดผิดทันที","ตอบตามความรู้สึก"],a:1,e:"ควรแยกข้อเท็จจริงและประเด็นก่อน แล้วจึงนำหลักกฎหมายมาปรับใช้"},
{q:"ข้อใดเป็นวิธีวิเคราะห์ที่ดีกว่าในกรณีมีหลายบุคคล?",o:["รวมทุกคนเป็นการกระทำเดียว","แยกการกระทำของแต่ละคน","เลือกเฉพาะคนที่ดูน่าสงสัย","ข้ามข้อเท็จจริงที่ซับซ้อน"],a:1,e:"การกระทำและความรับผิดของแต่ละบุคคลต้องพิจารณาแยกกัน"},
{q:"กรณีรถยนต์ผ่อนชำระ ควรตรวจเรื่องใดก่อนสรุปว่าเป็นการลักทรัพย์?",o:["สีของรถ","สิทธิและสถานะของทรัพย์/เงื่อนไขสัญญา","จำนวนพยาน","ราคาน้ำมัน"],a:1,e:"ต้องตรวจสถานะของทรัพย์และสิทธิของคู่กรณีก่อนนำองค์ประกอบความผิดมาวิเคราะห์"},
{q:"การตอบว่า “รถชนจึงผิด” มีข้อเสียอย่างไร?",o:["สั้นเกินไป","ไม่แสดงการวิเคราะห์การกระทำ ผล และเหตุเชื่อมโยง","ใช้คำไม่สุภาพ","ไม่มีชื่อคู่กรณี"],a:1,e:"คำตอบที่ดีต้องอธิบายเหตุผลจากองค์ประกอบและข้อเท็จจริง"},
{q:"ข้อเท็จจริงเรื่องการเร่งความเร็วหรือขับเบียด สำคัญต่อเรื่องใด?",o:["สีรถ","พฤติการณ์และการประเมินสภาพจิตใจ/ความระมัดระวัง","สถานที่เกิดเหตุเท่านั้น","ไม่มีความสำคัญ"],a:1,e:"พฤติการณ์การขับเป็นข้อเท็จจริงสำคัญในการวิเคราะห์การกระทำและสภาพจิตใจ"},
{q:"เมื่อข้อเท็จจริงมีเรื่องความสัมพันธ์ส่วนตัว ควรทำอย่างไร?",o:["ตัดสินจากศีลธรรมอย่างเดียว","แยกเหตุการณ์และวิเคราะห์การกระทำที่มีนัยทางกฎหมาย","ถือว่าผิดทุกคน","ไม่ต้องอ่านรายละเอียด"],a:1,e:"ความสัมพันธ์เป็นบริบท แต่ต้องวิเคราะห์การกระทำที่กฎหมายเกี่ยวข้อง"},
{q:"โครงสร้างคำตอบข้อเขียนที่ดีคือข้อใด?",o:["สรุป → เดา → จบ","ตั้งประเด็น → หลัก → ปรับข้อเท็จจริง → สรุป","ยกคำตอบเพื่อน","คัดลอกโจทย์ทั้งหมด"],a:1,e:"โครงสร้างนี้ช่วยให้คำตอบมีเหตุผลและตรวจสอบได้"},
{q:"ข้อพิพาทตามสัญญากับความผิดอาญาเหมือนกันเสมอหรือไม่?",o:["เหมือนเสมอ","ไม่เหมือน ต้องแยกองค์ประกอบและข้อเท็จจริง","ขึ้นกับอารมณ์คู่กรณี","ไม่ต้องวิเคราะห์"],a:1,e:"ต้องแยกสิทธิทางสัญญาออกจากองค์ประกอบความผิดอาญา"},
{q:"ก่อนเปิดแนวเฉลย ควรทำอะไรเพื่อให้เรียนได้ผล?",o:["อ่านเฉลยทันที","ลองเขียนคำตอบของตนเองก่อน","ปิดโจทย์","ข้ามไปข้ออื่น"],a:1,e:"การลองคิดเองก่อนช่วยให้เห็นจุดที่ยังไม่เข้าใจ"},
{q:"คำตอบที่ดีควรเชื่อมหลักกฎหมายกับอะไร?",o:["ข่าวในอินเทอร์เน็ต","ข้อเท็จจริงในโจทย์","ความคิดเห็นส่วนตัวอย่างเดียว","ชื่ออาจารย์"],a:1,e:"หัวใจคือการนำหลักมาปรับเข้ากับข้อเท็จจริงของโจทย์"}
];
let elapsed=Number(localStorage.getItem('pride_time')||0), timer;
function fmt(s){return [Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(x=>String(x).padStart(2,'0')).join(':')}
function tick(){document.getElementById('minutes').textContent=Math.floor(elapsed/60)+':'+String(elapsed%60).padStart(2,'0');localStorage.setItem('pride_time',elapsed)}
setInterval(()=>{elapsed++;tick()},1000);tick();
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
function go(id){if(id==='q1'||id==='q2'||id==='q3'){id='questions'}document.querySelectorAll('.page').forEach(x=>x.classList.remove('active'));document.getElementById(id).classList.add('active');window.scrollTo({top:0,behavior:'smooth'});if(location.hash!==id)history.replaceState(null,'','#'+id)}
function toggle(id){document.getElementById(id).classList.toggle('hidden')}
function saveAnswer(id){localStorage.setItem('pride_'+id,document.querySelector(`[data-answer="${id}"]`).value);updateDone();alert('บันทึกแล้ว ✓')}
function updateDone(){let n=0;['q1','q2','q3'].forEach(id=>{let v=localStorage.getItem('pride_'+id)||'';let el=document.querySelector(`[data-answer="${id}"]`);if(el)el.value=v;if(v.trim())n++});document.getElementById('doneCount').textContent=n}
function startExam(){elapsed=0;tick();alert('เริ่มจับเวลาแล้ว! ลองตอบทั้ง 3 ข้อก่อนเปิดเฉลย')}
function renderCards(){flashGrid.innerHTML=cards.map(([a,b])=>`<div class="flash" onclick="this.classList.toggle('flip')"><div><div class="front">${a}</div><div class="back">${b}</div></div></div>`).join('')}
let answers=JSON.parse(localStorage.getItem('pride_quiz')||'{}');
function renderQuiz(){quizBox.innerHTML=qs.map((x,i)=>`<div class="quizcard"><b>${i+1}. ${x.q}</b>${x.o.map((o,j)=>`<button class="option ${answers[i]===j?'selected':''}" onclick="pick(${i},${j})">${String.fromCharCode(65+j)}. ${o}</button>`).join('')}<div class="explain ${answers[i]!==undefined?'show':''}">${answers[i]===x.a?'✅ ถูกต้อง':'❌ ลองทบทวนอีกครั้ง'} — ${x.e}</div></div>`).join('')}
function pick(i,j){answers[i]=j;localStorage.setItem('pride_quiz',JSON.stringify(answers));renderQuiz();score()}
function score(){let n=qs.filter((q,i)=>answers[i]===q.a).length;document.getElementById('quizScore').textContent=Object.keys(answers).length?n+'/'+qs.length:'-';if(Object.keys(answers).length===qs.length)quizResult.innerHTML=`<div class="answer"><h2>ผลการทำแบบทดสอบ: ${n}/${qs.length}</h2><p>${n>=8?'เยี่ยมมาก! คุณจับหลักการวิเคราะห์ได้ดี':'ทบทวน Flashcards และกลับไปอ่านแนวคิดในแต่ละข้ออีกครั้ง'}</p></div>`}
function resetQuiz(){answers={};localStorage.removeItem('pride_quiz');renderQuiz();score()}
renderCards();renderQuiz();updateDone();score();
if('serviceWorker' in navigator)navigator.serviceWorker.register('service-worker.js');
if(location.hash)go(location.hash.slice(1));