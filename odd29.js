// Create arrray from 1-10 and print only odd numbers
let arr = [];

for (let i = 1; i <= 10; i++) {
    arr.push(i);
}

for (let num of arr) {
    if (num % 2 !== 0) {
        console.log(num);
    }
}
