//Count how many times letter 'a' appears in a string
let str = prompt("Enter string");
let count = 0;

for (let ch of str) {
    if (ch === "a" || ch === "A") {
        count++;
    }
}

console.log(count);
