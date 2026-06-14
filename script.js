
let data={},currentClass='',currentIndex=0,scores={A:0,B:0},timerInt;

fetch('questions.json').then(r=>r.json()).then(q=>{
data=q;
const c=document.querySelector('.classes');
Object.keys(data).forEach(k=>{
let b=document.createElement('button');
b.textContent=k;
b.onclick=()=>loadClass(k);
c.appendChild(b);
});
});

function goHome(){
home.classList.remove('hidden');
board.classList.add('hidden');
}

function loadClass(name){
currentClass=name;
home.classList.add('hidden');
board.classList.remove('hidden');
classTitle.textContent=name;
questionGrid.innerHTML='';
data[name].forEach((q,i)=>{
let b=document.createElement('button');
b.textContent=i+1;
b.className='qbtn';
b.onclick=()=>showQuestion(i,b);
questionGrid.appendChild(b);
});
}

function showQuestion(i,btn){
currentIndex=i;
questionModal.classList.remove('hidden');
qNumber.textContent='Question '+(i+1);
questionText.textContent=data[currentClass][i].question;
options.innerHTML='';
result.textContent='';
data[currentClass][i].options.forEach((o,idx)=>{
let d=document.createElement('div');
d.className='option';
d.textContent=o;
d.onclick=()=>{
if(idx===data[currentClass][i].answer){
result.innerHTML='✅ Correct';
btn.classList.add('used');
}else{
result.innerHTML='❌ Wrong';
btn.classList.add('used');
}
btn.disabled=true;
};
options.appendChild(d);
});
let t=20;
timer.textContent=t;
clearInterval(timerInt);
timerInt=setInterval(()=>{
t--;
timer.textContent=t;
if(t<=0){clearInterval(timerInt);result.innerHTML='⏰ Time Up';}
},1000);
}

function closeQuestion(){questionModal.classList.add('hidden');}

function award(team){
scores[team]++;
scoreA.textContent=scores.A;
scoreB.textContent=scores.B;
}
