const LOAD_TIMEOUT = 4500;

export function createAudioModule({tracks, hostEl, fallbacksEl, trackListEl, dockEl}) {
    let currentIndex = 0;
    let isOpen = false;
    let hasMountedOnce = false;
    let timeoutId = null;
    
    function clearWatchdog(){
        if(timeoutId){
            clearTimeout(timeoutId);
            timeoutId = null;
        }
    }

    function showFallbacks(track, reason){
        clearWatchdog();
        hostEl.innerHTML = '';
        fallbackEl.hidden = false;
        fallbackEl.dataset.reason = reason;
        fallbackEl.querySelector('[data-fallback-title]').textContent = `${track.title} — ${track.artist}`;
        fallbackEl.querySelector('[data-fallback-dedication]').textContent = track.dedication;
        const link = fallbackEl.querySelector('[data-fallback-link]');
        link.href = track.ytMusicUrl;
    }

    function renderTrackButtons(){
        trackListEl.innerHTML = '';
        tracks.forEach((track, index) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'music-track-btn';
            btn.textContent = `${index + 1}. ${track.title}`;
            btn.setAttribute('aria-pressed', String(index === currentIndex));
            btn.addEventListener('click', () => mountTrack(index, { openDock: true }));
            trackListEl.appendChild(btn);
        });
    }

    
}