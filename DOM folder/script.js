// console.log(document);
let heading =
document.getElementById("heading");
console.log(heading);
 heading.innerText = "hello abhi";
// heading.textContent = "hello abhi"; //you can also change in this type

let message1 =
document.getElementById("message");
console.log(message1);
message1.textContent = "welcome to javascript.";

let box1 =
document.getElementById("box");
box1.innerHTML="<h2>hello</h2>";//it shows bold but shows in heading tag
box1.innerHTML="<b>hello</b>", //usually same but it display in bold but like text


let button=
document.getElementById("btn");
console.log(button);
button.innerText ="submit";

// queryselector()   [it returns the first matching element.]
let heading1=
document.querySelector(".title");

//queryselectorAll()   [it returns the all matching element.]
// let paragraph =
// document.querySelectorAll(".text");
// console.log(paragraph);

//you  can loop through them
paragraph.forEach(function(paragraph1){
    console.log(paragraph1.textContent); 
});