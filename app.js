const menuIcon = document.querySelector(".menu-icon");
const sidebar = document.querySelector(".sidebar");
const closeIcon = document.querySelector(".close-icon");

menuIcon.addEventListener("click", () => {
    sidebar.classList.remove("close-sidebar");
    sidebar.classList.add("open-sidebar");
});

closeIcon.addEventListener("click", () => {
    sidebar.classList.remove("open-sidebar");
    sidebar.classList.add("close-sidebar");
});

// contact form handler
const form = document.getElementById("contact-form");
const status = document.getElementById("status");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
        .then(() => {
            status.textContent = "✅ Email sent successfully!";
            status.style.color = "lightgreen";
            form.reset();
        }, (error) => {
            status.textContent = "❌ Failed to send email. Try again later.";
            status.style.color = "red";
            console.error("EmailJS Error:", error);
        });
});
