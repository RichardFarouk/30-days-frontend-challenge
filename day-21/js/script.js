//Voting Checker
const age = Number(prompt("Enter uour age"));

if (age >= 18) {
    console.log("You can vote.")
} else {
    console.log("You can't vote.")
}


//Grade Program
const score = 70;

if (score >= 85) {
    console.log("Grade A")
} else if (score >= 70) {
    console.log("Grade B")
} else if (score >= 55) {
    console.log("grade C")
}  else if (score >= 40) {
    console.log("Grade D")
} else {
    console.log("Grade F, Keep Triying")
}