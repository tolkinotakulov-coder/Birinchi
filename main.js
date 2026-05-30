// 1 - random son
let random = Math.floor(Math.random() * 101);
document.getElementById("randomNum").innerHTML = random;

// 2 - prompt rang
function changeColor(){
  let color = prompt("Rang kiriting:");
  if(color){
    document.getElementById("promptBox").style.background = color;
  }
}

// 3 - kvadrat aylantirish
function makeCircle(){
  document.getElementById("square").classList.toggle("circle");
}