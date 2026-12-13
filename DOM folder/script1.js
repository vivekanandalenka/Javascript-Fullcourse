//changing css color with javascript

//these are markdown because we use a css file to change.
// let heading1 =
// document.getElementById("heading");
// heading1.style.color="red";
// heading1.style.fontSize="80px";  
// heading1.style.backgroundColor="black";

            //style.css//
//now we here handle the css file here
let heading1 =
document.getElementById("heading");
// heading1.classList.add("highlight");

//you can also remove a class
// heading.classList.remove("highlight");

//toggle() is very useful , if the class exist --> remove it ,otherwise add it
heading.classList.toggle("highlight");