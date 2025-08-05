document.querySelectorAll('.player-container').forEach(container => {
    const playBtn = container.querySelector('.play-btn');
    const audio = container.querySelector('audio');
    const controls = container.querySelector('.player-controls');
    const timeline = container.querySelector('.timeline');
    const progress = container.querySelector('.progress');
    const currentTime = container.querySelector('.current-time');
    const duration = container.querySelector('.duration');
    
    // Initialize
    let isPlaying = false;

    // Format time in MM:SS
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    // Update progress bar and time
    function updateProgress() {
        const percent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = `${percent}%`;
        currentTime.textContent = formatTime(audio.currentTime);
    }

    // Set up event listeners
    playBtn.addEventListener('click', () => {
        if (!isPlaying) {
            audio.play();
            playBtn.textContent = 'Pause';
            controls.classList.remove('hidden');
        } else {
            audio.pause();
            playBtn.textContent = 'Play';
        }
        isPlaying = !isPlaying;
    });

    audio.addEventListener('loadedmetadata', () => {
        duration.textContent = formatTime(audio.duration);
    });

    audio.addEventListener('timeupdate', updateProgress);

    timeline.addEventListener('click', (e) => {
        const timelineWidth = timeline.clientWidth;
        const clickPosition = e.offsetX;
        const clickTime = (clickPosition / timelineWidth) * audio.duration;
        audio.currentTime = clickTime;
    });

    audio.addEventListener('ended', () => {
        isPlaying = false;
        playBtn.textContent = 'Play';
        progress.style.width = '0%';
        audio.currentTime = 0;
    });
});