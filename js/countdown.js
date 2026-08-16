/*==========================================
 Forever Laila ❤️
 Love Countdown
==========================================*/

// ==========================================
// IMPORTANT
// Change this date to your special day.
// Format:
// Year, Month(0-11), Day, Hour, Minute
// Example:
// 2025, 6, 14, 0, 0
// ==========================================

const loveDate = new Date(
    2026,
    5,   // June (months are 0-based, so June = 5)
    28,
    13,  // 1 PM
    20,  // 20 minutes
    0
);
const dayElement =
document.getElementById("days");

const hourElement =
document.getElementById("hours");

const minuteElement =
document.getElementById("minutes");

const secondElement =
document.getElementById("seconds");

function updateLoveTimer(){

    const now = new Date();

    const difference =
        now - loveDate;

    if(difference < 0){

        dayElement.innerHTML="00";
        hourElement.innerHTML="00";
        minuteElement.innerHTML="00";
        secondElement.innerHTML="00";

        return;

    }

    const totalSeconds =
        Math.floor(difference/1000);

    const days =
        Math.floor(totalSeconds/86400);

    const hours =
        Math.floor(
        (totalSeconds%86400)/3600
        );

    const minutes =
        Math.floor(
        (totalSeconds%3600)/60
        );

    const seconds =
        totalSeconds%60;

    dayElement.innerHTML =
        days.toString().padStart(2,"0");

    hourElement.innerHTML =
        hours.toString().padStart(2,"0");

    minuteElement.innerHTML =
        minutes.toString().padStart(2,"0");

    secondElement.innerHTML =
        seconds.toString().padStart(2,"0");

}

updateLoveTimer();

setInterval(updateLoveTimer,1000);
/*==========================================
 Love Meter
==========================================*/

const meterButton =
document.getElementById("measureLove");

const fill =
document.querySelector(".fill");

const percentage =
document.getElementById("lovePercentage");

meterButton.addEventListener("click",()=>{

    meterButton.disabled=true;

    let value=0;

    const animation=
    setInterval(()=>{

        value++;

        fill.style.width=value+"%";

        percentage.innerHTML=value+"%";

        if(value>=100){

            clearInterval(animation);

            percentage.innerHTML="∞ ❤️";

            fill.style.width="100%";

            meterButton.innerHTML=
            "Forever Infinite ❤️";

            createMeterHearts();

        }

    },35);

});
function createMeterHearts(){

    for(let i=0;i<40;i++){

        const heart=
        document.createElement("div");

        heart.innerHTML="💖";

        heart.style.position="fixed";

        heart.style.left=
        Math.random()*100+"vw";

        heart.style.bottom="-40px";

        heart.style.fontSize=
        (Math.random()*20+18)+"px";

        heart.style.pointerEvents="none";

        heart.style.zIndex="999999";

        document.body.appendChild(heart);

        requestAnimationFrame(()=>{

            heart.style.transition=
            "5s linear";

            heart.style.transform=
            `translateY(-120vh)
             rotate(${Math.random()*720}deg)`;

            heart.style.opacity="0";

        });

        setTimeout(()=>{

            heart.remove();

        },5000);

    }

}
/*==========================================
 Anniversary Checker
==========================================*/

function anniversaryMessage(){

    const today = new Date();

    if(
        today.getDate()===loveDate.getDate() &&
        today.getMonth()===loveDate.getMonth()
    ){

        setTimeout(()=>{

            alert(

`❤️ Happy Anniversary ❤️

Dear Laila,

Another beautiful year has passed,
and I still fall in love with you
every single day.

Happy Anniversary!

❤️ Forever Yours ❤️`

);

        },2500);

    }

}

anniversaryMessage();
/*==========================================
 Countdown Animation
==========================================*/

const boxes =
document.querySelectorAll(".timer div");

setInterval(()=>{

    boxes.forEach(box=>{

        box.classList.add("pulse");

        setTimeout(()=>{

            box.classList.remove("pulse");

        },900);

    });

},1000);
