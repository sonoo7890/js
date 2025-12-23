// Find the largest number in an array
let arr = [5, 12, 8, 20, 3];
let max = arr[0];

for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }
}

console.log("Largest:", max);
