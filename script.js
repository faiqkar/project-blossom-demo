function startGame() {

    alert('Welcome to the game!🌸');

}


function goname() {

    window.location.href = 'name.html';

}


function saveName() {
    let name = document.getElementById('nameInput').value;

    if (name.trim() === '') {
        alert('Please enter a name🌸.');
    } else {
        localStorage.setItem('playerName', name);
        window.location.href = 'gift.html';
    }
}

function opengift() {

    document.getElementById("letter").style.display = "block";

    createFlowers();
}

let titleText = "I have something to tell you..... "
let titleIndex = 0;
let pages = [
    `Heyy...
    I don't really know how to start this ,
    but I want you to know something.`,
    
    `Ever since I ever met you, 
    you have become someone special to me.`,

    `Your smile...
    your laugh...
    your kindness and the little thing you do 
    make my day become more beautiful.`,

    `I don't expect anything from you.
    I just wanted to be honest about how I feel`,

    `Thank you for being someone who made my days a little brighter.`,

    `mdakdak...`,
];
let currentPage = 0;
let charIndex = 0;

function typeWriter() {
    if (titleIndex < titleText.length) {
        document.getElementById("paperTitle").innerHTML += titleText.charAt(titleIndex);
        titleIndex++;
        setTimeout(typeWriter, 70);
    }else{
        document.querySelector(".page-button").classList.add("show");
        updateButtons();
        typeMessage();
    }
}

function typeMessage(){
    let message = document.getElementById("message");
    if(charIndex < pages[currentPage].length){
        message.innerHTML += 
        pages[currentPage].charAt(charIndex);
        charIndex++;
        setTimeout(typeMessage,70);
    }
    else{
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
    setTimeout(function() {
        flower.remove();
    }, 8000);

}

setInterval(createFlowers, 500);

function createstars() {
    let star = document.createElement("div");
    star.className = "star";
    
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.animationDuration = (1 + Math.random() * 3) + "s";
    star.style.animationDelay = (Math.random()*3)+'s';
    document.body.appendChild(star);
}

for(let i =0; i<80; i++){
    createstars();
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

    if (giftTap <=4){
        document.getElementById("tapText").innerHTML = messages[giftTap - 1];
    }

    gift.classList.remove("shake");
    void gift.offsetWidth;
    gift.classList.add("shake");

    if (giftTap >= 4){
        gift.classList.remove("shake")
        gift.classList.add("open")

        setTimeout(() =>{
            document.getElementById('letterpop').classList.add("show");

            setTimeout(()=>{
                document.getElementById("giftBox").classList.add("hide")
            },1000);

            document.querySelector(".intro")
            .classList.add("hide");

        }, 1000)
    }
}
function openLetter(){
    let envelope = document.querySelector(".envelope");
    let paper = document.querySelector(".paper");

    document.querySelector(".page-button").classList.remove("show");

    envelope.style.overflow="visible";

    envelope.classList.add("open");

    document.getElementById("letterpop").classList.add("open")

    paper.classList.add("show");

    console.log("surat dibuka")

    setTimeout(()=>{
        paper.classList.add("pull-out");
    },200);

    setTimeout(()=>{
        paper.classList.add("expand");
        console.log(paper.className);
        setTimeout(()=>{
            envelope.classList.add("hide");
        },3000);
        setTimeout(()=>{
            typeWriter();
            updateButtons();
        },3000);
    },2200);

    
}
function typeTitle(){

    if(titleIndex < titleText.length){

        document.getElementById("paperTitle").innerHTML += titleText.charAt(titleIndex);

        titleIndex++;

        setTimeout(typeTitle,70);

    }else{

        typeWriter(); 
    }

}
function nextPage(){
    if(currentPage < pages.length-1){
        currentPage++;
        charIndex  = 0;
        document.getElementById("message").innerHTML="";
        typeMessage();
        updateButtons();
    }
    
}
function previousPage(){ 
    if(currentPage > 0){
        currentPage--;
        charIndex = 0;
        document.getElementById("message").innerHTML="";
        typeMessage();
        updateButtons();
    }
}
function updateButtons(){
    let prev = document.getElementById("prevBtn");
    let next = document.getElementById("nextBtn");

    let answer = document.getElementById("answerButtons");

    prev.style.display = "none";
    next.style.display = "none";
    answer.classList.remove("show");

    if(currentPage===0){
        next.style.display = "block";
    }
    else if(currentPage > 0 && currentPage < pages.length -1){
        prev.style.display = "block"
        next.style.display = "block"
    }
    else if(currentPage === pages.length -1){
        prev.style.display = "block";
        answer.classList.add("show");
    }

}
function answerYes(){
    document.getElementById("answerButtons").classList.add("hide");
    document.querySelector(".paper").classList.add("fade-out");
    
    setTimeout(()=>{
        document.querySelector(".paper").style.display="none";
    },1500);
    setTimeout(()=>{
        document.getElementById("answerButtons").style.display = "none";
    },600);
    document.querySelector(".paper").classList.add("love");
    document.body.classList.add("love");
    for(let i=0;i<150;i++){
        setTimeout(createFlowers,i*40)
    }

    for(let i=0;i<200;i++){
        setTimeout(createPetal,i*50);
    }
    
    document.querySelector(".sakura-tree").classList.add("show");

    let ending=document.getElementById("endingMessage");

    setTimeout(()=>{

        ending.innerHTML=`

    <h1>❤️</h1>

    <h2>You said YES...</h2>

    <p>
    You just made me
    the happiest person today.
    </p>

    <p>
    Thank you...
    I promise I'll treasure
    this moment forever.
    </p>

    `;

        ending.classList.add("show");

    },1600);

    setInterval(loveFirework,1500);

}
function answerNo(){

    document.getElementById("answerButtons")
    .classList.add("hide");
    document.querySelector(".paper").classList.add("fade-out");

    setTimeout(()=>{
        document.querySelector(".paper").style.display="none";
    },1500);
    setTimeout(()=>{
        document.getElementById("answerButtons").style.display = "none";
    },600);

    let ending = document.getElementById("endingMessage");


    ending.innerHTML = `

    <h1>🥺</h1>

    <h2>Are you sure?</h2>

    <p>
    It's okay...
    Thank you for being honest with me.
    </p>

    `;


    ending.classList.add("show");


}

function createPetal(){
    let petal=document.createElement("div");
    petal.innerHTML="🌸";
    petal.className="petal";
    petal.style.left=Math.random()*100+"vw";
    petal.style.animationDuration=
        (4+Math.random()*5)+"s";
    document.body.appendChild(petal);

    setTimeout(()=>{
        petal.remove();
    },8000)
}function loveFirework(){

    let x = Math.random()*80+10;
    let y = Math.random()*60+10;

    for(let i=0;i<12;i++){
        let heart=document.createElement("div");
        heart.innerHTML="❤️";
        heart.className="fire-heart";

        heart.style.left=x+"%";
        heart.style.top=y+"%";

        heart.style.setProperty(
        "--x",
        (Math.random()*200-100)+"px"
        );

        heart.style.setProperty(
        "--y",
        (Math.random()*200-100)+"px"
        );

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },1500);
    }
}