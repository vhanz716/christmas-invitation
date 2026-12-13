
// SHOW ALL QUESTIONS AT ONCE
const steps = document.querySelectorAll("#page1 .step");

steps.forEach(step => {
    step.classList.add("active");
    step.style.display = "block";
});

// NEXT BUTTON SUBMITS ALL ANSWERS
window.nextStep = function () {
    window.submitAnswers();
};

// VALIDATE ALL ANSWERS
function validateAnswers() {
    const fields = [
        "guestName",
        "q1Male",
        "q1Female",
        "q2",
        "q3",
        "q4A",
        "q4B",
        "q5"
    ];

    for (const id of fields) {
        const field = document.getElementById(id);

        if (!field || !field.value.trim()) {
            document.getElementById("errorMessage").textContent =
                "Please answer all questions first!";

            if (field) field.focus();

            return false;
        }
    }

    document.getElementById("errorMessage").textContent = "";
    return true;
}

// SUBMIT ANSWERS THROUGH EMAILJS
window.submitAnswers = async function () {
    if (!validateAnswers()) return;

    const name = document.getElementById("guestName").value.trim();

    const templateParams = {
        participant_name: name,

        participant_answers:

            "QUESTION 1: Who do you think will shine the most?\n" +
            "Male: " + document.getElementById("q1Male").value + "\n" +
            "Female: " + document.getElementById("q1Female").value + "\n\n" +

            "QUESTION 2: Who would you like to ask as your date?\n" +
            document.getElementById("q2").value + "\n\n" +

            "QUESTION 3: Who will you ask for a dance?\n" +
            document.getElementById("q3").value + "\n\n" +

            "QUESTION 4: Who would you like to sit beside?\n" +
            "Seat A: " + document.getElementById("q4A").value + "\n" +
            "Seat B: " + document.getElementById("q4B").value + "\n\n" +

            "QUESTION 5: What are you most excited about?\n" +
            document.getElementById("q5").value
    };

    const nextBtn = document.getElementById("nextBtn");
    const finishBtn = document.getElementById("finishBtn");
    const sendingMessage = document.getElementById("sendingMessage");

    nextBtn.disabled = true;
    finishBtn.disabled = true;

    sendingMessage.textContent = "Sending your answers... 🎄";

    try {
        await emailjs.send(
            "service_dxhmdfg",
            "template_m5lfn6q",
            templateParams
        );

        sendingMessage.textContent =
            "Answers submitted successfully! ❤️";

        document.getElementById("page1").style.display = "none";

        document.getElementById("acceptancePage").style.display = "flex";

    } catch (error) {
        console.error("EmailJS Error:", error);

        sendingMessage.textContent =
            "Email Error: " +
            (error.text || error.message || "Please try again.");

        nextBtn.disabled = false;
        finishBtn.disabled = false;
    }
};


// OPEN CHRISTMAS SURPRISE
window.openChristmasSurprise = function () {
    document.getElementById("christmasSurprise").style.display = "block";
};


// OPEN INVITATION
window.openInvitation = function () {
    document.getElementById("acceptancePage").style.display = "none";

    document.getElementById("page2").style.display = "block";

    window.scrollTo(0, 0);
};


// OPEN FINAL PAGE
window.showPage3 = function () {
    document.getElementById("page2").style.display = "none";

    document.getElementById("page3").style.display = "block";

    window.scrollTo(0, 0);
};
