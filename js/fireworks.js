/*==========================================
 Forever Laila ❤️
 Fireworks
==========================================*/

const canvas = document.createElement("canvas");

canvas.id = "fireworksCanvas";

document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

function resizeCanvas(){

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

const particles = [];

class Particle{

    constructor(x,y,color){

        this.x=x;

        this.y=y;

        this.color=color;

        this.size=Math.random()*4+2;

        this.speedX=(Math.random()-0.5)*8;

        this.speedY=(Math.random()-0.5)*8;

        this.life=120;

    }

    update(){

        this.x+=this.speedX;

        this.y+=this.speedY;

        this.speedY+=0.03;

        this.life--;

    }

    draw(){

        ctx.beginPath();

        ctx.fillStyle=this.color;

        ctx.arc(this.x,this.y,this.size,0,Math.PI*2);

        ctx.fill();

    }

}
function explode(x,y){

const colors=[

"#ff4d8d",

"#ff7eb3",

"#ffd166",

"#ffffff",

"#ff99cc",

"#ff5fa2"

];

for(let i=0;i<120;i++){

particles.push(

new Particle(

x,

y,

colors[Math.floor(Math.random()*colors.length)]

)

);

}

}
function animateFireworks(){

ctx.clearRect(

0,

0,

canvas.width,

canvas.height

);

for(let i=particles.length-1;i>=0;i--){

particles[i].update();

particles[i].draw();

if(particles[i].life<=0){

particles.splice(i,1);

}

}

requestAnimationFrame(

animateFireworks

);

}

animateFireworks();
setInterval(()=>{

explode(

Math.random()*canvas.width,

Math.random()*canvas.height/2

);

},1200);
document.addEventListener("click",(e)=>{

explode(

e.clientX,

e.clientY

);

});
function giantHeart(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left="50%";

heart.style.top="50%";

heart.style.transform="translate(-50%,-50%) scale(.2)";

heart.style.fontSize="220px";

heart.style.opacity="0";

heart.style.transition="2s";

heart.style.pointerEvents="none";

heart.style.zIndex="999999";

document.body.appendChild(heart);

requestAnimationFrame(()=>{

heart.style.opacity="1";

heart.style.transform=

"translate(-50%,-50%) scale(1)";

});

setTimeout(()=>{

heart.style.opacity="0";

heart.style.transform=

"translate(-50%,-50%) scale(2)";

},3000);

setTimeout(()=>{

heart.remove();

},5000);

}
function foreverCelebration(){

explode(

canvas.width/2,

canvas.height/2

);

explode(

canvas.width*.25,

canvas.height*.3

);

explode(

canvas.width*.75,

canvas.height*.3

);

giantHeart();

}
const finalSection=document.querySelector(".final");

let finalPlayed=false;

window.addEventListener("scroll",()=>{

if(finalPlayed) return;

const top=

finalSection.getBoundingClientRect().top;

if(top<window.innerHeight/1.5){

finalPlayed=true;

foreverCelebration();

}

});
