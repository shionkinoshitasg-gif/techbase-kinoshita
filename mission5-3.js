

function omikujishow(){
  var array = ['大吉','中吉','小吉']

  var number1 = Math.random()
  var number2 = number1 * 3
  var number = Math.floor(number2)
  var text = array[number]


var object = document.getElementById("mikuzi");


const obj = document.getElementById('mikuji');
function omikujiDraw() {
  obj.innerText = 'もう一度おみくじを引く';
  obj.style.color = 'red';
}
 
button.addEventListener('click', omikujiDraw);

object.innerText = text; 
}

