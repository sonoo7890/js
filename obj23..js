//Count number of keys in an object
let person = {
    name: "Aarti",
    age: 20,
    city: "indore"
};

let count = 0;

for (let key in person) {
    count++;
}

console.log(count);
