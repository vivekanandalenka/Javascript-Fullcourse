//loop statement
//syntax

// for(initialixation , condition){
//              //code
// }

//print 1 to 5
for(let i= 1 ; i<=5 ; i++){ 
    console.log(i);
}
//print 10 to 9
for(let i = 10 ; i>=1 ; i--){
    console .log(i);
}
//print odd number
for(let i =1 ; i<=10 ; i+=2){
    console.log(i);
}

//print sum of 10 numbers
let sum =0;
for(let i = 1 ; i<=10 ; i++){
    sum = sum+ i ;
}
    console.log(sum);


//while loop
//syntax
// initilization
// while(condition{
//     //code
//     //increment or decrement
// })


//print 1 to 5
let i =1;
while(i<=5){
    console.log(i);
    i++ ;
}

//do while loop
//syntax
// initilization
// do{
//     //code
//     increment or decrement
// }
//     while(condition)

let a= 1 ;
do{
    console.log(a);
    a++;
}
while(a<=7);

//breakstatement
for( let i =1 ; i<= 10 ; i++){
    if(i== 3){
        break ; 
    }
    console.log(i);
}

//continue statement
for( let i =1 ; i<= 10 ; i++){
    if(i== 3){
        continue ; 
    }
    console.log(i);
}


//star pattern pending..............