
const div = document.querySelector('#weightGuide')
const button = document.querySelector('button')

button.addEventListener('click',(e) =>{
    const height= parseInt(document.getElementById('height').value)
    const weight = parseInt(document.getElementById('weight').value)
    const bmi=weight/(height*height);
    if(bmi<=18.6){
        div.innerHTML=`BMI => ${bmi} underweight`
    }
    else if(bmi> 18.6 && bmi<=24.9){
        div.innerHTML=`BMI => ${bmi} normal range`
    }
    else{
        div.innerHTML=`BMI => ${bmi} overweight`
    }
})