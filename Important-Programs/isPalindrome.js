/*

function isPalindrome(str) {
    const reversedStr = str.split("").reverse().join("");
    return str === reversedStr;
}   

console.log(isPalindrome("madam")); // Output: true
console.log(isPalindrome("hello")); // Output: false

*/

let string="Madam"
let str=string.toLocaleLowerCase()
let Reversed=[]

for(let i=str.length-1;i>=0;i--){

    Reversed=Reversed+str[i]
    
}

console.log(str === Reversed ? "pailndrome": "not a pailndrome")


 