/* ======================================
   MATRIX RAIN
====================================== */

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
const fontSize = 18;

let columns = Math.floor(canvas.width / fontSize);
let drops = [];

function initDrops() {
    columns = Math.floor(canvas.width / fontSize);
    drops = [];

    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * canvas.height;
    }
}

initDrops();

function drawMatrix() {

    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle = "#00ff66";
    ctx.font = fontSize + "px monospace";

    for(let i=0;i<drops.length;i++){

        const text = chars[Math.floor(Math.random()*chars.length)];

        ctx.fillText(text,i*fontSize,drops[i]);

        if(drops[i] > canvas.height && Math.random()>0.98){

            drops[i]=0;

        }

        drops[i]+=fontSize;

    }

}

setInterval(drawMatrix,35);

/* ======================================
   TERMINAL TYPING
====================================== */

const terminal = document.getElementById("terminalText");

const lines = [

"Initializing Birthday Protocol...",

"",

"[OK] Connecting Secure Server",

"[OK] Loading Birthday Database",

"[OK] Searching Target",

"",

"> TARGET FOUND",

"> NAME : STELLA ❤️",

"> STATUS : ONLINE",

"",

"Decrypting Secret Birthday Message",

"",

"█░░░░░░░░░ 10%",

"███░░░░░░░ 30%",

"█████░░░░░ 50%",

"███████░░░ 70%",

"█████████░ 90%",

"██████████ 100%",

"",

"> ACCESS GRANTED"

];

let currentLine = 0;

function typeLine(){

    if(currentLine >= lines.length){

        setTimeout(showBirthday,1500);

        return;

    }

    const row = document.createElement("div");

    terminal.appendChild(row);

    let i = 0;

    const typing = setInterval(()=>{

        row.innerHTML += lines[currentLine].charAt(i);

        i++;

        if(i >= lines[currentLine].length){

            clearInterval(typing);

            currentLine++;

            setTimeout(typeLine,250);

        }

    },35);

}

typeLine();
/* ======================================
   FLASH EFFECT
====================================== */

function flash(){

    const flash=document.getElementById("flash");

    flash.style.opacity="1";

    setTimeout(()=>{

        flash.style.opacity="0";

    },250);

}

/* ======================================
   ROMANTIC PAGE
====================================== */

const birthdayMessage=`HAII SAYANGG ❤️

HAPPY BIRTHDAYY BYYYYY!!!   

Semoga semua doa dan impian kamu di tahun ini tercapai yaaa.

Terima kasih sudah hadir di hidup akuu, semoga kita tetep bersamaa sampai seterus nya yaaa, yg pastinya tanpa ada berantem berantem lagii

Semoga senyum kamu hari ini lebih indah dari hari-hari sebelumnya.

Sehat selalu yaaa byyy, semoga makin dilancarkan juga yaa rezeki nyaa makin banyakkk duitt nya biar bisa beliin aku mazda hahaha bercanda

Pokoknya aku sayangg bangettt sama kamuu,

I Love You ❤️    -baskara ganteng`;

let msgIndex=0;

function typeMessage(){

    const target=document.getElementById("birthdayMessage");

    target.innerHTML="";

    const typing=setInterval(()=>{

        target.innerHTML+=birthdayMessage.charAt(msgIndex);

        msgIndex++;

        if(msgIndex>=birthdayMessage.length){

            clearInterval(typing);

        }

    },40);

}

function showBirthday(){

    document.body.classList.add("glitch");

    flash();

    setTimeout(()=>{

        document.body.classList.remove("glitch");

        document.getElementById("terminal").style.display="none";

        canvas.style.display="none";

        document.getElementById("birthdayPage").classList.add("active");

        document.querySelector(".content").classList.add("fade");

        typeMessage();

        startGallery();

        startHearts();
        
        startParticles();

    },600);

}

/* ======================================
   PHOTO GALLERY
====================================== */

