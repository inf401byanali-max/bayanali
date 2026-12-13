const form = document.getElementById("contactForm");
const msg = document.getElementById("formMessage");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    
    const userName = document.getElementById("name").value;
    
    msg.textContent = "Thank you, " + userName + "! Your booking request has been received.";
    msg.style.color = "green";
    msg.style.fontWeight = "bold";
    msg.style.marginTop = "15px";
    
    form.reset();
});