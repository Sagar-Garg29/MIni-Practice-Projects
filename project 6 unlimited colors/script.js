const start = document.getElementById('start')
const stop = document.getElementById('stop')
const heading = document.querySelector('h1')
const body = document.querySelector('body')

function randomColor() {
    const letter = "0123456789ABCDEF"
    let color = '#'
    for (i = 0; i < 6; i++) {
        color += letter[Math.floor(Math.random() * 16)]
    }
    return color
}
let intervelId;
start.addEventListener('click', (e) => {
    heading.innerHTML = "Click stop Button to stop the color changing"
    if (intervelId == null) {
        intervelId=setInterval(() => {
            body.style.backgroundColor = randomColor();
        }, 1000)
    }
})
stop.addEventListener('click', (e) => {
    clearInterval(intervelId)
    intervelId = null
    heading.innerHTML = "click the start button to change the colour of the background"
})