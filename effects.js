const clickSound = document.getElementById('clickSound');
const buttonSound = document.getElementById('buttonSound');
clickSound.volume = 0.5;
buttonSound.volume = 0.5;

// Add button click sound event listener
document.addEventListener('click', function(e) {
    // Check if clicked element is a button or link
    if (e.target.tagName.toLowerCase() === 'button' || 
        e.target.tagName.toLowerCase() === 'a' || 
        e.target.closest('button') || 
        e.target.closest('a')) {
        buttonSound.currentTime = 0;
        buttonSound.play();
        return;
    }

    // Play regular click sound and create effects for empty space clicks
    clickSound.currentTime = 0;
    clickSound.play();
    
    // Create sparkles
    for (let i = 0; i < 8; i++) {
        createSparkle(e.clientX, e.clientY);
    }

    // Create hearts
    for (let i = 0; i < 3; i++) {
        createHeart(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';

    // Random sparkle colors matching your theme
    const colors = [
        '#ff6f61', '#fbc7d4', '#ff91a4', '#ffb3c1',
        '#f76b8a', '#ffd1dc', '#ffcad4', '#ff8da1'
    ];
    sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    // Random position and movement
    const angle = (Math.random() * Math.PI * 2);
    const distance = Math.random() * 100 + 50;
    sparkle.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
    sparkle.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);

    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;

    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1000);
}

function createHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = '❤️';

    // Random movement
    const angle = -Math.PI/2 + (Math.random() * Math.PI/4 - Math.PI/8);
    const distance = Math.random() * 100 + 100;
    const rotate = Math.random() * 60 - 30;
    
    heart.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
    heart.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);
    heart.style.setProperty('--rotate', `${rotate}deg`);

    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1500);
}