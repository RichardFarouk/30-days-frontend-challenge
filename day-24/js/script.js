const body = document.querySelector("body");
const heading = document.querySelector("h1");
const paragraph = document.querySelector("p")
const list = document.querySelector("ul");
const item = document.createElement("li");
const image = document.querySelector("img");
const button = document.querySelector("button");

heading.style.color = "teal";
heading.classList.add("highlight");

heading.classList.toggle("highlight");
//heading.classList.remove("highlight");

item.textContent = "Push ups";
list.append(item);

image.src = "atlete.jpeg";

button.addEventListener("click", function () {
    body.style.color = "blue";
    heading.textContent = "TRAINING IN ACTION";
    paragraph.textContent = "One-on-one personalized programs tailored to your specificc fitness goals.";
    heading.style.color = "brown";
})