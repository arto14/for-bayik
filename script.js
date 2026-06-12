
// ==========================
// OPENING SCREEN
// ==========================

const startBtn = document.getElementById("startBtn");
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");
const music = document.getElementById("bgMusic");

startBtn.addEventListener("click", () => {

    music.play();

    opening.style.opacity = "0";

    setTimeout(() => {

        opening.style.display = "none";

        mainContent.style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        startTyping();

    }, 1000);

});

// ==========================
// COUNTER
// ==========================

const startDate = new Date("2025-10-16T00:00:00");

function updateCounter() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(
        diff / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        diff / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        diff / (1000 * 60)
    );

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;

}

updateCounter();

setInterval(updateCounter, 1000);

// ==========================
// OUR STORY TYPING EFFECT
// ==========================

const storyText = `

Kalau ada yang bertanya bagaimana semua ini dimulai,
mungkin jawabannya cukup sederhana.

Roblox.

Ya, sebuah game yang mempertemukan dua orang asing
yang saat itu sama-sama tidak tahu bahwa pertemuan kecil tersebut
akan menjadi awal dari sebuah cerita yang begitu berarti.

Di antara banyaknya pemain yang ada,
aku bertemu denganmu.

Awalnya hanya sebatas bermain bersama dan mengobrol seperti teman pada umumnya.

Namun ternyata,
semesta punya rencana yang berbeda.

Karena setelah pertemuan itu,
ada sesuatu yang membuatku ingin mengenalmu lebih jauh.

Aku memberanikan diri mengirim pesan kepadamu melalui Instagram.

Sebuah pesan sederhana yang saat itu mungkin terlihat biasa saja.

Padahal aku tidak tahu bahwa pesan itu akan menjadi awal
dari banyak cerita yang kita miliki hari ini.

Dari pesan-pesan singkat,
kita mulai saling mengenal.

Dari sekadar membalas story,
bertukar kabar,
hingga akhirnya menghabiskan waktu berjam-jam untuk mengobrol.

Hari-hari terasa lebih menyenangkan
karena selalu ada pesan darimu yang kutunggu.

Lalu hadir panggilan-panggilan panjang
yang tanpa sadar menjadi bagian dari rutinitas kita.

Kita berbicara tentang banyak hal.

Tentang hari yang melelahkan.

Tentang hal-hal kecil yang membuat kita tertawa.

Tentang mimpi-mimpi yang ingin kita capai.

Dan tentang kehidupan yang perlahan mulai kita ceritakan satu sama lain.

Meskipun terpisah oleh jarak
antara Jakarta dan Medan,
aku selalu merasa dekat setiap kali mendengar suaramu.

Entah sejak kapan,
aku mulai merasa nyaman.

Entah sejak kapan,
aku mulai menunggu pesanmu.

Dan entah sejak kapan pula,
aku mulai menyadari bahwa perasaanku kepadamu
tidak lagi sekadar pertemanan.

Sampai akhirnya tiba hari di mana
aku harus memilih antara memendam perasaan ini
atau memberanikan diri untuk jujur.

Dan untuk pertama kalinya,
dengan jantung yang berdebar lebih kencang dari biasanya,
aku mengungkapkan semuanya melalui sebuah panggilan.

Aku masih ingat bagaimana gugupnya saat itu.

Aku tidak tahu apa yang akan terjadi setelahnya.

Aku tidak tahu bagaimana jawabanmu.

Tetapi aku tahu satu hal.

Aku tidak ingin kehilangan kesempatan
untuk mengatakan bahwa aku menyukaimu.

Dan ternyata,
keputusan itu menjadi salah satu keputusan terbaik
yang pernah aku ambil.

Karena sejak saat itu,
kita bukan lagi dua orang asing
yang dipertemukan oleh sebuah game.

Kita menjadi dua orang
yang memilih untuk berjalan bersama.

Dan sejak tanggal 16 Oktober 2025,
perjalanan indah ini dimulai.

Terima kasih karena sudah hadir dalam hidupku, Bayik.

💙
`;

let i = 0;

function startTyping() {

    const target = document.getElementById("typingText");

    target.innerHTML = "";

    function typing() {

        if (i < storyText.length) {

            target.innerHTML += storyText.charAt(i);

            i++;

            setTimeout(typing, 20);

        }

    }

    typing();

}

// ==========================
// REASONS
// ==========================

const reasons = [

"Karena kamu selalu membuat hariku lebih baik 💙",

"Karena kamu selalu mendengarkan ceritaku ❤️",

"Karena kamu selalu ada saat aku membutuhkanmu 💙",

"Karena senyummu selalu berhasil membuatku tenang 😊",

"Karena kamu adalah rumah meskipun terpisah jarak 🏠",

"Karena kamu membuat Jakarta dan Medan terasa dekat ✨",

"Karena kamu membuat hari biasa menjadi istimewa ❤️",

"Karena kamu adalah orang pertama yang ingin aku cari saat senang 💙",

"Karena kamu adalah orang yang ingin aku dengar suaranya saat sedih ❤️",

"Karena kamu percaya kepadaku 💙",

"Karena kamu menerima kekuranganku ❤️",

"Karena kamu selalu sabar menghadapi aku 😭",

"Karena kamu membuatku ingin menjadi pribadi yang lebih baik 💙",

"Karena kamu adalah Bayik yang paling spesial ❤️",

"Karena aku tidak bisa membayangkan hari-hariku tanpa kamu 💙"

];

function showReason() {

    const random =
        Math.floor(
            Math.random() * reasons.length
        );

    document.getElementById("reasonText").innerHTML =
        reasons[random];

}

// ==========================
// GALLERY ANIMATION
// ==========================

const images = document.querySelectorAll(".gallery-grid img");

images.forEach(img => {

    img.addEventListener("click", () => {

        img.classList.toggle("zoomed");

    });

});

// ==========================
// HEART EFFECT
// ==========================

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "💙";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    let pos = 100;

    const interval = setInterval(() => {

        pos--;

        heart.style.top = pos + "vh";

        if (pos < -10) {

            clearInterval(interval);

            heart.remove();

        }

    }, 40);

}

setInterval(createHeart, 2500);

// ==========================
// CONSOLE MESSAGE
// ==========================

console.log(`
=================================

Untuk Bayik 💙

Dari Mamas

Happy 8 Month Anniversary ❤️

=================================
`);
