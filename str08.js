//Take a string and count number of vowels
let str = prompt("Enter a string:");
let vowels = "aeiouAEIOU";
let count = 0;

for (let ch of str) {
    if (vowels.includes(ch)) {
        count++;
    }
}

console.log("Vowels:", count);
