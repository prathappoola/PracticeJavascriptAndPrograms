let a = 10 , b= 20; // Global variable

function num(){
    let c = 30; // Local variable
    console.log("Inside the function: "+c); // 30

}

num();
console.log("Outside the function: "+a); // 10
console.log("Outside the function: "+b); // 20
console.log("Outside the function: "+c); // This will give an error because c is a local variable and cannot be accessed outside the function.
