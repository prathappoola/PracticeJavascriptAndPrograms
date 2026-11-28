let row = 5;
 
// ---------- Version 1: nested loops (interview style) ----------
console.log('Version 1: Solid diamond (nested loops)');
 
// Top half: 1 to row
for (let i = 1; i <= row; i++) {
  let pattern = "";
  for (let s = 1; s <= row - i; s++) {
    pattern = pattern + " ";
  }
  for (let j = 1; j <= 2 * i - 1; j++) {
    pattern = pattern + "*";
  }
  console.log(pattern);
}
 
// Bottom half: row - 1 down to 1 (skip the widest row so it is not printed twice)
for (let i = row - 1; i >= 1; i--) {
  let pattern = "";
  for (let s = 1; s <= row - i; s++) {
    pattern = pattern + " ";
  }
  for (let j = 1; j <= 2 * i - 1; j++) {
    pattern = pattern + "*";
  }
  console.log(pattern);
}
 