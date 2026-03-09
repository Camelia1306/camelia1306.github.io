
function initRevealLogic() {
    const revealBtn = document.getElementById('reveal-btn');
    const questionsSection = document.getElementById('questions-section');

    // Safety check: only run if the button exists on this specific page
    if (revealBtn && questionsSection) {
        revealBtn.addEventListener('click', () => {
            questionsSection.classList.toggle('is-visible');
            
            if (questionsSection.classList.contains('is-visible')) {
                revealBtn.textContent = 'Show Less ↑';
            } else {
                revealBtn.textContent = 'Q&As ↓';
            }
        });
    }
}


const canvas = document.getElementById('explosion-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class ParticleStar {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 8 + 4;
        this.speedX = (Math.random() - 0.5) * 10;
        this.speedY = (Math.random() - 0.5) * 10 - 5; 
        this.gravity = 0.25;
        this.opacity = 1;
        this.rotation = Math.random() * 360;
        this.color = `#FFD700`; 
        this.strokeColor = `#1a0d00`; 
        this.lineWidth = 2;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.strokeStyle = this.strokeColor;
        ctx.lineWidth = this.lineWidth;

        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            ctx.lineTo(Math.cos((18 + i * 72) * Math.PI / 180) * this.size,
                       Math.sin((18 + i * 72) * Math.PI / 180) * this.size);
            ctx.lineTo(Math.cos((54 + i * 72) * Math.PI / 180) * (this.size / 2),
                       Math.sin((54 + i * 72) * Math.PI / 180) * (this.size / 2));
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += this.gravity;
        this.opacity -= 0.015;
        this.rotation += 5;
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
        p.update();
        p.draw();
        if (p.opacity <= 0) particles.splice(i, 1);
    });
    requestAnimationFrame(animate);
}


function updateStarProgress() {
    const visitedPages = JSON.parse(localStorage.getItem('visited_cv_pages')) || [];
    for (let i = 1; i <= 6; i++) {
        const star = document.getElementById(`star-${i}`);
        if (star && i <= visitedPages.length) {
            star.classList.add('active');
        }
    }

    const msg = document.getElementById('completion-msg');
        if (msg && visitedPages.length >= 6) {
            msg.style.display = 'inline-block';
        }

}

function initButtons() {
    const allButtons = document.querySelectorAll('.squishy-button');

allButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const targetUrl = this.getAttribute('href');

        const x = e.clientX;
        const y = e.clientY;

        for (let i = 0; i < 20; i++) { 
            particles.push(new ParticleStar(x, y));
        }

        setTimeout(() => {
            window.location.href = targetUrl;
        }, 500); 
    });
});
}

window.addEventListener('load', () => {
    updateStarProgress();
    initButtons();
    initRevealLogic();
    animate(); 
});