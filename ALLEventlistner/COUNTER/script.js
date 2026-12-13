let count=0;

let countdisplay=
document.getElementById("count");
let increasebutton=
document.getElementById("increase");
let decreasebutton=
document.getElementById("decrease");

increasebutton.addEventListener("click",()=>{
    count++;
    countdisplay.textContent=count;

});

decreasebutton.addEventListener("click",()=>{
    count--;
    countdisplay.textContent=count;

});