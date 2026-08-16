/*==========================================
 Forever Laila ❤️
 Love Letters
==========================================*/

const letterCards = document.querySelectorAll(".letter-card");

const letters = [

`My Dearest Laila ❤️

Every morning feels brighter because of you.
Every night becomes peaceful because I know
you're in my life.

You are my happiness,
my peace,
and my forever.`,

`My Beautiful Wife ❤️

If I had to live life a thousand times,
I would search every corner of the world
just to find you again.

You are my greatest blessing.`,

`Forever Mine ❤️

No matter how difficult life becomes,
one thing will never change—

I will always love you,
respect you,
and stand beside you.

Forever ❤️`

];
const popup=document.createElement("div");

popup.className="letter-popup";

popup.innerHTML=`

<div class="letter-popup-content">

<span class="close-letter">&times;</span>

<h2></h2>

<p id="letterText"></p>

<button id="nextLetter">

Next Letter ❤️

</button>

</div>

`;

document.body.appendChild(popup);
const popupTitle=

popup.querySelector("h2");

const popupText=

popup.querySelector("#letterText");

const closeLetter=

popup.querySelector(".close-letter");

const nextLetter=

popup.querySelector("#nextLetter");

let currentLetter=0;
function typeLetter(text){

popupText.innerHTML="";

let i=0;

function type(){

if(i<text.length){

popupText.innerHTML+=text.charAt(i);

i++;

setTimeout(type,25);

}

}

type();

}
function openLetter(index){

currentLetter=index;

popup.classList.add("show");

document.body.style.overflow="hidden";

popupTitle.innerHTML=

"Love Letter " +

(index+1);

typeLetter(

letters[index]

);

heartBurst();

}
letterCards.forEach((card,index)=>{

card.addEventListener("click",()=>{

openLetter(index);

});

});
nextLetter.addEventListener("click",()=>{

currentLetter++;

if(currentLetter>=letters.length){

currentLetter=0;

}

openLetter(currentLetter);

});
closeLetter.onclick=()=>{

popup.classList.remove("show");

document.body.style.overflow="auto";

};

popup.onclick=(e)=>{

if(e.target===popup){

popup.classList.remove("show");

document.body.style.overflow="auto";

}

};
function heartBurst(){

for(let i=0;i<25;i++){

const heart=document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left=

(window.innerWidth/2)+"px";

heart.style.top=

(window.innerHeight/2)+"px";

heart.style.pointerEvents="none";

heart.style.fontSize=

(Math.random()*20+20)+"px";

heart.style.zIndex="999999";

document.body.appendChild(heart);

const x=

(Math.random()-.5)*600;

const y=

(Math.random()-.5)*600;

requestAnimationFrame(()=>{

heart.style.transition="1.5s";

heart.style.transform=

`translate(${x}px,${y}px)
scale(0)`;

heart.style.opacity="0";

});

setTimeout(()=>{

heart.remove();

},1500);

}

}
let clicks=0;

document.querySelector(".logo")

.addEventListener("click",()=>{

clicks++;

if(clicks===7){

popup.classList.add("show");

popupTitle.innerHTML=

"Secret Letter ❤️";

typeLetter(

`Laila...

If somehow you discovered this secret letter,

know that I didn't build this website
just to surprise you.

I built it because no ordinary gift
could ever express how much you mean to me.

You are my greatest blessing.

I love you forever.

❤️`

);

heartBurst();

clicks=0;

}

});
