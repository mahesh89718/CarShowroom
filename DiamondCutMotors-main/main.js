//Carausal
let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;
const carousel = document.getElementById('carousel');
const carouselContainer = document.getElementById('carouselContainer');

function nextSlide(){
    slideIndex++;
    if (slideIndex >= totalSlides) {
        slideIndex = 0;
    }
    updateSlide();
}

function prevSlide(){
    slideIndex--;
    if (slideIndex < 0) {
        slideIndex = totalSlides - 1;
    }
    updateSlide();
}

function updateSlide(){
    carousel.style.transform = `translateX(-${slideIndex * 100}%)`;
}

document.getElementById('prevBtn').addEventListener('click', prevSlide);
document.getElementById('nextBtn').addEventListener('click', nextSlide);

function autoSlide(){
    nextSlide();
}

let slideInterval = setInterval(autoSlide, 5000);

carouselContainer.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

carouselContainer.addEventListener('mouseleave', () => {
    slideInterval = setInterval(autoSlide, 5000);
});


//Search and icon
let search = document.querySelector('.search-box');

document.querySelector('#search-icon').onclick = () => {
    search.classList.toggle('active');
    menu.classList.remove('active');
}

let menu = document.querySelector('.navbar');

document.querySelector('#menu-icon').onclick = () => {
    menu.classList.toggle('active');
    search.classList.remove('active');
}

// hide
window.onscroll = () => {
    menu.classList.remove('active');
    search.classList.remove('active');
}

// HEADER
let header = document.querySelector('header');

window.addEventListener('scroll', () => {
    header.classList.toggle('shadow', window.scrollY > 0);
});

//showroom
const carousel1 = document.querySelector(".carousel1");
const arrowBtns = document.querySelectorAll(".wrapper1 i");
const firstCardWidth = carousel1.querySelector(".card1").offsetWidth;

let isDragging = false, startX, startScrollLeft;

arrowBtns.forEach(btns => {
    btns.addEventListener("click", () => {
        carousel1.scrollLeft += btns.id === "left" ? -firstCardWidth : firstCardWidth;
    });
});

const dragStart = (e) => {
    isDragging = true;
    carousel1.classList.add("dragging");
    startX = e.pageX;
    startScrollLeft = carousel1.scrollLeft;
}

const dragging = (e) => {
    if (!isDragging) return;
    carousel1.scrollLeft = startScrollLeft - (e.pageX - startX);
}

const dragStop = () => {
    isDragging = false;
    carousel1.classList.remove("dragging");
}

carousel1.addEventListener("mousedown", dragStart);
carousel1.addEventListener("mousemove", dragging);
document.addEventListener("mouseup", dragStop);




