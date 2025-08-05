const wrapper = document.querySelector(".wrapper");
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

yesBtn.addEventListener("click", () => {
  question.innerHTML = "Yay, see you soon!!";
  gif.src = "gif2.webp";

  // Remove existing background (if any)
  document.body.style.background = "none";

  // Hide the "No" button
  noBtn.style.display = "none";

  // Remove the "Yes" button
  yesBtn.style.display = "none";

  // Create a video element dynamically
  let video = document.createElement("video");
  video.src = "1.mp4";  // Ensure 1.mp4 is in the same folder
  video.autoplay = true;
  video.loop = true;
  video.muted = true;
  video.style.position = "fixed";
  video.style.top = "0";
  video.style.left = "0";
  video.style.width = "100%";
  video.style.height = "100%";
  video.style.objectFit = "cover";
  video.style.zIndex = "-1"; // Send it to the background

  // Append video to body
  document.body.appendChild(video);

  // Create and append the "Why You?" button
  let whyYouBtn = document.createElement("button");
  whyYouBtn.innerText = "Why You?";
  whyYouBtn.className = "why-you-btn";
  
  // Create a container div for center alignment
  let btnContainer = document.createElement("div");
  btnContainer.style.display = "flex";
  btnContainer.style.justifyContent = "center";
  btnContainer.style.width = "100%";
  
  // Add the button to the container
  btnContainer.appendChild(whyYouBtn);

  // Clear the btn-group and append the new container
  const btnGroup = document.querySelector('.btn-group');
  btnGroup.innerHTML = '';
  btnGroup.appendChild(btnContainer);

  // Add click event to the "Why You?" button to navigate to WhyYou.html
  whyYouBtn.addEventListener("click", () => {
    window.location.href = "WhyYou.html";
  });
});

noBtn.addEventListener("mouseover", () => {
  const noBtnRect = noBtn.getBoundingClientRect();
  const maxX = window.innerWidth - noBtnRect.width - 100; // Added padding
  const maxY = window.innerHeight - noBtnRect.height - 100; // Added padding

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  // Ensure the button stays within viewport
  noBtn.style.position = "fixed"; // Change to fixed
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
});

document.querySelector('.why-me-btn')?.addEventListener("click", () => {
    window.location.href = "WhyMe.html";
});

// Add click event listener for sparkle effects
document.addEventListener('click', function(e) {
    // Don't create effects when clicking buttons or links
    if (e.target.tagName.toLowerCase() === 'button' || 
        e.target.tagName.toLowerCase() === 'a' || 
        e.target.closest('button') || 
        e.target.closest('a')) {
        return;
    }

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