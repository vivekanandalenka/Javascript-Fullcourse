//using createelement() ,we can create a new html element in javascript
let parag =
document.createElement("p"); //we create a element "p" , but it doesnot show on page we can add text
parag.innerText="hello javascript";
// document.body.appendChild(parag);


//you can also create like this
let contain1 =
document.getElementById("container");
contain1.appendChild(parag);

//you can remove an element
let vivek=
document.getElementById("vivek");
vivek.remove();