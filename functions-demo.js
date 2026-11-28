// function demo
// var scope - global scope/function scope
//let scope - global scope/block scope

let greeting="Everyone";

if(true){
    let greeting="all";
   
}

function PrintHello(){
    console.log("Hello, World!");
}

PrintHello();

function add(a,b){
   return a+b;
   let greeting="Hello";
   
}
  let result=add(5,6);
 console.log("Sum is :" +result);
 console.log(greeting);

// Do not have name function -> anonymous function--

 let sumofNumbers =function(c,d){

    return c+d;

 }


 let sumofNum = (c,d)=> c+d;

 console.log("Sum of numbers is :" +sumofNum(10,2));

