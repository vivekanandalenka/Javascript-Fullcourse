const { age5 } = require("./age5");

let age ="20";
console.log(typeof(age));
age=Number(age);
console.log(typeof(age));

let a="234" ;
let b="123";
console.log(Number(a)+ Number(b));

let x ="25";
console.log(parseInt(x));

let z ="25px";
console.log(Number(z)); //it cannot covert in to integer if the valu is number with string , it gives Nan

let z1 ="25px";
console.log(parseInt(z1));//it convert in to integer 

console.log(age5);



// //taking input from  user
// let name = prompt("enter your name:");
// console.log(name);
