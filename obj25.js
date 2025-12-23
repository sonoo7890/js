// Loop through object and print key:value.
let person = {
    name: "Adarsh",
    age: 20,
    city: "Bhopal"
};

for (let key in person) {
    console.log(key + " : " + person[key]);
}
