/* ===========================================
   INITIALIZATION
=========================================== */

AOS.init({
    duration: 1000,
    once: true
});

/* ===========================================
   ELEMENT
=========================================== */

const envelope = document.querySelector(".envelope");
const envelopeTop = document.querySelector(".top");
const letter = document.querySelector(".letter");

const openBtn = document.getElementById("openBtn");

const letterSection = document.getElementById("letter-section");

const gallery = document.getElementById("gallery");

const ending = document.getElementById("ending");

const typingText = document.getElementById("typingText");

const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

const loveButton = document.getElementById("loveButton");

const heartContainer = document.getElementById("heartContainer");

/* ===========================================
   MUSIC
=========================================== */

let musicPlaying = false;

musicBtn.addEventListener("click", () => {

    if (musicPlaying) {

        music.pause();

        musicPlaying = false;

        musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';

    } else {

        music.play();

        musicPlaying = true;

        musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';

    }

});

/* ===========================================
   LETTER CONTENT
=========================================== */

const message = `

Selamat ulang tahun, Mama tercinta. ❤️

Hari ini adalah hari yang sangat istimewa karena Tuhan telah memberikan satu tahun lagi dalam kehidupan Mama. Echel sangat bersyukur memiliki seorang ibu seperti Mama yang selalu hadir dengan kasih, perhatian, doa, dan pengorbanan yang tidak pernah habis untuk keluarga. Terima kasih untuk setiap pelukan yang menenangkan, setiap nasihat yang menguatkan, dan setiap doa yang selalu Mama panjatkan untuk Echel, bahkan ketika Echel tidak menyadarinya.

Mama adalah sosok yang selalu mengajarkan Echel tentang kasih, kesabaran, dan ketulusan. Tidak ada yang bisa membalas semua pengorbanan yang telah Mama berikan sejak Echel kecil hingga sekarang. Echel mungkin belum bisa menjadi anak yang sempurna, dan mungkin masih sering membuat Mama khawatir atau kecewa. Untuk semua itu, Echel minta maaf dan berterima kasih karena Mama selalu menerima dan menyayangi Echel tanpa syarat.

Di usia Mama yang baru ini, Echel berdoa semoga Tuhan Yesus senantiasa memberkati setiap langkah Mama. Kiranya Tuhan memberikan kesehatan yang baik, umur yang panjang, hati yang penuh damai, sukacita yang melimpah, serta kekuatan dalam menjalani setiap hari. Semoga segala harapan dan doa Mama dapat terwujud pada waktu yang terbaik menurut kehendak Tuhan.

Echel juga berdoa agar Tuhan selalu melindungi Mama ke mana pun melangkah, menjauhkan Mama dari segala sakit penyakit, memberikan berkat yang melimpah, dan memenuhi hidup Mama dengan kasih, kebahagiaan, serta damai sejahtera. Semoga senyum Mama selalu menghiasi setiap hari karena melihat keluarga yang terus bertumbuh dan saling mengasihi.

Terima kasih sudah menjadi ibu terbaik yang Tuhan berikan untuk Echel. Echel sangat bersyukur bisa menjadi anak Mama. Apa pun yang terjadi, Mama akan selalu memiliki tempat paling istimewa di hati Echel.

Selamat ulang tahun, Mama. Semoga Tuhan Yesus selalu menyertai, menjaga, dan memberkati Mama di setiap langkah kehidupan. Echel sayang Mama, hari ini, esok, dan selamanya. Tuhan Yesus memberkati. 🤍Semoga ucapan ini membawa sukacita dan menjadi ungkapan kasih yang indah untuk Mama. ❤️

Aku sayang Mama.

Hari ini.

Besok.

Dan selamanya.

❤️

`;

/* ===========================================
   TYPEWRITER
=========================================== */

let index = 0;

function typeWriter() {

    if (index < message.length) {

        typingText.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter, 35);

    } else {

        setTimeout(() => {

            gallery.style.display = "flex";

            gallery.scrollIntoView({

                behavior: "smooth"

            });

        }, 2500);

    }

}

/* ===========================================
   OPEN LETTER
=========================================== */

openBtn.addEventListener("click", () => {

    openBtn.style.display = "none";

    /* buka tutup amplop */

    envelopeTop.style.transform = "rotateX(180deg)";

    /* surat naik */

    setTimeout(() => {

        letter.style.bottom = "150px";

        letter.style.height = "260px";

    }, 600);

    /* zoom */

    setTimeout(() => {

        envelope.style.transform = "scale(.5)";

        envelope.style.opacity = "0";

    }, 1800);

    /* tampil surat */

    setTimeout(() => {

        document.getElementById("envelope-section").style.display = "none";

        letterSection.style.display = "flex";

        letterSection.scrollIntoView({

            behavior: "smooth"

        });

        typeWriter();

    }, 2500);

});

/*=========================================
LIGHTBOX
=========================================*/

const photos = document.querySelectorAll(".photo img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("closeLightbox");

photos.forEach(photo=>{

photo.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImage.src=photo.src;

});

});

closeLightbox.addEventListener("click",()=>{

lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.style.display="none";

}

});

/*=========================================
HEART RAIN
=========================================*/

function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.className="heart";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*25)+"px";

heart.style.animationDuration=(3+Math.random()*4)+"s";

heartContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},7000);

}

/*=========================================
LOVE BUTTON
=========================================*/

loveButton.addEventListener("click",()=>{

for(let i=0;i<120;i++){

setTimeout(()=>{

createHeart();

},i*45);

}

confetti({

particleCount:250,

spread:180,

origin:{

y:.6

}

});

});

/*=========================================
 FIREWORKS
=========================================*/


const fireworkContainer =
document.getElementById("firework-container");



function createFirework(x,y){


    const colors=[

        "#ff4d8d",
        "#ffd700",
        "#00e5ff",
        "#7cff6b",
        "#ffffff"

    ];


    for(let i=0;i<50;i++){


        const particle=document.createElement("span");


        particle.className="firework-particle";


        particle.style.left=x+"px";

        particle.style.top=y+"px";


        particle.style.background=
        colors[Math.floor(Math.random()*colors.length)];



        const angle=Math.random()*Math.PI*2;


        const distance=
        Math.random()*120+50;



        particle.style.setProperty(
            "--x",
            Math.cos(angle)*distance+"px"
        );


        particle.style.setProperty(
            "--y",
            Math.sin(angle)*distance+"px"
        );



        fireworkContainer.appendChild(particle);



        setTimeout(()=>{

            particle.remove();

        },1500);


    }


}



/*=========================================
 CONTINUOUS FIREWORKS
=========================================*/


function startContinuousFireworks(){


    setInterval(()=>{


        const x =
        Math.random() * window.innerWidth;


        const y =
        Math.random() * (window.innerHeight * 0.6);



        createFirework(x,y);



    },1200);


}

window.addEventListener("load",()=>{


    startContinuousFireworks();


});