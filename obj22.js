// check if a  property & quote,email,quote,exits in an object
let person = {
    name: "Adarsh",
    age: 20,
    city: "Bhopal"
};

if ("email" in person) {
    console.log("Email exists");
} else {
    console.log("Email does not exist");
}
