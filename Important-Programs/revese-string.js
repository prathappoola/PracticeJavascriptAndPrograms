
/*
  const str = "Playwright";
  const reversed = [...str].reverse().join("");
  console.log(reversed);

*/

function reverseString(str) {
    let result = "";

    for (let i = str.length - 1; i >= 0; i--) {
        result = result+ str[i];
    }

    return result;
}

console.log(reverseString("Prathap")); // Output: "pahtarP"



/*

let str = "Playwright";
let reversed = "";

for (let ch of str) {
    reversed = ch + reversed;
}

console.log(reversed); // Output: "thgiwyalP"

*/