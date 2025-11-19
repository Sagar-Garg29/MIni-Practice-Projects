const button=document.querySelectorAll(".button");
const body = document.querySelector("body");
button.forEach((buttons) =>{
    buttons.addEventListener(('click'),(e)=>{
        if(body.style.backgroundColor === e.target.id){
          body.style.backgroundColor = 'white';  
        }
        else{
            body.style.backgroundColor = e.target.id;
        }
    })
})