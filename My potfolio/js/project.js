
/* ===================================
   Image Sliders
=================================== */

document.querySelectorAll("[data-slider]").forEach((slider) => {

    const images = slider.querySelectorAll(".slider-image");
    const prevButton = slider.querySelector(".prev-btn");
    const nextButton = slider.querySelector(".next-btn");
    const counter = slider.querySelector(".slider-counter");

    let currentIndex = 0;

    function showImage(index) {

        images.forEach((image) => {
            image.classList.remove("active");
        });

        images[index].classList.add("active");

        counter.textContent =
            `${index + 1} / ${images.length}`;
    }

    prevButton.addEventListener("click", () => {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = images.length - 1;
        }

        showImage(currentIndex);

    });

    nextButton.addEventListener("click", () => {

        currentIndex++;

        if (currentIndex >= images.length) {
            currentIndex = 0;
        }

        showImage(currentIndex);

    });

    showImage(currentIndex);

});
