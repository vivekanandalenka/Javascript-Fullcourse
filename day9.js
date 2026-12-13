//array  - using [] square bracket u can store any kinds of datatype value

let students = ["vivek" , 234 , true , 72000.00];
console.log(students);
console.log(students[0]);//index

//changing an array element
let fruits = ["mango" , "banana","orange"];
fruits[1] ="apple";
console.log(fruits);

console.log(fruits.length);//check length of an array


//push() adds an element to the end of an array
let fruits2 = ["Apple", "Banana"];
fruits2.push("Mango");
console.log(fruits2);


//pop() removes the last element from array
let fruits3 = ["Apple", "Banana", "Mango"];
fruits3.pop();
console.log(fruits3);

//unshift() adds an element to the begining
let fruits4 = ["Banana", "Mango"];
fruits4.unshift("Apple");
console.log(fruits4);

//shift removes the last element
let fruits5 = ["Apple", "Banana", "Mango"];
fruits5.shift();
console.log(fruits5);


//loop through an array
let fruits6=["apple", "banana" ,"orange" , "coconut"];
for(let i = 0 ; i< fruits6.length ; i++){
    console.log(fruits6[i]);
}



//for...of
let fruits7=["apple", "banana" ,"orange" , "coconut"];
    for(let fruits8 of fruits7){
        console.log(fruits8);
    }

//includes method
let fruits9=["apple", "banana" ,"orange" , "coconut"];
console.log(fruits9.includes("banana")); //it gives true or false


//indexof method
let fruits10 = ["Apple", "Banana", "Mango"];
console.log(fruits10.indexOf("Banana"));


//slice method
let fruits11 = ["Apple", "Banana", "Mango", "Orange"];
let result = fruits11.slice(1, 3);
console.log(result);

//splice method to remove
let fruits12 = ["Apple", "Banana", "Mango"];
fruits12.splice(1, 1);
console.log(fruits12);

//splice method to adding
let fruits13 = ["Apple", "Mango"];
fruits13.splice(1, 0, "Banana");
console.log(fruits13);


//join method
let fruits14 = ["Apple", "Banana", "Mango"];
console.log(fruits14.join(", "));




//array + loop

let marks1 = [89,34,67,88,78];
let sum = 0;

for(let marks2 of marks1 ){
    sum= sum + marks2 ;
}
console.log(sum);


