//Take a string and print its length(without using .length)
let str = prompt("Enter a string:");
let count = 0;

for (let ch of str) {
    count++;
}

console.log("Length:", count);
