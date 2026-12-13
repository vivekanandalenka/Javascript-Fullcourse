// async function hello(){
//     console.log("hello");
// }
//**we cann't use .then() or .catch() if we use async-await

function api(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
             console.log("weather data");
        resolve(200);  
        },2000);
    });
}

// await api();  //cant waork outside async function
async function getweatherdata() {
    await api(); //1st
    await api();//2nd    
}



//we use async-await in the below promise chain  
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
