/* ---------------- SEARCH TOGGLE ---------------- */

function searchToggle(obj, evt) {

    var container = $(obj).closest('.search-wrapper');

    if (!container.hasClass('active')) {
        container.addClass('active');
        evt.preventDefault();
    }
    else if (container.hasClass('active') && $(obj).closest('.input-holder').length == 0) {
        container.removeClass('active');
        container.find('.search-input').val('');
    }

}


/* ---------------- SEARCH FUNCTION ---------------- */

$(document).ready(function () {

    $(".search-input").keypress(function (e) {

        if (e.which == 13) {

            let value = $(this).val().toLowerCase().trim();

            if (value.includes("food")) {
                window.location.href = "/category/food";
            }
            else if (value.includes("festival")) {
                window.location.href = "/category/festivals";
            }
            else if (value.includes("craft")) {
                window.location.href = "/category/crafts";
            }
            else if (value.includes("heritage")) {
                window.location.href = "/category/heritage";
            }
            else if (value.includes("guwahati")) {
                window.location.href = "/gallery/food/guwahati";
            }
            else if (value.includes("jorhat")) {
                window.location.href = "/gallery/festivals/jorhat";
            }
            else if (value.includes("majuli")) {
                window.location.href = "/gallery/crafts/majuli";
            }
            else {
                alert("No result found");
            }

        }

    });

});


/* ---------------- SMOOTH SCROLL NAVIGATION ---------------- */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: "smooth"
            });

        }

    });

});


/* ---------------- SIMPLE FORM CONFIRMATION ---------------- */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    if (form) {

        form.addEventListener("submit", function () {

            alert("Your cultural contribution has been submitted successfully!");

        });

    }

});


/* ---------------- HERO BUBBLE RANDOMIZER ---------------- */

document.querySelectorAll(".bubble").forEach(function (bubble) {

    let size = Math.random() * 40 + 20;

    bubble.style.width = size + "px";
    bubble.style.height = size + "px";

    bubble.style.left = Math.random() * 100 + "%";

});
