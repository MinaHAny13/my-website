

// Dark Mode
let darkBtn = document.getElementById("darkBtn");

if (darkBtn) {
    darkBtn.onclick = function() {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
    };
}

// Welcome Message
let welcomeBtn = document.getElementById("welcomeBtn");

if (welcomeBtn) {
    welcomeBtn.onclick = function() {
        alert("Welcome to Pixel Duo Studio!");
    };
}

let skillsBtn = document.getElementById("skillsBtn");

if (skillsBtn) {
    skillsBtn.onclick = function() {
        document.getElementById("skillsText").innerHTML =
        "HTML - CSS - JavaScript - C++";
    };
}

let projectBtn = document.getElementById("projectBtn");

if (projectBtn) {
    projectBtn.onclick = function() {
        alert("This project was created using HTML and CSS!");
    };
}

let blogBtn = document.getElementById("blogBtn");

if (blogBtn) {
    blogBtn.onclick = function() {
        document.title = "Welcome to Our Blog";
    };
}
let sendBtn = document.getElementById("sendBtn");

if (sendBtn) {
    sendBtn.onclick = function() {
        alert("Thank you for contacting us!");
    };
}



