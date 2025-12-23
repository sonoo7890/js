//Take a number and find the sum of numbers from 1 to that number

let num = Number(prompt("Enter a number:"));
let sum = 0;

for (let i = 1; i <= num; i++) {
    sum = sum + i;
}
console.log(sum);

//alert("Sum from 1 to " + num + " is: " + sum);
