/*==========================================
 Forever Laila ❤️
 Surprise Section
==========================================*/

const giftBox = document.querySelector(".gift-box");

const hiddenMessage = document.querySelector(".hidden-message");

let giftOpened = false;

giftBox.addEventListener("click", () => {

    if(giftOpened) return;

    giftOpened = true;

    giftBox.innerHTML = "💝";

    giftBox.style.transform = "scale(1.25) rotate(15deg)";

    giftBox.style.transition = "0.6s";

    hiddenMessage.style.display = "block";

    hiddenMessage.classList.add("fade-up");

    launchConfetti();

    rainingHearts();

});
function launchConfetti(){

    for(let i=0;i<180;i++){

        const confetti=document.createElement("div");

        confetti.innerHTML=["🎉","✨","💖","💕","❤️","🌸"][Math.floor(Math.random()*6)];

        confetti.style.position="fixed";

        confetti.style.left=Math.random()*100+"vw";

        confetti.style.top="-30px";

        confetti.style.fontSize=(Math.random()*18+14)+"px";

        confetti.style.pointerEvents="none";

        confetti.style.zIndex="999999";

        document.body.appendChild(confetti);

        const duration=Math.random()*3+3;

        requestAnimationFrame(()=>{

            confetti.style.transition=duration+"s linear";

            confetti.style.transform=

            `translateY(${window.innerHeight+150}px)
             rotate(${Math.random()*1080}deg)`;

        });

        setTimeout(()=>{

            confetti.remove();

        },duration*1000);

    }

}
function rainingHearts(){

    for(let i=0;i<80;i++){

        setTimeout(()=>{

            const heart=document.createElement("div");

            heart.innerHTML="💖";

            heart.style.position="fixed";

            heart.style.left=Math.random()*100+"vw";

            heart.style.top="-50px";

            heart.style.fontSize=(Math.random()*30+20)+"px";

            heart.style.pointerEvents="none";

            heart.style.zIndex="99999";

            document.body.appendChild(heart);

            requestAnimationFrame(()=>{

                heart.style.transition="6s linear";

                heart.style.transform=

                `translateY(${window.innerHeight+120}px)
                 rotate(${Math.random()*720}deg)`;

                heart.style.opacity=".2";

            });

            setTimeout(()=>{

                heart.remove();

            },6000);

        },i*120);

    }

}
function showLovePopup(){

    const popup=document.createElement("div");

    popup.className="love-popup";

    popup.innerHTML=`

    <div class="love-popup-box">

        <h2>❤️ Forever Laila ❤️</h2>

        <p>

        Thank you for making my life beautiful.

        Every smile of yours is a blessing.

        Every moment with you is priceless.

        No matter where life takes us,

        my heart will always belong to you.

        ❤️

        </p>

        <button id="closeLovePopup">

        I Love You Too ❤️

        </button>

    </div>

    `;

    document.body.appendChild(popup);

    document

    .getElementById("closeLovePopup")

    .onclick=()=>{

        popup.remove();

    };

}
setTimeout(()=>{

if(giftOpened){

showLovePopup();

}

},3000);
function createSparkles(){

    setInterval(()=>{

        const star=document.createElement("div");

        star.innerHTML="✨";

        star.style.position="fixed";

        star.style.left=Math.random()*100+"vw";

        star.style.top=Math.random()*100+"vh";

        star.style.pointerEvents="none";

        star.style.opacity=".7";

        star.style.fontSize=(Math.random()*10+12)+"px";

        star.style.transition="2s";

        document.body.appendChild(star);

        requestAnimationFrame(()=>{

            star.style.transform="scale(2)";

            star.style.opacity="0";

        });

        setTimeout(()=>{

            star.remove();

        },2000);

    },400);

}

createSparkles();
