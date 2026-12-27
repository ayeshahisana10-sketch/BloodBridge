const API_URL = "http://localhost:8080/api";

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// DONOR REGISTRATION
const donorForm = document.getElementById("donorForm");
const donorMessage = document.getElementById("donorMessage");

donorForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const donor = {
        name: document.getElementById("donorName").value.trim(),
        phone: document.getElementById("donorPhone").value.trim(),
        bloodGroup: document.getElementById("donorBlood").value,
        city: document.getElementById("donorCity").value.trim()
    };

    try {
        const response = await fetch(`${API_URL}/donors`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(donor)
        });

        if (!response.ok) {
            throw new Error("Registration failed");
        }

        donorMessage.textContent = "Donor registered successfully!";
        donorForm.reset();

    } catch (error) {
        donorMessage.textContent =
            "Unable to register. Check whether backend is running.";
        console.error(error);
    }
});

// BLOOD REQUEST
const requestForm = document.getElementById("requestForm");
const requestMessage = document.getElementById("requestMessage");

requestForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const request = {
        patientName: document.getElementById("patientName").value.trim(),
        bloodGroup: document.getElementById("requestBlood").value,
        hospital: document.getElementById("hospital").value.trim(),
        contact: document.getElementById("contact").value.trim()
    };

    try {
        const response = await fetch(`${API_URL}/requests`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(request)
        });

        if (!response.ok) {
            throw new Error("Request submission failed");
        }

        requestMessage.textContent = "Blood request submitted successfully!";
        requestForm.reset();

    } catch (error) {
        requestMessage.textContent =
            "Unable to submit request. Check backend connection.";
        console.error(error);
    }
});