// Letak ni dekat bahagian paling atas script.js
let name = localStorage.getItem('playerName') || "Awak";

function goname() {
    window.location.href = 'name.html';
}

function saveName() {
    let name = document.getElementById('nameInput').value;
    if (name.trim() === '') {
        alert('Please enter a name 🌸.');
    } else {
        localStorage.setItem('playerName', name);
        window.location.href = 'greeting.html'; 
    }
}

function goToGift() {
    window.location.href = 'gift.html'; 
}


let titleText = "I wrote something for you"; 
let titleIndex = 0;
let pages = [
    
    ``, 
    
    // Page 2: Ayat panjang bahagian 1
    `Heyy ${name}...\nI don't really know how to start this,
    \nbut I want you to know something.
    \n\nEver since I met you,
    \nyou have become someone special to me.`,
    
    // Page 3: Ayat panjang bahagian 2
    `Your smile... your laugh...
    \nyour kindness and the little things you do
    \nmake my days become more beautiful.
    \n\nThank you for being someone who made my days a little brighter.`,
    
    // Page 4: Confess (Ada butang YES/NO)
    `I don't expect anything from you.
    \nI just wanted to be honest about how I feel.
    \n\nSo... will you be mine?`
];
let currentPage = 0;
let charIndex = 0;
let typingActive = false;

function typeWriter() {
    if(currentPage === 0){
        if (titleIndex < titleText.length) {
            document.getElementById("paperTitle").innerHTML += titleText.charAt(titleIndex);
            titleIndex++;
            setTimeout(typeWriter, 70);
        } else {
            document.querySelector(".page-button").classList.add("show");
            updateButtons();
            typeMessage();
        }
    } else {
        document.getElementById("paperTitle").innerHTML = "";
        typeMessage();

    }
}
function typeMessage() {
    let message = document.getElementById("message");
    
    // Cek jika page 1, terus tunjuk butang tanpa taip apa-apa teks
    if (currentPage === 0) {
        document.querySelector(".page-button").classList.add("show");
        updateButtons();
        return;
    }

    if (charIndex < pages[currentPage].length) {
        if (pages[currentPage].charAt(charIndex) === '\n') {
            message.innerHTML += "<br>";
        } else {
            message.innerHTML += pages[currentPage].charAt(charIndex);
        }
        charIndex++;
        setTimeout(typeMessage, 40);
    } else {
        document.querySelector(".page-button").classList.add("show");
        updateButtons();
    }
}

function createFlowers() {
    let flower = document.createElement("div");
    flower.className = "flower";
    flower.innerHTML = "🌸";
    flower.style.left = Math.random() * window.innerWidth + "px";
    flower.style.animationDuration = (4 + Math.random() * 4) + "s";
    flower.style.fontSize = (15 + Math.random() * 20) + "px";
    flower.style.opacity = Math.random();
    document.body.appendChild(flower);
    setTimeout(function() { flower.remove(); }, 8000);
}
setInterval(createFlowers, 500);

function createstars() {
    let star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.animationDuration = (1 + Math.random() * 3) + "s";
    star.style.animationDelay = (Math.random() * 3) + 's';
    document.body.appendChild(star);
}

for (let i = 0; i<80; i++){
    createstars()
}

let giftTap = 0;
let messages = [
    "hmmmm... i wonder what inside🤔..",
    "Hey! be gentle...",
    "i'm getting nervous....",
    "okyyy here it comee... muehhehehehe"
];

function tapGift() {
    let gift = document.querySelector('.gift-box');
    if (gift.classList.contains('open')) return;

    giftTap++;
    if (giftTap <= 4) {
        document.getElementById("tapText").innerHTML = messages[giftTap - 1];
    }

    gift.classList.remove("shake");
    void gift.offsetWidth;
    gift.classList.add("shake");

    if (giftTap >= 4) {
        gift.classList.remove("shake");
        gift.classList.add("open");

        setTimeout(() => {
            document.getElementById('letterpop').classList.add("show");
            setTimeout(() => {
                document.getElementById("giftBox").classList.add("hide");
            }, 1000);
            document.querySelector(".intro").classList.add("hide");
        }, 1000);
    }
}
function openLetter() {
    let envelope = document.querySelector(".envelope");
    let paper = document.querySelector(".paper");
    let hint = document.getElementById("hintText");

    if (hint) hint.style.display = "none";

    document.querySelector(".page-button")?.classList.remove("show");
    
    // 1. Buka flap sampul
    envelope.classList.add("open");
    paper.classList.add("show");

    // 2. Tarik kertas geluncur naik ke atas sikit dari sampul
    setTimeout(() => { 
        paper.classList.add("pull-out"); 
    }, 400);

    // 3. Kertas kembang kat tengah & Sampul FADE OUT kat belakang
    setTimeout(() => {
        paper.classList.add("expand");
        envelope.classList.add("hide"); 

        let giftWelcome = document.getElementById("giftWelcome");
        if (giftWelcome) giftWelcome.style.display = "none";
        
        setTimeout(() => {
            typeWriter();
            updateButtons();
        }, 1000);
    }, 1400);
}

