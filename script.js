// Select the buttons and form from the HTML page
const themeButton = document.getElementById("themeButton");
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const formMessage = document.getElementById("formMessage");
const backToTop = document.getElementById("backToTop");

// Dark Light Mode
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    }else {
        themeButton.textContent = "Dark Mode";
    }
});

// Contact Form Email Validation
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    emailError.textContent = "";
    formMessage.textContent = "";
    if (email === "") {
        emailError.textContent = "Please enter your email address.";
        emailInput.focus(); } 
    else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        emailInput.focus();
    }else if (!contactForm.checkValidity()) {
        formMessage.textContent = "Please fill in all the required fields.";
        formMessage.style.color = "#dc2626";
        contactForm.reportValidity();
    }else {
        formMessage.textContent = "Form details are valid!";
        formMessage.style.color = "#16a34a";
        contactForm.reset();}
});

// Clear email error when user starts typing
emailInput.addEventListener("input", function () {
    emailError.textContent = "";
    formMessage.textContent = "";
});

// 3. Back To Top Button
window.addEventListener("scroll", function () {
    if (window.scrollY > 250) {
        backToTop.classList.add("show");
    } 
    else {
       backToTop.classList.remove("show");
}
});

// Scroll to the top when button is clicked
backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});