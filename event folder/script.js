
let btn1 =
document.getElementById("1");
btn1.onclick = ()=>{
    console.log("button was clicked.");
    let a =90;
    a++;
    console.log(a);
};
let btn2 =
document.getElementById("1");
btn2.onclick = (e)=>{
    console.log(e);
     console.log(typeof(e));
      console.log(e.type);
      console.log(e.target);
      console.log(e.clickX,e.clientY);
    console.log("button clicked.");
};


let div1 =
document.querySelector("div");
div1.onmouseover=(e)=>{
    console.log(e);
    console.log("you are inside in box");
    let b =34;
    b++;
    console.log(b);
    
};



