

let str = "Playwright Automation Testing";
let count = {};
for (let ch of str) {
  count[ch] = (count[ch] || 0) + 1;
}
console.log(count);


for (let ch in count) {
  
  if (count[ch] > 1) {
    console.log(ch, ":", count[ch]);
  }
}




/*
let str = "Sunday Monday Tuesday Friday ";
let count = 0;
let value = str.indexOf("d");
while (value !== -1) {
  count++;
  value = str.indexOf("d", value + 1);
}

console.log("Count of 'd' in the string: " + count);

*/