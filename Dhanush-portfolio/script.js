// ==========================
// DHANUHOFX Portfolio V3
// ==========================

// Typing Animation

const words = [
  "Premium Video Editor",
  "Cinematic Storyteller",
  "Reels & Shorts Editor",
  "Color Grading Specialist"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

const typing = document.querySelector(".typing-text");

function typeEffect() {

    const current = words[wordIndex];

    if (!deleting) {

        typing.textContent = current.substring(0, letterIndex++);
    } else {

        typing.textContent = current.substring(0, letterIndex--);

    }

    let speed = deleting ? 60 : 100;

    if (!deleting && letterIndex === current.length + 1) {

        deleting = true;
        speed = 1800;

    }

    if (deleting && letterIndex === 0) {

        deleting = false;
        wordIndex++;

        if (wordIndex >= words.length) {

            wordIndex = 0;

        }

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// Navbar Background

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>60){

header.style.background="rgba(6,7,13,.95)";

}else{

header.style.background="rgba(6,7,13,.75)";

}

});

// Loader

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").classList.add("loader-hide");

},2000);

});

// Auto Play Videos on Hover

const videos = document.querySelectorAll(".video-card video");

videos.forEach((video) => {

    video.addEventListener("mouseenter", () => {
        video.play();
    });

    video.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
    });

});

// Auto Play Videos on Hover

const videos = document.querySelectorAll(".video-card video");

videos.forEach((video) => {

    video.addEventListener("mouseenter", () => {
        video.play();
    });

    video.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
    });

});

// Scroll To Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Scroll Reveal Animation

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

},{
    threshold:0.2
});

sections.forEach((section)=>{
    section.classList.add("hidden");
    observer.observe(section);
});

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

menu.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// Cursor Glow

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e)=>{

glow.style.left = e.clientX + "px";
glow.style.top = e.clientY + "px";

});