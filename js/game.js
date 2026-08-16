/*==========================================
 Forever Laila ❤️
 Love Game
==========================================*/

const gameArea =
document.getElementById("gameArea");

const scoreElement =
document.getElementById("score");

const timeElement =
document.getElementById("time");

const startButton =
document.getElementById("startGame");

let score=0;

let time=30;

let gameInterval;

let timerInterval;
startButton.addEventListener("click",()=>{

score=0;

time=30;

scoreElement.innerHTML=0;

timeElement.innerHTML=30;

gameArea.innerHTML="";

startButton.disabled=true;

spawnHeart();

gameInterval=

setInterval(spawnHeart,600);

timerInterval=

setInterval(updateTimer,1000);

});
function spawnHeart(){

const heart=

document.createElement("div");

heart.className="game-heart";

heart.innerHTML="❤️";

heart.style.left=

Math.random()*90+"%";

heart.style.top=

Math.random()*85+"%";

heart.onclick=()=>{

score++;

scoreElement.innerHTML=score;

heart.remove();

};

gameArea.appendChild(heart);

setTimeout(()=>{

heart.remove();

},1500);

}
function updateTimer(){

time--;

timeElement.innerHTML=time;

if(time<=0){

endGame();

}

}
function endGame(){

clearInterval(gameInterval);

clearInterval(timerInterval);

startButton.disabled=false;

gameArea.innerHTML="";

let message="";

if(score<15){

message=

`❤️

Great job!

You caught ${score} hearts.

But don't worry...

You already have my heart forever ❤️`;

}

else if(score<30){

message=

`💖 Amazing!

You caught ${score} hearts!

Just like you caught my heart.

❤️`;

}

else{

message=

`🏆 WOW!!

You caught ${score} hearts!

Congratulations!

You officially own my heart forever.

❤️❤️❤️`;

confettiHearts();

}

setTimeout(()=>{

alert(message);

},300);

}
function confettiHearts(){

for(let i=0;i<100;i++){

const heart=

document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left=

Math.random()*100+"vw";

heart.style.top="-50px";

heart.style.fontSize="25px";

heart.style.pointerEvents="none";

heart.style.zIndex="99999";

document.body.appendChild(heart);

requestAnimationFrame(()=>{

heart.style.transition="5s linear";

heart.style.transform=

`translateY(${window.innerHeight+100}px)
rotate(${Math.random()*720}deg)`;

});

setTimeout(()=>{

heart.remove();

},5000);

}

}
