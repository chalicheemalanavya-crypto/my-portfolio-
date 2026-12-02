
// View More Dishes
const viewMoreBtn = document.getElementById("viewMoreBtn");
const extraDishes = document.querySelectorAll(".extra-dish");

if (viewMoreBtn) {
    viewMoreBtn.addEventListener("click", function () {
        extraDishes.forEach(function (dish) {
            dish.classList.add("show");
        });

        viewMoreBtn.style.display = "none";
    });
}

// Table Reservation Form
const reservationForm = document.getElementById("reservationForm");
const bookingMessage = document.getElementById("bookingMessage");
const bookingDate = document.getElementById("bookingDate");

// Prevent selecting past dates
if (bookingDate) {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    bookingDate.min = `${year}-${month}-${day}`;
}

// Handle reservation submission
if (reservationForm) {
    reservationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!reservationForm.checkValidity()) {
            reservationForm.reportValidity();
            return;
        }

        bookingMessage.textContent =
            "🎉 Your table reservation has been submitted successfully! Thank you for choosing Spice Garden.";

        bookingMessage.style.color = "#d9ad68";
        bookingMessage.style.display = "block";

        reservationForm.reset();
    });
}
