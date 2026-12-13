//object in javascript 
//An object is used to store related information in key-value pairs.
//object can store different datatype
let student = {
    name :"vivek",
    age : 20 ,
    course : "btech",
    marks : 85
}
console.log(student);
console.log(student.name); //dot notation
console.log(student["age"]); // bracket notation

student.city = "bbsr";//adding a new property
console.log(student);

delete student.course;
console.log(student);//deleting a property

//object with a function-method
let student1 = {
    name : "vivek" ,
    age:12 ,
greet : function(){
    console.log("hello");
}
};
student1.greet();


//this keyword
let student2={
    name:"nishi",
    age: 20 ,
    

greet:function(){
    console.log("hello \t" + this.name +"\t age is:" +this.age) ;
}
    };
    student2.greet();

    //another this keyword
let student3 = {
   name : "vivek123",
   age:32 ,
   course:"btech" ,   


showInfo: function(){
 console.log("name:" + this.name);
 console.log("age is:" + this.age);
  console.log("course is:" + this.age);
}
};
student3.showInfo();


//nested object
let student4 = {
    name : "abhi",
    age: 20,
    adress:{
        city:"bbsr",
        zip :567890
        }
};
console.log(student4.adress.city);

//array of object
//you can have multiple objects inside an array
let student5=[
    {
   name :"vivekanada",
   age : 20
    },
    {
    name : "nishikanta",
    age:21
    },
    {
    name:"abhisek",
    age:23
    }
];
console.log(student5);
console.log(student5[0]);
console.log(student5[0].name);

//loop through an array of objects

let student6 =[
     {
   name :"vivekanada",
   age : 20
    },
    {
    name : "nishikanta",
    age:21
    },
    {
    name:"abhisek",
    age:23
    }
];

for(let student6 of student5){
    console.log(student6);
}

//object.keys (it is used to show the all keys of object)
 let student7={
   name :"vivekanada",
   age : 20,
 city:"btech" 
 };
console.log(Object.keys(student7)); //it shows the keys of object 
console.log(Object.values(student7)); //it shows the values of the object 



//real example of student object
let students1 = {
    name : "vivek",
    age :20 ,
    marks:80,

 checkresult : function(){
    if(this.marks >= 60){
        console.log("you pass");
    }
    else{
        console.log("fail"); 
    }
    }
};
(students1.checkresult());

//map method(alternate)
let obj=[{name:"vivek",age:18},{name:"abhi",age:18},{name:"nishi",age:18}]

obj.map(function(elem){
    console.log(elem);

})