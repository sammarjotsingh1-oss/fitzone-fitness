document.getElementById("membershipForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("fullname").value;
    let plan = document.getElementById("plan").value;
    let message = document.getElementById("message");

    if (plan === "monthly") {
        message.textContent = "Thank you, " + name + "! You selected the monthly plan.";
    } else if (plan === "quarterly") {
        message.textContent = "Thank you, " + name + "! You selected the quarterly plan.";
    } else {
        message.textContent = "Thank you, " + name + "! You selected the yearly plan.";
    }

    message.style.color = "#43a047";
});