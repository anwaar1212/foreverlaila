/*==========================================
 Forever Laila ❤️
 Main JavaScript
==========================================*/

document.addEventListener("DOMContentLoaded", () => {

    loader();

    smoothScroll();

    typingEffect();

    revealOnScroll();

    navbarEffect();

});
/*==========================================
 Loader
==========================================*/

function loader(){

const loader=document.getElementById("loader");

window.addEventListener("load",()=>{

setTimeout(()=>{

loader.style.opacity="0";

loader.style.visibility="hidden";

loader.style.transition="1s";

},2000);

});

}
/*==========================================
 Smooth Scroll
==========================================*/

function smoothScroll(){

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

}
/*==========================================
 Typing Text
==========================================*/

function typingEffect(){

const text=

"I never knew what true happiness was until I met you. Every heartbeat of mine whispers your name, Laila. ❤️";

const element=document.getElementById("typing");

let i=0;

function type(){

if(i<text.length){

element.innerHTML+=text.charAt(i);

i++;

setTimeout(type,45);

}

}

type();

}
/*==========================================
 Reveal Elements
==========================================*/

function revealOnScroll(){

const reveals=document.querySelectorAll(

".timeline-item,.gallery-item,.letter-card,.reason-card,.promise,.gift-box,.timer div,.final"

);

function reveal(){

const windowHeight=window.innerHeight;

reveals.forEach(item=>{

const top=item.getBoundingClientRect().top;

if(top<windowHeight-120){

item.classList.add("fade-up");

}

});

}

window.addEventListener("scroll",reveal);

reveal();

}
/*==========================================
 Navbar
==========================================*/

function navbarEffect(){

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY>100){

navbar.style.padding="12px 35px";

navbar.style.background="rgba(255,255,255,.92)";

navbar.style.boxShadow="0 10px 30px rgba(0,0,0,.12)";

}

else{

navbar.style.padding="18px 40px";

navbar.style.background="rgba(255,255,255,.18)";

navbar.style.boxShadow="0 20px 40px rgba(0,0,0,.08)";

}

});

}
/*==========================================
 Active Navigation
==========================================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop;

const height=section.clientHeight;

if(scrollY>=top-150){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});
/*==========================================
 Back To Top
==========================================*/

const topButton=document.createElement("button");

topButton.innerHTML="↑";

topButton.id="topButton";

document.body.appendChild(topButton);

topButton.style.position="fixed";
topButton.style.right="30px";
topButton.style.bottom="30px";
topButton.style.width="55px";
topButton.style.height="55px";
topButton.style.borderRadius="50%";
topButton.style.background="#ff4d8d";
topButton.style.color="#fff";
topButton.style.border="none";
topButton.style.fontSize="22px";
topButton.style.cursor="pointer";
topButton.style.display="none";
topButton.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topButton.style.display="block";

}else{

topButton.style.display="none";

}

});

topButton.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};
/*==========================================
 Love Quotes
==========================================*/

const quotes=[

"Every day with you is my favorite day ❤️",

"You are my today and all of my tomorrows ❤️",

"My heart found its home in you ❤️",

"Forever isn't long enough with you ❤️",

"You are my greatest adventure ❤️"

];

setInterval(()=>{

const text=document.getElementById("typing");

text.innerHTML=quotes[Math.floor(Math.random()*quotes.length)];

},10000);
