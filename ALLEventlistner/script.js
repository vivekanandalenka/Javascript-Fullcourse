// //CLICK EVENT
// //click()
// let button1 =
// document.getElementById("btn");

// button1.addEventListener("click",()=>{
//    console.log("clicked.")
// });
// //dblckick()
// let button2 =
// document.getElementById("btn");

// button2.addEventListener("dblclick",()=>{
//    console.log("double clicked.")
// });

// //mouseover()
// let box1 =
// document.getElementById("box");
// box1.style.backgroundColor="red";
// box1.style.height="100px";
// box1.style.width="100px";

// box1.addEventListener("mouseover",()=>{
//    console.log("mouse inside the box.")
// });

// //mouseout
// let box2 =
// document.getElementById("box");
// box2.style.backgroundColor="red";
// box2.style.height="100px";
// box2.style.width="100px";

// box2.addEventListener("mouseout",()=>{
//    console.log("mouse outside the box.")
// });


// //KEYBOARD EVENT
// //keydown
// document.addEventListener("keydown",()=>{
//     console.log("key pressed");
// });

// //keyup
// document.addEventListener("keyup",()=>{
//     console.log("key released");
// });

// //finding which key was pressed
// document.addEventListener("keydown",(evt)=>{
//     console.log("key is pressed");
//     console.log(evt.key);
// });


//INPUT EVENT
// let nameinput=
// document.getElementById("name");
// let output1 =
// document.getElementById("output");

// nameinput.addEventListener("input",()=>{
//     output1.textContent=nameinput.value;
    
// });

// //.value
// let userinput=
// document.getElementById("name");
// console.log(userinput.value);


//CHANGE EVENT
let city1=
document.getElementById("city");
city1.addEventListener("change",()=>{
console.log(city1.value);
});

//FORM SUBMIT EVENT
let myform1=
document.getElementById("myform");
myform1.addEventListener("submit",(e)=>{
    e.preventDefault(); //donot perform the prevent value
 console.log("form submitted");
});


