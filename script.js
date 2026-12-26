const arcane = [
  "O Louco",
  "O Mago",
  "A Sacerdotisa",
  "A Imperatriz",
  "O Imperador",
  "O Hierofante",
  "Os Enamorados",
  "O Carro",
  "A Força",
  "O Eremita",
  "A Roda da Fortuna",
  "A Justiça",
  "O Pendurado",
  "A Morte",
  "A Temperança",
  "O Diabo",
  "A Torre",
  "A Estrela",
  "A Lua",
  "O Sol",
  "O Julgamento",
  "O Mundo"]

const arcaneImg = [
    "img/00_Fool.jpg",
    "img/01_Magician.jpg",
    "img/02_High_Priestess.jpg",
    "img/03_Empress.jpg",
    "img/04_Emperor.jpg",
    "img/05_Hierophant.jpg",
    "img/06_Lovers.jpg",
    "img/07_Chariot.jpg",
    "img/08_Strength.jpg",
    "img/09_Hermit.jpg",
    "img/10_Wheel.jpg",
    "img/11_Justice.jpg",
    "img/12_Hanged_Man.jpg",
    "img/13_Death.jpg",
    "img/14_Temperance.jpg",
    "img/15_Devil.jpg",
    "img/16_Tower.jpg",
    "img/17_Star.jpg",
    "img/18_Moon.jpg",
    "img/19_Sun.jpg",
    "img/20_Judgement.jpg",
    "img/21_World.jpg",
]

function calculate(){
    const birthDate = document.getElementById("birth-date");
    const resultText = document.getElementById("result");
    const resultImage = document.getElementById("img-result")

    if (!birthDate.value) return;

    let birthDateSplitted = birthDate.value.replaceAll("-", "").split("")
    let result = 0;
    
    for(let i = 0; i < birthDateSplitted.length; i++){
        result += Number(birthDateSplitted[i])
    }

    if(result >= 22){
        result = Number(String(result).split('').reduce((a, b) => Number(a) + Number(b), 0))
    }

    resultImage.src = `${arcaneImg[result]}`
    resultText.innerText = `Arcano: ${arcane[result]}, Número: ${result}`

}