function nextPage() {
    if (currentPage < pages.length - 1) {
        currentPage++;
        charIndex = 0;
        document.getElementById("message").innerHTML = "";
        document.getElementById("paperTitle").innerHTML = ""
        typeMessage();
        updateButtons();
    }
}

function previousPage() {
    if (currentPage > 0) {
        currentPage--;
        charIndex = 0;
        document.getElementById("message").innerHTML = "";

        if (currentPage === 0){
            document.getElementById("paperTitle").innerHTML = titleText;
        } else {
            document.getElementById("paperTitle").innerHTML = ""
        }
        typeMessage();
        updateButtons();
    }
}function updateButtons() {
    let prev = document.getElementById("prevBtn");
    let next = document.getElementById("nextBtn");
    let pageButtons = document.querySelector(".page-button");
    let answer = document.getElementById("answerButtons");

    // FIX: Ambil jumlah mukasurat terus dari Array 'pages' kitak
    // (Mun nama array kitak 'messages' atau 'letterPages', tukar nama 'pages' kat bawah tok)
    let total = typeof pages !== "undefined" ? pages.length : 4; 

    // Semak samada page sekarang ialah page TERAKHIR
    let isLastPage = (currentPage === total - 1);

    if (isLastPage) {
        // --- PAGE TERAKHIR (Confess) ---
        if (pageButtons) pageButtons.classList.remove("show");
        if (prev) prev.style.display = "none";
        if (next) next.style.display = "none";

        // Tunjukkan YESS / NO
        if (answer) {
            answer.style.display = "flex";
            answer.classList.add("show");
        }
    } else {
        // --- PAGE BIASA ---
        if (answer) {
            answer.style.display = "none";
            answer.classList.remove("show");
        }

        if (pageButtons) pageButtons.classList.add("show");

        // Page 1 sorok Previous, Page 2+ tunjuk
        if (prev) prev.style.display = (currentPage === 0) ? "none" : "inline-block";
        if (next) next.style.display = "inline-block";
    }
}

function answerYes() {
    document.getElementById("answerButtons").classList.add("hide");
    document.querySelector(".paper").classList.add("fade-out");
    
    setTimeout(() => { document.querySelector(".paper").style.display = "none"; }, 1500);
    // KOD DAH DIBETULKAN (.style cuma sekali sahaja):
    setTimeout(() => { document.getElementById("answerButtons").style.display = "none"; }, 600);
    
    document.querySelector(".paper").classList.add("love");
    document.body.classList.add("love");
    
    for (let i = 0; i < 150; i++) { setTimeout(createFlowers, i * 40); }
    for (let i = 0; i < 200; i++) { setTimeout(createPetal, i * 50); }
    
    // Aktifkan pokok sakura
    let tree = document.querySelector(".sakura-tree");
    if(tree) {
        tree.classList.add("show");
    }

    let ending = document.getElementById("endingMessage");

    setTimeout(() => {
        ending.innerHTML = `
            <h1>❤️</h1>
            <h2>You said YES...</h2>
            <p>You just made me the happiest person today.</p>
            <p>Thank you... I promise I'll treasure this moment forever.</p>
        `;
        ending.classList.add("show");
    }, 1600);

    setInterval(loveFirework, 1500);
}

function answerNo() {
    document.getElementById("answerButtons").classList.add("hide");
    document.querySelector(".paper").classList.add("fade-out");

    setTimeout(() => { document.querySelector(".paper").style.display = "none"; }, 1500);
    setTimeout(() => { document.getElementById("answerButtons").style.display = "none"; }, 600);

    let ending = document.getElementById("endingMessage");
    setTimeout(() => {
        ending.innerHTML = `
            <h1>🥺</h1>
            <h2>Are you sure?</h2>
            <p>It's okay... Thank you for being honest with me.</p>
        `;
        ending.classList.add("show");
    }, 1600);
}

function createPetal() {
    let petal = document.createElement("div");
    petal.innerHTML = "🌸";
    petal.className = "petal";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = (4 + Math.random() * 5) + "s";
    document.body.appendChild(petal);
    setTimeout(() => { petal.remove(); }, 8000);
}

function loveFirework() {
    let x = Math.random() * 80 + 10;
    let y = Math.random() * 60 + 10;
    for (let i = 0; i < 12; i++) {
        let heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.className = "fire-heart";
        heart.style.left = x + "%";
        heart.style.top = y + "%";
        heart.style.setProperty("--x", (Math.random() * 200 - 100) + "px");
        heart.style.setProperty("--y", (Math.random() * 200 - 100) + "px");
        document.body.appendChild(heart);
        setTimeout(() => { heart.remove(); }, 1500);
    }
}