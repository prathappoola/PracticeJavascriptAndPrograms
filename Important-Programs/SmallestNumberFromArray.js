let numbers = [10, 90, 20, 60, 70];

let smallest = numbers[0];

for (let num of numbers) {

    if (num < smallest) {

        smallest = num;
    }

}

console.log("The smallest number:" + smallest)