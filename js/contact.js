const contactForm = document.getElementById("contactForm");
const contactResult = document.getElementById("contactResult");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        contactResult.textContent = "Please fill all fields.";
        contactResult.style.color = "red";
        return;
    }

    localStorage.setItem("contactName", name);
    localStorage.setItem("contactEmail", email);
    localStorage.setItem("contactMessage", message);

    contactForm.reset();

    contactResult.textContent =
        "Thank you! Your feedback has been saved.";

    contactResult.style.backgroundColor = "#d1fae5";
    contactResult.style.color = "#065f46";
    contactResult.style.padding = "15px";
    contactResult.style.borderRadius = "8px";
    contactResult.style.marginTop = "15px";
});

contactForm.addEventListener("reset", function () {
    contactResult.textContent = "";
    contactResult.style.backgroundColor = "transparent";
    contactResult.style.padding = "0";
});