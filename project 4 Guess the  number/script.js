const random = parseInt(Math.random()*100 +1);
const hint = document.getElementById('low-high');
const button = document.querySelector('button');
const previous = document.getElementById('previous');
const remain = document.getElementById('Remaining');
const over = document.querySelector('.over');
const newGame = document.querySelector('#start'); 
let count= 10;

button.addEventListener('click',(e) =>{
const num = parseInt(document.getElementById('guessField').value);
count --;
const div = document.createElement('div');
div.textContent = `${num}`;
previous.appendChild(div);
if(random>num){
    hint.innerHTML ="number too small"
}
else if(random<num){
    hint.innerHTML ="number too high"
}
else{
    hint.innerHTML ="number is right"
}
remain.innerHTML=`${count}`
if(count==0){
    button.disabled=true;
    over.innerHTML ='GAME OVER'
    newGame.innerHTML='START NEW GAME'
}
newGame.addEventListener('click',(e) =>{
    window.location.reload();
})

})