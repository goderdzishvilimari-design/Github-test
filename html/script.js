const btn = document.getElementById("btn")
const adviceText = document.getElementById("advice")
const adviceId = document.getElementById("advice-id")

btn.addEventListener("click", getAdvice)

function getAdvice(){

fetch("https://api.adviceslip.com/advice")
.then(response => response.json())
.then(data => {

adviceText.textContent = `"${data.slip.advice}"`
adviceId.textContent = `ADVICE #${data.slip.id}`

})

}