// function add(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sumcallback){
//     sumcallback(a,b);
// }
// calculator(1,4,add);



//we can pass the function direct

function calculator(a,b,sumcallback){
    sumcallback(a,b);
}
calculator(1,4, (a,b) =>{
    console.log(a+b);
});

