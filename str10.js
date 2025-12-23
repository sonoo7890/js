//Check if a string is palindrome.
let str = prompt("Enter string");
let rev = "";

for (let i = str.length - 1; i >= 0; i--) {
    rev += str[i];
}

if (str === rev) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}
