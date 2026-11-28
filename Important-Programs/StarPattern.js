const rows = 5;

for (let i = 1; i <= rows; i++) {
    let pattern = "";

    for (let j = 1; j <= rows - i; j++) {
       pattern += " ";
    }

    for (let j = 1; j <= 2 * i - 1; j++) {
        pattern += "*";
    }

    console.log(pattern);
}