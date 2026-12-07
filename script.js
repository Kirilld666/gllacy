const mapButton = document.querySelector("#map_btn");

const contactsModal = document.querySelector("#contacts_card");

const closeButton = document.querySelector("#close_card");

const loginCard = document.querySelector("#login_card");

const loginButton = document.querySelector("#login_batton");

const SearchButton = document.querySelector("#search_button");

const Search = document.querySelector("#search");

const toggle2 = document.querySelector("#toggle2");

const slide2 = document.querySelector("#slide2");

const toggle3 = document.querySelector("#toggle3");

const slide3 = document.querySelector("#slide3");

const toggle1 = document.querySelector("#toggle1");

const slide1 = document.querySelector("#slide1");

const cartCard = document.querySelector("#cart_card");

const buttonCart = document.querySelector("#button_cart");

mapButton.addEventListener("click", () => {
    // mapButton.textContent = "привет";
    // mapButton.style.backgroundColor = "blue";
    // mapButton.style.color = "red"
    contactsModal.classList.add("modal_show")
});

buttonCart.addEventListener("click", () => {
    cartCard.classList.toggle("modal_show")
});

closeButton.addEventListener("click", () => {
    contactsModal.classList.remove("modal_show")
});

loginButton.addEventListener("click", () => {
    loginCard.classList.toggle("modal_show");

});

SearchButton.addEventListener("click", () => {
    Search.classList.toggle("modal_show");

});

toggle2.addEventListener("click", () => {
    slide2.classList.add("slide_active");
    toggle2.classList.add("toggle_active");
    toggle3.classList.remove("toggle_active");
    slide3.classList.remove("slide_active");
    toggle1.classList.remove("toggle_active");
    slide1.classList.remove("slide_active");


});

toggle1.addEventListener("click", () => {
    slide1.classList.add("slide_active");
    toggle1.classList.add("toggle_active");
    toggle3.classList.remove("toggle_active");
    slide3.classList.remove("slide_active");
    toggle2.classList.remove("toggle_active");
    slide2.classList.remove("slide_active");


});

toggle3.addEventListener("click", () => {
    slide3.classList.add("slide_active");
    toggle3.classList.add("toggle_active");
    toggle1.classList.remove("toggle_active");
    slide1.classList.remove("slide_active");
    toggle2.classList.remove("toggle_active");
    slide2.classList.remove("slide_active");


});