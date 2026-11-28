let numbers=[5, 3, 8, 1, 4,10];
let largest=numbers[0];

for(let num of numbers)
    
    {
       if(num>largest)
       {
        largest=num;
        
         }
    }
    console.log("The largest element in the array is: " + largest);