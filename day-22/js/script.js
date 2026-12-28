//array
let hobbies = [
    "Football",
    "Basketball",
    "Video Games",
    "Reading",
    "Coding"
]

hobbies.push("Table Tennis");

console.log(hobbies[0]);
console.log(hobbies.length);
console.log(hobbies);

hobbies.pop();
console.log(hobbies);

hobbies.splice(0, 1);
console.log(hobbies);

hobbies[1] = "Painting";
console.log(hobbies);

//for loop
for (i = 1; i <= 10; i++) {
    console.log(i);
}

//times table
const number = 7;

for (let i = 1; i <= 12; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}

//for of
for (const hobby of hobbies) {
    console.log("I enjoy " + hobby);
}

//while loop
let count = 5;

while (count > 0) {
    console.log(count);
    count--;
}
console.log("Go!");

//loop addition
const numbers = [1, 2, 3, 43, 53, 8, 9, 76, 34, 32, 77, 7, 12, 49];
let total = 0;

for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
}

console.log(total);