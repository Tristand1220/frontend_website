function togglemenu(){
    const menu = document.querySelector(".menu-links") /*targetting menu-link elemments*/
    const icon = document.querySelector(".hamburger-icon") /*targetting hamburger-icon elemments*/
    menu.classList.toggle("open")
    icon.classList.toggle("open")

}



//Wrapping slideshow in DOM to load
document.addEventListener('DOMContentLoaded', function() {
//Slideshow function and reqs
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let autoplayInterval;

function showSlide(index){
    //Remove active class from slides/dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    //Handle wrap around of images
    if(index >= slides.length){
        currentSlide =0;
    } else if (index<0){
        currentSlide = slides.length -1;
    }else{
        currentSlide = index;
    }

    // adding the active class to dots or slides
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

// Change slide to next or previous
function changeSlide(direction){
    showSlide(currentSlide + direction);
    resetAutoplay();
}

// Go to a specific slide
function goToSlide(index){
    showSlide(index);
    resetAutoplay();
}

//Autoplay slideshow
function startAutoplay(){
    autoplayInterval = setInterval(() =>{
        showSlide(currentSlide+1);
    }, 4000); //4 seconds
}

function resetAutoplay(){
    clearInterval(autoplayInterval);
    startAutoplay();
}

// Starts autoplay when page loads
startAutoplay();

const conatiner = document.querySelector('.section_pic-container1');
conatiner.addEventListener('mouseenter', ()=>{
    clearInterval(autoplayInterval);
});
conatiner.addEventListener('mouseleave', ()=> {
    startAutoplay();
});

//Touch screen functionality
let touchStartX = 0;
let touchEndX = 0;

conatiner.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

conatiner.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe(){
    if(touchEndX < touchStartX-50){
        changeSlide(1);
    }
    if (touchEndX > touchStartX + 50){
        changeSlide(-1);
    }
}

window.changeSlide = changeSlide;
window.goToSlide = goToSlide;

});

// HERO — add to the bottom of script.js

(function () {
    const hero = document.getElementById('hero');
    if (!hero) return;

    // 1. Start the intro once fonts are ready (so the name doesn't reflow mid-animation),
    //    with a timeout as a safety net
    const start = () => document.documentElement.classList.add('is-loaded');
    if (document.fonts && document.fonts.ready) {
        Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]).then(start);
    } else {
        start();
    }

    // 2. Tiles drift slightly with the mouse (skipped on touch devices and for reduced motion)
    const canHover = window.matchMedia('(hover: hover)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduceMotion) return;

    const tiles = hero.querySelectorAll('.tile');

    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 to 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tiles.forEach((tile) => {
            const depth = Number(tile.dataset.depth) || 0;
            tile.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
        });
    });

    hero.addEventListener('mouseleave', () => {
        tiles.forEach((tile) => (tile.style.transform = ''));
    });
})();