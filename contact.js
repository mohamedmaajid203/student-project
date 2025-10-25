document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let subject = document.getElementById("subject").value;
    let message = document.getElementById("message").value;

    // For demo, we just show an alert message
    document.getElementById("formAlert").textContent = `Thank you, ${name}! Your message has been sent.`;

    // Clear form
    this.reset();
});