const photos=[

"assets/photos/1.jpg",

"assets/photos/2.jpg",

"assets/photos/3.jpg",

"assets/photos/4.jpg",

"assets/photos/5.jpg",

];

let photoIndex=0;

function startGallery(){

    const img=document.getElementById("photo");

    img.src=photos[0];

    setInterval(()=>{

        photoIndex++;

        if(photoIndex>=photos.length){

            photoIndex=0;

        }

        img.src=photos[photoIndex];

    },3000);

}

/* ======================================
   HEART ANIMATION
====================================== */

function startHearts(){

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="💖";

        heart.style.left=Math.random()*100+"vw";

        heart.style.fontSize=(20+Math.random()*30)+"px";

        heart.style.animationDuration=(4+Math.random()*3)+"s";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },7000);

    },300);

}
/* ======================================
   MUSIC
====================================== */

const music = document.getElementById("music");
const giftButton = document.getElementById("giftButton");

giftButton.addEventListener("click", () => {

    music.play();

    confetti();

    showLetter();

    giftButton.innerHTML = "❤️ I LOVE YOU STELLA ❤️";

});

/* ======================================
   CONFETTI
====================================== */

function confetti(){

    for(let i=0;i<150;i++){

        const piece=document.createElement("div");

        const emoji=["🎉","✨","💖","🎊","🌸","🎂"];

        piece.innerHTML=emoji[Math.floor(Math.random()*emoji.length)];

        piece.style.position="fixed";

        piece.style.left=Math.random()*100+"vw";

        piece.style.top="-40px";

        piece.style.fontSize=(18+Math.random()*20)+"px";

        piece.style.transition="5s linear";

        piece.style.zIndex="9999";

        document.body.appendChild(piece);

        setTimeout(()=>{

            piece.style.transform=
            `translateY(${window.innerHeight+100}px)
             rotate(${Math.random()*1080}deg)`;

        },50);

        setTimeout(()=>{

            piece.remove();

        },5000);

    }

}

/* ======================================
   EXTRA GLITCH
====================================== */

function screenGlitch(){

    let count=0;

    const glitch=setInterval(()=>{

        document.body.style.filter=
        Math.random()>0.5 ?
        "brightness(1.4)" :
        "contrast(1.3)";

        count++;

        if(count>8){

            clearInterval(glitch);

            document.body.style.filter="none";

        }

    },60);

}

const oldShowBirthday = showBirthday;

showBirthday = function(){

    screenGlitch();

    oldShowBirthday();

};
/* ======================================
   LOVE LETTER
====================================== */

const letter = `

Happy Birthday Stella ❤️

Hari ini adalah hari yang spesial,
karena hari ini seseorang yang sangat berarti buat aku bertambah umur.

Semoga semua impian kamu tercapai.

Semoga kamu selalu sehat.

Semoga kamu selalu bahagia.

Terima kasih sudah menjadi bagian dari hidup aku.

Aku minta maaf kalau selama ini masih banyak kurangnya.

Aku cuma pengen lihat kamu terus tersenyum.

Happy Birthday once again ❤️

I Love You.

`;

let letterIndex = 0;

function showLetter(){

    const box = document.getElementById("letter");

    const target = document.getElementById("letterText");

    box.style.display="block";

    target.innerHTML="";

    letterIndex=0;

    const typing=setInterval(()=>{

        target.innerHTML+=letter.charAt(letterIndex);

        letterIndex++;

        if(letterIndex>=letter.length){

            clearInterval(typing);

        }

    },35);

}
/* ======================================
   ROMANTIC PARTICLES
====================================== */

function startParticles(){

    const container=document.getElementById("particles");

    setInterval(()=>{

        const p=document.createElement("div");

        p.className="particle";

        p.style.left=Math.random()*100+"vw";

        p.style.animationDuration=(6+Math.random()*5)+"s";

        p.style.width=(4+Math.random()*8)+"px";

        p.style.height=p.style.width;

        container.appendChild(p);

        setTimeout(()=>{

            p.remove();

        },11000);

    },180);

}