//conditional statement
//if statement

//syntax
// if(condition){
//     //code to execute
// }

let age =20 ;
if(age >+18){
    console.log("eligible");
}

//if....else statement

let age1=34;
if (age1 <18){
    console.log("you");
}
else{
    console.log("not you");
}

//else if statement (more than two possible)
let marks=70;
if(marks >=90 && marks <100){
    console.log("gradeA");
}
else if(marks >=80 && marks < 90){
    console.log("gradeB");
}
else if(marks >=70 && marks < 80){
    console.log("gradec");
}
else{
    console.log("faill")
}

//nested if statement
let age44 = 20 ;
let hasid = true ;

if(age44 >= 18){
    if(hasid===true){
        console.log("entry allowed");
    }

}

//ternary operator

let age22 = 20 ;

let result =  age22 >= 18 ? "adult":
"minor" ;
console.log(result);


