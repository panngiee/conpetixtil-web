// =========================
// CONPETIXTIL MAIN JS
// =========================



// =========================
// HEADER SCROLL EFFECT
// =========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    header.style.background =
    "rgba(10,10,15,0.75)";

    header.style.boxShadow =
    "0 0 25px rgba(255,60,60,0.15)";

  }

  else{

    header.style.background =
    "rgba(10,10,15,0.25)";

    header.style.boxShadow =
    "none";

  }

});



// =========================
// REVEAL SECTIONS
// =========================

const sections = document.querySelectorAll(
  ".about, .collections, .contact"
);

function revealSections(){

  const triggerBottom =
  window.innerHeight * 0.85;

  sections.forEach(section => {

    const sectionTop =
    section.getBoundingClientRect().top;

    if(sectionTop < triggerBottom){

      section.classList.add("show");

    }

  });

}

window.addEventListener(
  "scroll",
  revealSections
);

revealSections();



// =========================
// HERO GLOW EFFECT
// =========================

const glow =
document.querySelector(".glow");

window.addEventListener("mousemove", (e) => {

  if(!glow) return;

  const x =
  (window.innerWidth / 2 - e.pageX) / 25;

  const y =
  (window.innerHeight / 2 - e.pageY) / 25;

  glow.style.transform =
  `translate(${x}px, ${y}px)`;

});



// =========================
// HERO FLOAT EFFECT
// =========================

const roll =
document.querySelector(".roll");

const fabric =
document.querySelector(".fabric");

window.addEventListener("mousemove", (e) => {

  if(!roll || !fabric) return;

  const moveX =
  (window.innerWidth / 2 - e.pageX) / 40;

  const moveY =
  (window.innerHeight / 2 - e.pageY) / 40;

  roll.style.transform =
  `translate(${moveX}px, ${moveY}px)`;

  fabric.style.transform =
  `
  translate(${moveX * 0.6}px, ${moveY * 0.6}px)
  skewY(-8deg)
  `;

});



// =========================
// BUTTON GLOW EFFECT
// =========================

const buttons =
document.querySelectorAll("button");

buttons.forEach(button => {

  button.addEventListener(
    "mouseenter",
    () => {

      button.style.boxShadow =
      "0 0 35px rgba(255,60,60,0.8)";

    }
  );

  button.addEventListener(
    "mouseleave",
    () => {

      button.style.boxShadow =
      "0 0 20px rgba(255,60,60,0.35)";

    }
  );

});



// =========================
// FLOATING PARTICLES
// =========================

for(let i = 0; i < 35; i++){

  const particle =
  document.createElement("div");

  particle.classList.add("particle");

  const size =
  Math.random() * 5 + 2;

  particle.style.width =
  `${size}px`;

  particle.style.height =
  `${size}px`;

  particle.style.left =
  `${Math.random() * window.innerWidth}px`;

  particle.style.top =
  `${Math.random() * document.body.scrollHeight}px`;

  particle.style.animationDuration =
  `${Math.random() * 6 + 4}s`;

  document.body.appendChild(
    particle
  );

}



// =========================
// PARTICLE STYLES
// =========================

const style =
document.createElement("style");

style.innerHTML = `

.particle{

  position:absolute;

  border-radius:50%;

  background:#ff3c3c;

  opacity:0.5;

  pointer-events:none;

  box-shadow:
  0 0 10px #ff3c3c,
  0 0 20px #ff3c3c;

  animation:
  floating infinite ease-in-out;
}

@keyframes floating{

  0%{
    transform:
    translateY(0px);
  }

  50%{
    transform:
    translateY(-30px);
  }

  100%{
    transform:
    translateY(0px);
  }

}

.about,
.collections,
.contact{

  opacity:0;

  transform:
  translateY(80px);

  transition:
  1s ease;
}

.about.show,
.collections.show,
.contact.show{

  opacity:1;

  transform:
  translateY(0px);
}

`;

document.head.appendChild(style);



// =========================
// COLLECTIONS CAROUSEL
// =========================

const slider =
document.querySelector(
  ".collections-slider"
);

const nextBtn =
document.querySelector(".next");

const prevBtn =
document.querySelector(".prev");

if(nextBtn && prevBtn && slider){

  nextBtn.addEventListener(
    "click",
    () => {

      slider.scrollBy({
        left:380,
        behavior:"smooth"
      });

    }
  );

  prevBtn.addEventListener(
    "click",
    () => {

      slider.scrollBy({
        left:-380,
        behavior:"smooth"
      });

    }
  );

}



// =========================
// AUTO SCROLL CAROUSEL
// =========================

let autoScroll;

function startAutoScroll(){

  if(!slider) return;

  autoScroll = setInterval(() => {

    slider.scrollBy({
      left:350,
      behavior:"smooth"
    });

    if(
      slider.scrollLeft +
      slider.clientWidth >=
      slider.scrollWidth - 10
    ){

      slider.scrollTo({
        left:0,
        behavior:"smooth"
      });

    }

  }, 4000);

}

function stopAutoScroll(){

  clearInterval(autoScroll);

}

if(slider){

  startAutoScroll();

  slider.addEventListener(
    "mouseenter",
    stopAutoScroll
  );

  slider.addEventListener(
    "mouseleave",
    startAutoScroll
  );

}



// =========================
// CONSOLE MESSAGE
// =========================

console.log(
  "CONPETIXTIL READY"
);