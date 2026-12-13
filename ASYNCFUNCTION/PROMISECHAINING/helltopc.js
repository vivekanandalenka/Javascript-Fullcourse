function getdata(dataid){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        console.log("data" , dataid);
        resolve("sucess");
        },2000);
    });
}
         



//actual promise chain
console.log("getting data 1.......")
getdata(1)
.then((res)=>{
    console.log("getting data 2.......")
    return getdata(2);
})
.then((res)=>{
    console.log("getting data 3.......")
  return getdata(3);
})
.then((res)=>{
    console.log(res);
});


//promise chaining
// getdata(1).then((res)=>{
//     console.log(res);
// getdata(2).then((res)=>{
//     console.log(res);
// });
// });



//callback hell
// getdata(1 ,()=>{
//     console.log("getting data2...");
//     getdata(2,()=>{
//          console.log("getting data3...");
//         getdata(3 , ()=>{
//               console.log("getting data4...");
//                   getdata(4);
//     });
//   });
// });