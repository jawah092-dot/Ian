// =========================
// Countdown
// =========================

const targetDate = new Date("July 7, 2026 00:00:00").getTime();

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

setInterval(() => {

    const now = new Date().getTime();

    const distance = targetDate - now;

    if(distance <= 0){

        days.innerHTML = "00";
        hours.innerHTML = "00";
        minutes.innerHTML = "00";
        seconds.innerHTML = "00";

        document.querySelector(".subtitle").innerHTML =
        "🎉 Selamat Ulang Tahun Dede 🎂";

        return;
    }

    days.innerHTML = Math.floor(distance/(1000*60*60*24));

    hours.innerHTML =
    Math.floor((distance%(1000*60*60*24))/(1000*60*60));

    minutes.innerHTML =
    Math.floor((distance%(1000*60*60))/(1000*60));

    seconds.innerHTML =
    Math.floor((distance%(1000*60))/1000);

},1000);

// =========================
// Tombol Surat
// =========================

const openBtn = document.getElementById("openBtn");
const letter = document.getElementById("letter");

openBtn.addEventListener("click",()=>{

    letter.classList.add("show");

    letter.scrollIntoView({
        behavior:"smooth"
    });

});
// =========================
// Efek Hati
// =========================

const hearts = document.getElementById("hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💖";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.animationDuration =
    (Math.random()*3+4)+"s";

    heart.style.fontSize =
    (Math.random()*20+15)+"px";

    hearts.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },7000);

}

setInterval(createHeart,300);

// =========================
// Efek Balon
// =========================

const balloons = document.getElementById("balloons");

function createBalloon(){

    const balloon = document.createElement("div");

    balloon.classList.add("balloon");

    balloon.style.left =
    Math.random()*100+"vw";

    balloon.style.background =
    ["#ff69b4","#ff99cc","#ffc0cb","#ff85a2"]
    [Math.floor(Math.random()*4)];

    balloons.appendChild(balloon);

    setTimeout(()=>{
        balloon.remove();
    },12000);

}

setInterval(createBalloon,1800);
// =========================
// Kembang Api Sederhana
// =========================

const fireBtn = document.getElementById("fireworkBtn");

fireBtn.addEventListener("click",()=>{

    for(let i=0;i<40;i++){

        const spark=document.createElement("div");

        spark.innerHTML="✨";

        spark.style.position="fixed";
        spark.style.left=(window.innerWidth/2)+"px";
        spark.style.top=(window.innerHeight/2)+"px";
        spark.style.fontSize=(Math.random()*20+15)+"px";
        spark.style.pointerEvents="none";
        spark.style.zIndex="9999";

        document.body.appendChild(spark);

        const x=(Math.random()-0.5)*700;
        const y=(Math.random()-0.5)*700;

        spark.animate([
            {
                transform:"translate(0,0)",
                opacity:1
            },
            {
                transform:`translate(${x}px,${y}px)`,
                opacity:0
            }
        ],{
            duration:1800,
            easing:"ease-out"
        });

        setTimeout(()=>{
            spark.remove();
        },1800);

    }

    alert("❤️ Love Youuu Dede ❤️");
});

// =========================
// Pesan di Console
// =========================

console.log("Happy Birthday Dede ❤️");
console.log("Made with Love by Ian");