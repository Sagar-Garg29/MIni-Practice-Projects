const clock = document.getElementById('clock')
const date = document.createElement('div')
setInterval(()=>{
const obj = new Date();
clock.innerHTML=obj.toLocaleTimeString();
date.textContent = obj.toLocaleDateString();
clock.appendChild(date);
},1000)