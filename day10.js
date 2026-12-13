//function 
//syntax
// function functionname(){
//     //code
// }

function greet(){
    console.log("hello");
}
greet();

//without parameter
function calculatesum(){
    let a =10 ;
    let b = 20 ;

    console .log(a + b);
}
calculatesum()

//with parameter
function calculatessum(name){
    console.log("hello"+ name )
}
calculatessum("vivek");


//multiple parameter
function add(a ,b){
    console.log(a + b);
}
add(20 ,20);

//return sends a value back from the function
function add(a,b){
    return a + b ;
}
let result = add(103 ,20);
console.log(result);
//you can use return value later but console.log value cant use after function
console.log(result * 2 );

//function for odd / even
function checkevenorodd(num){
    if(num %2 == 0 ){
        return "even" ;
    }
    else {
        return "odd" ;
    }
}
console.log(checkevenorodd(7));

//function expression 
//a function also can store inside a variable
let greet1 = function(){
    console.log("hello");
}
greet1();



//arrow function
// function add1(a,b){
//     console.log(a+b);
// }
// add1(4,5);

//we can write the above function using arrow function

let add2 =(a,b)=>{
    return a+b;
}

console.log(add2(3,60));

//you can make it shorter
let add3=(a,b)=> a+b ;
console.log(add3(4,6));


//arrow function with one parameter

let square = number => number * number
console.log(square(7));

//default meter
function greet3(name45 ="guest"){
    console.log("hello"  + name45);
}
greet3("vivek");
greet3(); //if u  dont pass parameter the it bydefault display "hello guest"


//callback function
//A callback function is a functrion passed to another function

function greet4(name , callback){
    console.log("hello" , name);
    callback();
}
    
    function goodbye(){
        console.log("hello");
    }
    function nishi(){
        console.log("nishi");
    }
greet4("vivek" , goodbye , nishi);


//scope
//scope where variable can be acessed
function test(){
        let message="hello";
         console.log(message);

}
test();

// it display error
// function test(){
//         let message="hello";
//        }
//   console.log(message);

//global scope
let name4 = "nishi" ;
function greett(){
    console.log(name4);
}
greett();

//local scope
function greettt(){
    let message ="hello , vivek";
    console.log(message);
}
greettt()