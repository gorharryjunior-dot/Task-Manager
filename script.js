
let tasks=JSON.parse(localStorage.getItem("tasks")||"[]");
let mode="all";

function save(){
 localStorage.setItem("tasks",JSON.stringify(tasks));
 display();
}
function display(){
 const shown=tasks.map((t,i)=>({...t,i})).filter(t=>
 mode==="all"||(mode==="done"&&t.done)||(mode==="active"&&!t.done)
 );
 document.getElementById("list").innerHTML=shown.map(t=>
 `<li><span class="${t.done?'done':''}">${t.text}</span>
 <span><button onclick="toggle(${t.i})">✓</button>
 <button onclick="removeTask(${t.i})">X</button></span></li>`
 ).join("");
 document.getElementById("summary").textContent=
 `${tasks.filter(t=>t.done).length} completed / ${tasks.length} total`;
}
document.getElementById("form").addEventListener("submit",e=>{
 e.preventDefault();
 tasks.push({text:document.getElementById("task").value,done:false});
 e.target.reset();save();
});
function toggle(i){tasks[i].done=!tasks[i].done;save();}
function removeTask(i){tasks.splice(i,1);save();}
function filter(m){mode=m;display();}
display();
