async function submitFeedback(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const date = document.getElementById("date").value;
    const message = document.getElementById("message").value.trim();

    // Check that all fields are completed
    if (!name || !date || !message) {
        alert("Please fill out all fields.");
        return;
    }

    // Prevent special characters in the message
    if (!/^[A-Za-z0-9\s]*$/.test(message)) {
        alert("Your message cannot contain special characters.");
        return;
    }

    try {
        const response = await fetch("http://localhost:3000/api/feedback", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                date: date,
                message: message
            })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Thank you for completing the form!");

            document.getElementById("form-background").reset();

        } else {
            alert(data.error || "Unable to submit feedback.");
        }

    } catch (error) {
        alert("Unable to connect to the server.");
    }
}

// Connect the form to the submission function
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("form-background")
        .addEventListener("submit", submitFeedback);
});
