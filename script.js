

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
let messageText = [
    "Heyy...",
    "I don't really know how to start this, but I want you to know something",
    
    "Ever since I ever met you, you have become someone special to me",
    "Your smile, your laugh your kindness and the little thing you do make my day become more beautiful",

    "I don't expect anything from you.",
    "I just wanted to be honest about how I feel",

    "Thank you for being someone who made my days a little brighter",

    "mdakdak...",
];
let messageIndex = 0;
let charIndex = 0;

function typeWriter() {
    if (titleIndex < titleText.length) {
        document.getElementById("paperTitle").innerHTML += titleText.charAt(titleIndex);
        titleIndex++;
        setTimeout(typeWriter, 70);
    }else{
        typeMessage();
    }
}

function typeMessage(index){
    let message = document.getElementById("message");
    if(charIndex < messageText[messageIndex].length){
        message.innerHTML += 
        messageText[messageIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeMessage,70);
        
    }else{
        setTimeout(()=>{
            message.innerHTML += "<br><br>";
            messageIndex++;
            charIndex = 0;
            if(messageIndex < messageText.length){
                typeMessage();
            }
        },2000)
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

function tapGift(){
    giftTap++;
    document.getElementById("tapText").innerHTML =
    messages[giftTap -1];

    let gift = document.querySelector('.gift-box');

    gift.classList.remove("shake");
    void gift.offsetWidth;
    gift.classList.add("shake");

    if(giftTap >=4){     

        gift.classList.add("gift-open");
        gift.innerHTML = "💥"
                
                
        setTimeout(()=>{
            document.getElementById('letter').style.display='block'
            gift.style.display = "none";


        },500)
    }
}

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