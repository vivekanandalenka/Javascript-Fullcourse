// function getdata (dataid){
//     console.log("data" ,dataid);
// }

//we want to set "settimeout" here
function getdata(dataid,getnextdata){
    setTimeout(()=>{
        console.log("data" , dataid);
        if(getnextdata){
        getnextdata();
        }
    },2000);
}
// getdata(1);
// getdata(2);
// getdata(3); 

getdata(1 ,()=>{
    console.log("getting data2...");
    getdata(2,()=>{
         console.log("getting data3...");
        getdata(3 , ()=>{
              console.log("getting data4...");
                  getdata(4);
    });
  });
});