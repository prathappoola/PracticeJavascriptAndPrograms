// function sum(a,b){
//     return a+b;
// }

// console.log(sum(5,6));

// Arrow function

const sumArrow=(a,b)=>a+b;
console.log(sumArrow(5,5));


// function sayhello(){
//     console.log("Hello, World!");
// }

// sayhello();

// Arrow function

// const sayhello = () =>console.log("Hello, Parthap!");
// sayhello();


function greet(name){
    console.log("Hello, "+name);
}   

greet("Prathap");

// Arrow function

const greetArrow=(name)=>console.log("Hello, "+name);
greetArrow("Poola");


// function DoubleTheNumber(num){
//     return num+num2;
// }

// console.log(DoubleTheNumber(5));

// Arrow function   

const DoubleTheNumberArrow = (num) => num+num;
console.log(DoubleTheNumberArrow(30));


// function AddNumbers(a,b){
//     let c = a+b;
//     return c;
// }

// console.log(AddNumbers(100,100));

// Arrow function

const addNumberArrow = (a,b) => {
    let c = a+b;
    return c;
}
console.log(addNumberArrow(300,100));
