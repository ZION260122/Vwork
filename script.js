let hoverCount = 0;

function nextPhase(p) {
    document.getElementById('phase' + (p-1)).style.display = 'none';
    document.getElementById('phase' + p).style.display = 'block';
}

function handleNo() {
    const btn = document.getElementById('noBtn');
    const text = document.getElementById('mainText');
    hoverCount++;

    if (hoverCount < 10) {
        const x = Math.random() * (window.innerWidth - btn.offsetWidth);
        const y = Math.random() * (window.innerHeight - btn.offsetHeight);
        btn.style.position = 'fixed';
        btn.style.left = x + 'px';
        btn.style.top = y + 'px';

        if (hoverCount === 3) text.innerHTML = "Arey? Itna gussa? 😂";
        if (hoverCount === 6) text.innerHTML = "Wait, you're really trying to say No? 😲";
        if (hoverCount === 9) text.innerHTML = "Okay, okay, last attempt! I promise! 🏃‍♂️";
    } else {
        btn.onmouseover = null;
        btn.style.position = 'static';
        btn.style.backgroundColor = '#ffc2d1';
        btn.style.color = 'white';
        btn.innerHTML = "Maaf kar diya! 💕";
        text.innerHTML = "You caught me! I'm sorry for being an idiot. <br><b>Click me now? 🥺</b>";
        btn.onclick = celebrate;
    }
}

function celebrate() {
    document.getElementById('phase3').style.display = 'none';
    document.getElementById('success').style.display = 'block';
    document.body.style.backgroundColor = '#ffc2d1';
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 3000);
    }, 200);
}