/*==================================================
    AOS INITIALIZATION
==================================================*/

AOS.init({
    duration: 900,
    once: true,
    easing: "ease-in-out"
});

/*==================================================
    TYPED JS
==================================================*/

new Typed("#typing", {

    strings: [
        "Senior Data Analyst",
        "Power BI Developer",
        "Solutions Consultant",
        "QuickBase Developer",
        "Automation Engineer"
    ],

    typeSpeed: 60,
    backSpeed: 35,
    backDelay: 1800,
    loop: true

});

/*==================================================
    NAVBAR SCROLL EFFECT
==================================================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

/*==================================================
    BACK TO TOP BUTTON
==================================================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

/*==================================================
    MOBILE MENU
==================================================*/

const hamburger = document.querySelector(".hamburger");

const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("mobile-open");

});

/*==================================================
    CLOSE MENU AFTER CLICK
==================================================*/

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("mobile-open");

    });

});

/*==================================================
    COUNTER ANIMATION
==================================================*/

const counters = document.querySelectorAll(".counter");

const speed = 200;

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = +counter.dataset.target;

        let current = 0;

        const increment = target / speed;

        const updateCounter = () => {

            current += increment;

            if (current < target) {

                counter.innerText = Math.ceil(current);

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target + "+";

            }

        };

        updateCounter();

        counterObserver.unobserve(counter);

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/*==================================================
    VANILLA TILT
==================================================*/

VanillaTilt.init(

    document.querySelectorAll(".project-card"),

    {

        max: 6,

        speed: 400,

        glare: true,

        "max-glare": 0.15

    }

);

/*==================================================
    ACTIVE NAV LINK
==================================================*/

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/*==================================================
    SMOOTH SCROLL
==================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

/*==================================================
    CONTACT FORM
==================================================*/

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank you! Your message has been received.");

        form.reset();

    });

}

/*==================================================
    TSPARTICLES BACKGROUND
==================================================*/

tsParticles.load("tsparticles", {

    background: {
        color: {
            value: "#09090B"
        }
    },

    fpsLimit: 60,

    particles: {

        number: {
            value: 65
        },

        color: {
            value: ["#6366F1","#06B6D4"]
        },

        links: {

            enable: true,

            distance: 170,

            color: "#6366F1",

            opacity: 0.18,

            width: 1

        },

        move: {

            enable: true,

            speed: 1,

            outModes: {

                default: "bounce"

            }

        },

        opacity: {

            value: 0.45

        },

        size: {

            value: {

                min:1,

                max:4

            }

        }

    },

    interactivity:{

        events:{

            onHover:{

                enable:true,

                mode:"grab"

            },

            onClick:{

                enable:true,

                mode:"push"

            }

        },

        modes:{

            grab:{

                distance:180,

                links:{

                    opacity:.5

                }

            },

            push:{

                quantity:3

            }

        }

    }

});

/*==================================================
    SCROLL PROGRESS BAR
==================================================*/

const progressBar = document.createElement("div");

progressBar.id = "progressBar";

document.body.appendChild(progressBar);

window.addEventListener("scroll",()=>{

const totalHeight=

document.documentElement.scrollHeight-window.innerHeight;

const progress=

(window.pageYOffset/totalHeight)*100;

progressBar.style.width=progress+"%";

});

/*==================================================
    HERO IMAGE FLOAT
==================================================*/

const heroImage=document.querySelector(".image-circle");

window.addEventListener("mousemove",(e)=>{

if(!heroImage) return;

const x=(window.innerWidth/2-e.pageX)/40;

const y=(window.innerHeight/2-e.pageY)/40;

heroImage.style.transform=

`rotateY(${x}deg) rotateX(${-y}deg)`;

});

/*==================================================
    PROJECT CARD STAGGER
==================================================*/

const cards=document.querySelectorAll(".project-card");

cards.forEach((card,index)=>{

card.style.animationDelay=`${index*.15}s`;

});

/*==================================================
    SKILL TAG HOVER EFFECT
==================================================*/

document.querySelectorAll(".skill-list span").forEach(skill=>{

skill.addEventListener("mouseenter",()=>{

skill.style.transform="scale(1.08)";

});

skill.addEventListener("mouseleave",()=>{

skill.style.transform="scale(1)";

});

});

/*==================================================
    BUTTON RIPPLE EFFECT
==================================================*/

document.querySelectorAll(".btn-primary").forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(

button.clientWidth,

button.clientHeight

);

circle.style.width=diameter+"px";

circle.style.height=diameter+"px";

circle.style.left=e.offsetX-diameter/2+"px";

circle.style.top=e.offsetY-diameter/2+"px";

circle.classList.add("ripple");

const ripple=this.getElementsByClassName("ripple")[0];

if(ripple){

ripple.remove();

}

this.appendChild(circle);

});

});

/*==================================================
    PARALLAX HERO
==================================================*/

window.addEventListener("scroll",()=>{

const scrolled=window.pageYOffset;

const hero=document.querySelector("#hero");

if(hero){

hero.style.backgroundPositionY=scrolled*.4+"px";

}

});

/*==================================================
    FADE IN IMAGES
==================================================*/

const images=document.querySelectorAll("img");

const imgObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

images.forEach(img=>{

img.style.opacity="0";

img.style.transform="translateY(30px)";

img.style.transition=".8s";

imgObserver.observe(img);

});

/*==================================================
    PRELOADER
==================================================*/

window.addEventListener("load",()=>{

const loader=document.createElement("div");

loader.id="loader";

loader.innerHTML=`

<div class="loader-logo">

DB

</div>

`;

document.body.appendChild(loader);

setTimeout(()=>{

loader.style.opacity="0";

setTimeout(()=>{

loader.remove();

},700);

},900);

});

/*==================================================
    CONSOLE MESSAGE
==================================================*/

console.log(

"%cWelcome to Deepak Baskaran's Portfolio",

"color:#06B6D4;font-size:18px;font-weight:bold"

);

console.log(

"%cBuilt with HTML • CSS • JavaScript • Power BI",

"color:#6366F1;font-size:14px"

);


new Swiper(".biSwiper",{

loop:true,

speed:900,

spaceBetween:30,

autoplay:{

delay:4500,

disableOnInteraction:false

},

pagination:{

el:".biSwiper .swiper-pagination",

clickable:true

},

navigation:{

nextEl:".biSwiper .swiper-button-next",

prevEl:".biSwiper .swiper-button-prev"

}

});

new Swiper(".crmSwiper",{

loop:true,

speed:900,

spaceBetween:30,

autoplay:{

delay:5000,

disableOnInteraction:false

},

pagination:{

el:".crmSwiper .swiper-pagination",

clickable:true

},

navigation:{

nextEl:".crmSwiper .swiper-button-next",

prevEl:".crmSwiper .swiper-button-prev"

}

});