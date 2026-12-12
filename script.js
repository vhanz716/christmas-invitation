
const steps = document.querySelectorAll("#page1 .step");

// Show all questions at once
steps.forEach(step => {
    step.classList.add("active");
    step.style.display = "block";
});

// Make Next submit all answers
window.nextStep = function () {
    window.submitAnswers();
};

function validateAnswers() {
    const name = document.getElementById("guestName").value.trim();
    const q1 = document.getElementById("q1").value.trim();
    const q2 = document.getElementById("q2").value.trim();

    if (!name || !q1 || !q2) {
        document.getElementById("errorMessage").textContent =
            "Please answer all questions first!";
        return false;
    }

    const questionGroups = ["q3", "q4", "q5", "q6"];

    for (const group of questionGroups) {
        if (!document.querySelector(`input[name="${group}"]:checked`)) {
            document.getElementById("errorMessage").textContent =
                "Please answer all questions first!";
            return false;
        }
    }

    document.getElementById("errorMessage").textContent = "";
    return true;
}

window.submitAnswers = async function () {
    if (!validateAnswers()) return;

    const name = document.getElementById("guestName").value.trim();

    const templateParams = {
        participant_name: name,

        participant_answers:
            "Question 1: " + document.getElementById("q1").value + "\n\n" +
            "Question 2: " + document.getElementById("q2").value + "\n\n" +
            "Question 3: " +
            document.querySelector('input[name="q3"]:checked').value + "\n\n" +
            "Question 4: " +
            document.querySelector('input[name="q4"]:checked').value + "\n\n" +
            "Question 5: " +
            document.querySelector('input[name="q5"]:checked').value + "\n\n" +
            "Question 6: " +
            document.querySelector('input[name="q6"]:checked').value
    };

    const nextBtn = document.getElementById("nextBtn");
    const sendingMessage = document.getElementById("sendingMessage");

    nextBtn.disabled = true;
    sendingMessage.textContent = "Sending your answers...";

    try {
        await emailjs.send(
            "service_dxhmdfg",
            "template_m5lfn6q",
            templateParams
        );

        sendingMessage.textContent = "Answers submitted successfully!";

        document.getElementById("page1").style.display = "none";
        document.getElementById("acceptancePage").style.display = "flex";

    } catch (error) {
        console.error("EmailJS Error:", error);

        sendingMessage.textContent =
            "Email Error: " +
            (error.text || error.message || "Please try again.");

        nextBtn.disabled = false;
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