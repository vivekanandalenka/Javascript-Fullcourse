//IIFE(Immidiate Inviked Function Expression) is a function that is called immediatly as soon as it is defined.
// syntax-
// (function(){
// code
// })();

// (()=>{
//   code
// })();

// (()=>{
//     code
// })();

function getdata(dataid){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        console.log("data" , dataid);
        resolve("sucess");
        },2000);
    });
}

//async-await 
async function getalldata() {
    console.log("getting data1.....");
    await getdata(1);
     console.log("getting data2.....");
      await getdata(2);
     console.log("getting data3.....");
    await getdata(3);
     console.log("getting data4.....");
    await getdata(4);
     console.log("getting data5.....");
    await getdata(5);
     console.log("getting data6.....");
    await getdata(6);
    
}

(async function (){
    console.log("getting data1.....");
    await getdata(1);
     console.log("getting data2.....");
      await getdata(2);
     console.log("getting data3.....");
    await getdata(3);
})();
    