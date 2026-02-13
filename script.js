document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("valentineForm");
    const result = document.getElementById("result");
    const slider = document.getElementById("slider");
    const emojiInput = document.getElementById("emoji");
    const loveMeter = document.getElementById("loveMeter");
    const favoriteThing = document.getElementById("favoriteThing");
    const bgMusic = document.getElementById("bgMusic");
    const popSound = document.getElementById("popSound");
    const surpriseScreen = document.getElementById("surpriseScreen");
    const restartBtn = document.getElementById("restartBtn");
    const poemEl = document.getElementById("poem");

    const poemLines = [
        "As long as the birds are singing,",
        "As long as the fish can swim,",
        "As long as the sun keeps shining,",
        "I will love you in the bright or dim 💖"
    ];

    bgMusic.play().catch(()=>console.log("Music will play after user interaction."));

    // dynamic emoji suggestions
    const funEmojis = ["💖","💚","❤️","💘","😍"];
    setInterval(() => { emojiInput.placeholder = funEmojis[Math.floor(Math.random()*funEmojis.length)]; }, 2000);

    // slider updates love meter live
    slider.addEventListener("input", function(){
        loveMeter.style.width = slider.value + "%";
        const heartsToCreate = Math.floor(slider.value/20);
        for(let i=0;i<heartsToCreate;i++) createHeartOrConfetti();
    });

    // submit form
    form.addEventListener("submit", function(e){
        e.preventDefault();
        const name = document.getElementById("name").value || "Mystery Person";
        const emoji = emojiInput.value || "💖";
        const loveLevel = slider.value;
        const fav = favoriteThing.value;

        let sarcasm = "";
        if(loveLevel<30) sarcasm = "Hmm… you call that love? 😏";
        else if(loveLevel<70) sarcasm = "Not bad… could be better 😘";
        else sarcasm = "Wow, true love! 💚";

        let extraSarcasm = fav==="oops"?"You really had to choose that option… 😅":"";
        result.innerHTML = `Hey ${name}! ${emoji} <br>
            Your love level: ${loveLevel}% 💚 <br>
            Favorite thing about us: ${fav} <br>
            ${sarcasm} ${extraSarcasm}`;

        // play pop sound
        popSound.play();

        // spawn hearts + confetti
        for(let i=0;i<40;i++) createHeartOrConfetti();

        // cheeky alert occasionally
        if(Math.random()<0.3) alert("Warning: Heart overload incoming! 💖💚");

        // show surprise screen after 1s
        setTimeout(()=> {
            surpriseScreen.classList.add("show");
            typePoem();
        }, 1000);
    });

    // restart button
    restartBtn.addEventListener("click", ()=>{
        surpriseScreen.classList.remove("show");
        form.reset();
        loveMeter.style.width="0%";
        result.innerHTML="";
        poemEl.innerHTML="";
    });

    function createHeartOrConfetti(customColor="#20c997") {
        const el = document.createElement("div");
        if(Math.random()>0.3){
            el.classList.add("heart");
            el.innerHTML = Math.random()>0.5?"💚":"❤️";
        } else {
            el.classList.add("confetti");
            const confettiChars = ["🌑","🚒","🐨","🌸","💌"];
            el.innerHTML = confettiChars[Math.floor(Math.random()*confettiChars.length)];
        }
        el.style.left = Math.random()*100 + "vw";
        el.style.fontSize = (Math.random()*25 + 15) + "px";
        el.style.animationDuration = (Math.random()*3 + 3) + "s";
        document.body.appendChild(el);
        setTimeout(()=> el.remove(), 6000);
    }

    // continuously floating hearts/confetti
    setInterval(()=>createHeartOrConfetti(), 800);

    // typewriter effect for poem
    function typePoem() {
        poemEl.innerHTML = "";
        let lineIndex = 0;

        function typeLine() {
            if(lineIndex >= poemLines.length) return;
            let line = poemLines[lineIndex];
            let charIndex = 0;
            let lineEl = document.createElement("p");
            poemEl.appendChild(lineEl);

            let typing = setInterval(()=>{
                lineEl.textContent += line[charIndex];
                charIndex++;
                if(charIndex>=line.length) {
                    clearInterval(typing);
                    lineIndex++;
                    setTimeout(typeLine, 500); // next line after 0.5s
                }
            }, 70);
        }

        typeLine();
    }

});
