/* INTRO */
gsap.to(".intro", {
  y: "-100%",
  duration: 1.4,
  delay: 1.2,
  ease: "power3.inOut"
});

/* SLIDER */
let slides = document.querySelectorAll(".slide");
let idx = 0;
setInterval(()=>{
  slides[idx].classList.remove("active");
  idx = (idx + 1) % slides.length;
  slides[idx].classList.add("active");
}, 3000);

/* PARALLAX IMAGES */
gsap.to(".layer1", { y: 80, scrollTrigger:{ scrub:true } });
gsap.to(".layer2", { y: 120, scrollTrigger:{ scrub:true } });

/* HEADER TITLE ANIMATION */
gsap.from(".hero-title", {
  y: 80,
  opacity: 0,
  duration: 2,
});
gsap.to(".hero-title", {
  y: -50,
  scrollTrigger:{
    trigger:"header",
    start:"top top",
    end:"bottom top",
    scrub:true,
  }
});

/* SECTION FADE-IN */
gsap.utils.toArray("section").forEach((sec)=>{
  gsap.from(sec,{
    opacity:0,
    y:80,
    duration:1,
    scrollTrigger:{ trigger:sec, start:"top 85%" }
  });
});

/* PARALLAX GALLERY */
gsap.utils.toArray('.gallery-grid img').forEach((img,i)=>{
  gsap.from(img,{
    opacity:0,
    y:100 + i*20,
    duration:1,
    scrollTrigger:{ trigger:img, start:"top 90%" }
  });
});

/* BACKGROUND ANIMATION — FLOATING PARTICLES */
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for(let i=0; i<60; i++){
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random()*4 + 2,
    s: Math.random()*1 + 0.3
  });
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  
  particles.forEach(p=>{
    ctx.fillStyle = "rgba(255, 182, 193, 0.5)";
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fill();

    p.y += p.s;
    if(p.y > canvas.height) p.y = -10;
  });

  requestAnimationFrame(animate);
}
animate();

window.addEventListener("resize", ()=>{
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
