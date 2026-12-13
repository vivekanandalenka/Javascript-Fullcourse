//string and its method

let name ="vivek";
console.log(name[0]);
console.log(name[1]);
console.log(name.length);
console.log(name[name.length - 1]) ;//show the length of the variable

console.log(name.toUpperCase());//change the variable in to capital letter
console.log(name.toLowerCase());//change the variable in to small letter

let name1 = "               nishi kanta lenka"
console.log(name1.trim()); //remove unnecessary space from begining and ending

let text = "javascript";
console.log(text.slice(4));//start at index number[4]  and u can also negative number to calculate index

let  text1 = " i am learning javscript";
console.log(text.includes("javascript")); //checks whether a part of string is present in the main string or not 
console.log(text1.includes("fgh"));

let text2="abhisek";
console.log(text2.startsWith("abhi"));//check whether a string is startwith something or not.. it gives true or fa;se
console.log(text2.endsWith("sek")); //check whether a string is endswith a something or not ..it gives truw=e or false


let text3 = "i like java";
let result=text3.replace("java" , "javascript");//replace a part od string
console.log(result); 

let fruits ="apple , banana , orange" ;
let result1 = fruits.split(","); //converts a string in to an array
console.log(result1);

let firstname="vivekananda" ;
let lastname ="lenka";

let name22 = (firstname + " " + lastname)  // concatination two string using "+" symbol
console.log(name22);

// let name33 ="vivek";
// let age33 = 45;
//  console.log('my name is ${name33} and i am ${age33} years old.'); ///template litterals use backticks