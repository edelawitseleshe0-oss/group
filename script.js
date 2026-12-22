// ==================================
// 1. WELCOME MESSAGE
// ==================================

window.addEventListener("load", function () {

    console.log("Welcome to my Personal Portfolio!");

});


// ==================================
// 2. NAVIGATION MENU
// ==================================

const navigationLinks = document.querySelectorAll("nav ul li a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        console.log("You clicked: " + link.textContent);

    });

});


// ==================================
// 3. BUTTON INTERACTION
// ==================================

const discoverButton = document.querySelector("#home a");

discoverButton.addEventListener("click", function () {

    alert("Welcome! Thank you for visiting my portfolio.");

});


// ==================================
// 4. FOOTER YEAR
// ==================================

const footer = document.querySelector("footer p");

footer.innerHTML =
    "Copyright &copy; " +
    new Date().getFullYear() +
    " My Personal Portfolio. All Rights Reserved.";


// ==================================
// 5. CONTACT MESSAGE
// ==================================

console.log("My portfolio website is working successfully!");
// ==================================
// 6. CONTACT FORM
// ==================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const response = document.getElementById("formResponse");

    response.textContent =
        "Thank you, " + name +
        "! Your message has been received.";

    contactForm.reset();

});