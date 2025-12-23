//Check if a number exists in an array
let arr = [10, 20, 30, 40];
let find = 30;
let found = false;

for (let num of arr) {
    if (num === find) {
        found = true;
        break;
    }
}

console.log(found ? "Found" : "Not Found");

