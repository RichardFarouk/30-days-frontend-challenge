function greet (name = "friend") {
    return `Hello, ${name}!`;
}


function add(a, b) {
    return a + b;
}

let total = add(5,5);


function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}


const isAdult = (age) => age >= 18;

/*function isAdult(age) {
    if (age => 18) {
        return "You're an adult";
    } else if (age <= 18) {
        return "You're not an adult";
    }
}
*/
console.log(greet("James"));
//console.log(total);
//console.log(add(220, 83));
//console.log(isAdult(27));
console.log(calculateDiscount(365700, 15));
console.log(isAdult(17));