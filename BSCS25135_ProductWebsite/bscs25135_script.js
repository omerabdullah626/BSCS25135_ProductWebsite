window.onload = function () {
if (window.location.pathname.endsWith("bscs25135_home.html")) {
alert("Welcome to The Coffee Shop!");
}

let yearSpan = document.getElementById("year");
if (yearSpan) {
let currentYear = new Date().getFullYear();
yearSpan.textContent = currentYear;
}
};


function checkStock(product) {
if (product === "latte") {
alert(product + " is Not in Stock");
} else{
alert(product + " is In Stock");
}
}

let form = document.getElementById('myform');

form.addEventListener('submit', (e) => {
let email = document.getElementById('email').value;
let contact = document.getElementById('contact').value;

if (email === '' || contact === '') {
e.preventDefault();
alert('Please enter both email and contact number');
}
});



function sendMessage() {
let inputField = document.getElementById("user-input");
let input = inputField.value.toLowerCase();
let chatLog = document.getElementById("chat-log");

if (input.trim() === "") return;


let userMsg = document.createElement("p");
userMsg.textContent = "You: " + input;
chatLog.appendChild(userMsg);


let botMsg = document.createElement("p");
botMsg.textContent = "Bot: " + getBotResponse(input);
chatLog.appendChild(botMsg);


chatLog.scrollTop = chatLog.scrollHeight;


inputField.value = "";
}

function getBotResponse(input) {
if (input.includes("hello") || input.includes("hi")) {
return "Hello there! How can I help you today?";
} else if (input.includes("how are you")) {
return "I'm just a bot, but I'm doing great! Thanks for asking.";
} else if (input.includes("bye")) {
return "Goodbye! Have a great day ";
} else if (input.includes("your name")) {
return "I'm your friendly chatbot ";
} else {
return "Sorry, I didn't understand that.";
}
}
