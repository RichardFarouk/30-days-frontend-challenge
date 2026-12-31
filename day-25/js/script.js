//Counter
const counter = document.getElementById("counter");
const displayText = document.getElementById("display");
const addBtn = document.getElementById("add");
const subtractBtn = document.getElementById("subtract");
const resetBtn = document.getElementById("reset");

let count = 0;
function addOne() {
    count++;
    displayText.textContent = count;
};

function subtractOne() {
    count--;
    displayText.textContent = count;
};

function reset() {
    count = 0;
    displayText.textContent = count;
};

addBtn.addEventListener("click", addOne);
subtractBtn.addEventListener("click", subtractOne);
resetBtn.addEventListener("click", reset);


//Input Name
const inputName = document.getElementById("name");
const inputDisplayText = document.getElementById("display-text");

inputName.addEventListener("input", function () {
    const previewName = inputName.value.trim();
    inputDisplayText.textContent = `Hello, ${previewName}!`;
});


//Form
const form = document.getElementById("signup-form");
const message = document.getElementById("message");
const fullName = document.getElementById("fullname");
const email = document.getElementById("email");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameValue = fullName.value.trim();
    const emailValue = email.value.trim();

    if (nameValue === "" || !emailValue.includes("@")) {
        message.textContent = "Please enter name and valid email.";
        message.className = "error";
    } else {
        message.textContent = `Thanks, ${nameValue}! You are signed up.`;
        message.className = "success";
        form.reset();
    }
});
