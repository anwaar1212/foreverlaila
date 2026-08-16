/*==========================================
 Forever Laila ❤️
 Gallery
==========================================*/

const galleryImages = document.querySelectorAll(".gallery-item img");

let currentImage = 0;

const lightbox = document.createElement("div");
lightbox.className = "lightbox";

lightbox.innerHTML = `

<div class="lightbox-content">

<span class="close-lightbox">&times;</span>

<button class="prev-image">&#10094;</button>

<img src="" id="lightbox-image">

<button class="next-image">&#10095;</button>

<div class="image-counter"></div>

</div>

`;

document.body.appendChild(lightbox);

const lightboxImage =
document.getElementById("lightbox-image");

const counter =
document.querySelector(".image-counter");

const closeBtn =
document.querySelector(".close-lightbox");

const prevBtn =
document.querySelector(".prev-image");

const nextBtn =
document.querySelector(".next-image");
galleryImages.forEach((img,index)=>{

img.addEventListener("click",()=>{

currentImage=index;

showImage();

lightbox.classList.add("show");

document.body.style.overflow="hidden";

});

});
function showImage(){

lightboxImage.src=

galleryImages[currentImage].src;

counter.innerHTML=

(currentImage+1)

+

" / "

+

galleryImages.length;

}
nextBtn.onclick=()=>{

currentImage++;

if(currentImage>=galleryImages.length){

currentImage=0;

}

showImage();

};
prevBtn.onclick=()=>{

currentImage--;

if(currentImage<0){

currentImage=

galleryImages.length-1;

}

showImage();

};
function closeGallery(){

lightbox.classList.remove("show");

document.body.style.overflow="auto";

}

closeBtn.onclick=closeGallery;

lightbox.onclick=(e)=>{

if(e.target===lightbox){

closeGallery();

}

};
document.addEventListener("keydown",(e)=>{

if(!lightbox.classList.contains("show")) return;

if(e.key==="ArrowRight"){

nextBtn.click();

}

if(e.key==="ArrowLeft"){

prevBtn.click();

}

if(e.key==="Escape"){

closeGallery();

}

});
galleryImages.forEach(img=>{

img.addEventListener("dblclick",(e)=>{

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=e.clientX+"px";

heart.style.top=e.clientY+"px";

heart.style.fontSize="70px";

heart.style.pointerEvents="none";

heart.style.transition="1s";

heart.style.zIndex="999999";

document.body.appendChild(heart);

requestAnimationFrame(()=>{

heart.style.transform=

"translateY(-80px) scale(2)";

heart.style.opacity="0";

});

setTimeout(()=>{

heart.remove();

},1000);

});

});
let slideshow;

function startSlideShow(){

slideshow=setInterval(()=>{

nextBtn.click();

},4000);

}

function stopSlideShow(){

clearInterval(slideshow);

}

lightbox.addEventListener("mouseenter",

stopSlideShow);

lightbox.addEventListener("mouseleave",

startSlideShow);

galleryImages.forEach(img=>{

img.addEventListener("click",

startSlideShow);

});

closeBtn.addEventListener("click",

stopSlideShow);
let startX=0;

lightbox.addEventListener("touchstart",(e)=>{

startX=e.touches[0].clientX;

});

lightbox.addEventListener("touchend",(e)=>{

const endX=e.changedTouches[0].clientX;

if(startX-endX>60){

nextBtn.click();

}

if(endX-startX>60){

prevBtn.click();

}

});
