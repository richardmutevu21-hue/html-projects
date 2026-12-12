const bookingForm = document.getElementById("bookingForm");
const result = document.getElementById("result");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customerName = document.getElementById("customerName").value.trim();
    const carType = Number(document.getElementById("carType").value);
    const days = Number(document.getElementById("days").value);
    const age = Number(document.getElementById("age").value);
    const licence = document.getElementById("licence").value.trim();

    if (!customerName || !carType || days < 1) {
        result.textContent = "Please fill in all required fields.";
        return;
    }

    if (age < 18) {
        result.textContent = "You must be at least 18 years old.";
        return;
    }

    if (licence.length < 5) {
        result.textContent = "Please enter a valid licence number.";
        return;
    }

    const totalCost = carType * days;

    result.textContent =
        `Thank you, ${customerName}! Your estimated rental cost is Ksh ${totalCost.toLocaleString("en-KE")}.`;

    bookingForm.reset();
});
