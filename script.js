let count = 0; //variable count initial value 0
let numberEl = document.getElementById("number");
//select element which id is number

function increase() {
  count++;
  numberEl.textContent = count; //
  
}

function decrease() {
    if(count>0){
  count--;
  numberEl.textContent = count;
    }
}

