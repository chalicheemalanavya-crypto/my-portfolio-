const viewMoreBtn = document.getElementById("viewMoreBtn");

viewMoreBtn.addEventListener("click", function () {

    const extraDishes = document.querySelectorAll(".extra-dish");

    extraDishes.forEach(function(dish) {
        dish.style.display = "block";
    });

    viewMoreBtn.style.display = "none";
});