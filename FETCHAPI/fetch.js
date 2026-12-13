const URL = "https://www.random.org/integers/?num=1&min=1&max=100&col=1&base=10&format=plain&rnd=new";
const factpara =document.querySelector("#fact");
const btn =document.querySelector("#btn");
// let promise=fetch(URL);
// console.log(promise);

const getfacts =async ()=>{
    console.log("getting data...");
    let response =await fetch(URL); 
    console.log(response);//json format
   let data=await response.json();
//   factpara.innerText= data[2].text;
  factpara.innerText= data;
}; 

//promise chaining
// function getfacts(){
//   fetch(URL)
//   .then((response)=>{
//     return response.json();
//   })
//   .then((data)=>{
//     console.log(data);
//     factpara.innerText=data;
//   })
// }
btn.addEventListener("click",getfacts);