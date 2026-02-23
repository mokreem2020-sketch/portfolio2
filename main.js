// GPA Calculator
function calculateGPA() {

    let mark1 = parseFloat(document.getElementById("mark1").value);
    let mark2 = parseFloat(document.getElementById("mark2").value);
    let mark3 = parseFloat(document.getElementById("mark3").value);

    if (isNaN(mark1) || isNaN(mark2) || isNaN(mark3)) {
        document.getElementById("result").innerText = "Please enter all marks.";
        return;
    }

    let average = (mark1 + mark2 + mark3) / 3;

    let classification = "";

    if (average >= 80) {
        classification = "First Class";
    } else if (average >= 70) {
        classification = "Second Class Upper";
    } else if (average >= 60) {
        classification = "Second Class Lower";
    } else if (average >= 50) {
        classification = "Pass";
    } else {
        classification = "Fail";
    }

    document.getElementById("result").innerText =
        "Your GPA Average is: " + average.toFixed(2) +
        " | Classification: " + classification;
}


// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields.");
    } else {
        alert("Message sent successfully!");
        this.reset();
    }
    // Dynamic Year in Footer
document.getElementById("year").innerText = new Date().getFullYear();


});