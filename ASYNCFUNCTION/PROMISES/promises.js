// let promise =new Promise((resolve ,reject)=>{
//     console.log("i am a promise.");
//     // resolve(123);
//     // resolve("sucess");
//     reject("some error occured");
// });


// function getdata(dataid ,getnextdata){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data" ,dataid);
//             resolve("sucess");
//             // reject("error occured");
//             if(getnextdata){
//                 getnextdata();
//             }
//         },5000);
//     });
// }




//using .then() & .catch()
const getpromise =()=>{
   return new Promise((resolve ,reject)=>{
    console.log("i am a promise");
    resolve("sucess");
    // reject("network error");
   });
};

let promise= getpromise();
promise.then((res)=>{
    console.log("promise fullfilled.", res);
});

promise.catch((err)=>{
    console.log("rejected",err);
});