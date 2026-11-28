//let marks=array(90,80,70,60,50);

var Newmarks= [90,80,70,60,50];

/*

Subarray = Newmarks.splice(2,4);
console.log(Subarray); 

console.log(Newmarks[2]);
Newmarks[3]=100;
console.log(Newmarks); // [90,80,70,100,50]
console.log(Newmarks.length); // 5
Newmarks.push(40);
console.log(Newmarks); // [90,80,70,100,50,40]
Newmarks.pop();
console.log(Newmarks); // [90,80,70,100,50]    
Newmarks.unshift(20);
console.log(Newmarks); // [20,90,80,70,100,50]
console.log(Newmarks.indexOf(100)); // 4
Newmarks.splice(2,1); // remove 1 element from index 2
console.log(Newmarks); // [20,90,70,100,50]
console.log(Newmarks.includes(120)); // false 

*/

//print all elements of array using for loop
for(let i=0;i<Newmarks.length;i++)
{
    console.log(Newmarks[i]);
}

//sum of all elements of array
let sum=0; 
for(let i=0;i<Newmarks.length;i++)
{
    sum=sum + Newmarks[i];
}
console.log("sum: " + sum);


// sum of elements using reduce method
let sum2 = Newmarks.reduce((acc, curr) => acc + curr, 0);
console.log("sum2: " + sum2);

//multiplication of all elements of array
let mul=1; 
for(let i=0;i<Newmarks.length;i++)
{
    mul=mul * Newmarks[i];
}
console.log("mul: " + mul);

// multiplication of elements using reduce method
let mul2 = Newmarks.reduce((acc, curr) => acc * curr, 1);
console.log("mul2: " + mul2);

//Create a annary 
var numbers = [10, 12, 13, 14, 15,16];
let evenNum=[];

for(let i=0;i<numbers.length;i++)
{
    if(numbers[i]%2==0)
    {
        evenNum.push(numbers[i]);
    }
    
}
console.log("Even numbers: " + evenNum);


var numbers2 = [10, 12, 13, 14, 15,16 , 18, 20, 22, 24, 26, 28, 30];
let evenNum2 = numbers2.filter(num => num % 2 === 0);
console.log("Even numbers using filter: " + evenNum2);

//map 

var numbers3 = [10, 12, 13, 14, 15,16];
let squareNum = numbers3.map(num => num * num);
console.log("Square of numbers using map: " + squareNum);


var numbers4 = [10,12,13,14,15,16]
let MapResult = numbers4.map(num=>num*3)
console.log("Mul of 3 values are :" +MapResult)
var sumAndMul=MapResult.reduce((acc,curr)=>acc+curr,0)
console.log("Sum of all values are :" +sumAndMul)


var numbers5 = [2,4,6,8,10]
let CUBIC = numbers5.map(num=>num*num*num)
console.log("Cube of numbers are :" +CUBIC)

var arr = [2,4,6,8,10]
let chainResult=arr.filter(num=>num%3==0).map(num=>num*4).reduce((acc,sum)=>acc+sum,0);
console.log("Chain Result is :" +chainResult)

var fruits = ["apple", "date", "cherry", "banana", "elderberry"];
let filteredFruits = fruits.filter(fruit => fruit.includes("a"));
console.log("Fruits containing 'a': " + filteredFruits);

//sort the array of fruits in alphabetical order
var fruits2 = ["apple", "date", "cherry", "banana", "elderberry"];
fruits2.sort();
console.log("Sorted fruits: " + fruits2);// apple, banana, cherry, date, elderberry

var numbers6 = [10, 5, 8, 3, 12];
//sort the array of numbers in ascending order
numbers6.sort((a, b) => a - b);
console.log("Sorted numbers in ascending order: " + numbers6); // 3, 5, 8, 10, 12

var numbers7 = [10, 5, 8, 3, 12];
//sort the array of numbers in descending order
numbers7.sort((a, b) => b - a);
console.log("Sorted numbers in descending order: " + numbers7); // 12, 10, 8, 5, 3  

