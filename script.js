// ჩასვი თქვენი ურთიერთობის დაწყების თარიღი (წელი, თვე-1, დღე, საათი, წუთი)
// მაგალითად: თუ 26 მაისია, თვე ჩაწერე 4 (რადგან იანვარი არის 0)
const startDate = new Date(2024, 1, 27, 0, 0, 0); 

function updateTimer() {
    const now = new Date();
    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("timer").innerHTML = 
        `${days} დღე, ${hours} საათი, ${minutes} წუთი, ${seconds} წამი`;
}

setInterval(updateTimer, 1000);

function toggleMusic() {
    const music = document.getElementById("bg-music");
    const btn = document.getElementById("music-btn");
    if (music.paused) {
        music.play();
        btn.innerHTML = "⏸️ მუსიკის გაჩერება";
    } else {
        music.pause();
        btn.innerHTML = "🎵 მუსიკის ჩართვა";
    }
}

function revealMessage(card, message) {
    card.innerHTML = `<p style="font-size: 16px; font-weight: 500; animation: fadeIn 0.5s;">${message}</p>`;
    card.style.pointerEvents = "none";
}

function triggerSurprise() {
    document.getElementById("secret-letter").classList.remove("hidden");
    document.getElementById("surprise-btn").style.display = "none";
    
    var duration = 5 * 1000;
    var end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
}