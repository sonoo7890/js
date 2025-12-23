//Count even numbers in an array
let arr = [1, 2, 4, 7, 8, 10];
let count = 0;

for (let num of arr) {
    if (num % 2 === 0) {
        count++;
    }
}

console.log("Even count:", count);
