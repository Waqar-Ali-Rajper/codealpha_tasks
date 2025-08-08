document.getElementById("ageForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let dobInput = document.getElementById("dob").value;
    let resultDiv = document.getElementById("result");

    if (!dobInput) {
        resultDiv.textContent = "Please enter your date of birth.";
        resultDiv.style.opacity = "1"; 
        return;
    }

    let dob = new Date(dobInput);
    let today = new Date();

    if (dob > today) {
        resultDiv.textContent = "Date of birth cannot be in the future.";
        resultDiv.style.opacity = "1";
        return;
    }

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
        months--;
        let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    resultDiv.style.opacity = "0";
    setTimeout(() => {
        resultDiv.textContent = `You are ${years} years, ${months} months, and ${days} days old.`;
        resultDiv.style.opacity = "1";
    }, 50);
});
