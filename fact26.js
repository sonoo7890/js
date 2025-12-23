// Take a number and find factorial

let num = Number(prompt("Enter number"));
let fact = 1;

for (let i = 1; i <= num; i++) {
    fact = fact * i;
}

console.log(fact);
