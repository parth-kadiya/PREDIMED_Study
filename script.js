// Sabhi markers ko select karein
const markers = document.querySelectorAll('.bar-marker');

// State Variables
let ldlMovedUp = false;
let tgMovedUp = false; 
let hdlMovedUp = false;

// Elements ke references
const badgeEl = document.querySelector('.impact-badge');
const tgOverlayEl = document.querySelector('.mace-overlay');
const hdlOverlayEl = document.querySelector('.mace-overlay-5');
// NEW: Select the new LDL overlay
const ldlOverlayEl = document.querySelector('.mace-overlay-ldl'); 

markers.forEach(marker => {
    // Mouse (Desktop)
    marker.addEventListener('mousedown', (e) => startDrag(e, marker));
    
    // Touch (Mobile)
    marker.addEventListener('touchstart', (e) => startDrag(e, marker));
});

function startDrag(e, marker) {
    e.preventDefault(); 

    const container = marker.parentElement;
    const containerRect = container.getBoundingClientRect();
    const containerHeight = container.offsetHeight;
    const markerHeight = marker.offsetHeight;

    function onMove(event) {
        let clientY;
        if (event.type.includes('touch')) {
            clientY = event.touches[0].clientY;
        } else {
            clientY = event.clientY;
        }

        let newBottom = containerRect.bottom - clientY;
        const maxMove = containerHeight - markerHeight;
        
        if (newBottom < 0) newBottom = 0;
        if (newBottom > maxMove) newBottom = maxMove;

        marker.style.bottom = newBottom + 'px';
        
        // Common Percentage Calculation
        let percentage = (newBottom / maxMove) * 100;
        if (percentage < 0) percentage = 0;
        if (percentage > 100) percentage = 100;

        // =========================================================
        // CASE 1: LDL Marker (Pink)
        // =========================================================
        if (marker.classList.contains('ldl-bg')) {
            
            // Dusre Texts hata do
            if(tgOverlayEl) tgOverlayEl.classList.remove('visible');
            if(hdlOverlayEl) hdlOverlayEl.classList.remove('visible');

            // Logic for Heart Fill
            let maxHeartFill = 15;
            let visualFillPercent = (percentage / 100) * maxHeartFill;
            updateHeartFill(visualFillPercent);

            // Badge Logic (Existing)
            if (percentage > 10) {
                ldlMovedUp = true;
                if (badgeEl) badgeEl.classList.remove('visible');
            }
            if (percentage < 2 && ldlMovedUp === true) {
                if (badgeEl) badgeEl.classList.add('visible');
            }

            // --- NEW CODE START: Show "Only 1%" text on Slide Up ---
            if (percentage > 95) {
                 if (ldlOverlayEl) ldlOverlayEl.classList.add('visible');
            } else {
                 if (ldlOverlayEl) ldlOverlayEl.classList.remove('visible');
            }
            // --- NEW CODE END ---
        }
        
        // =========================================================
        // CASE 2: TG Marker (Orange)
        // =========================================================
        else if (marker.classList.contains('tg-bg')) {
            
            // Conflict remove
            if(hdlOverlayEl) hdlOverlayEl.classList.remove('visible');
            if(ldlOverlayEl) ldlOverlayEl.classList.remove('visible'); // NEW: Remove LDL text

            // Badge Logic
            if (percentage > 10) {
                tgMovedUp = true;
            }
            if (percentage < 2 && tgMovedUp === true) {
                if (badgeEl) badgeEl.classList.remove('visible');
                tgMovedUp = false; 
            }

            // Main Logic
            let maxHeartFill = 20; 
            let visualFillPercent = (percentage / 100) * maxHeartFill;
            updateHeartFill(visualFillPercent);

            // Show TG Overlay
            if (percentage > 95) {
                if (tgOverlayEl) tgOverlayEl.classList.add('visible');
            } else {
                if (tgOverlayEl) tgOverlayEl.classList.remove('visible');
            }
        }

        // =========================================================
        // CASE 3: Non-HDL Marker (Green)
        // =========================================================
        else if (marker.classList.contains('hdl-bg')) {
            
            // Conflict remove
            if(tgOverlayEl) tgOverlayEl.classList.remove('visible');
            if(ldlOverlayEl) ldlOverlayEl.classList.remove('visible'); // NEW: Remove LDL text

            // Badge Logic
            if (percentage > 10) {
                hdlMovedUp = true;
            }
            if (percentage < 2 && hdlMovedUp === true) {
                if (badgeEl) badgeEl.classList.remove('visible');
                hdlMovedUp = false;
            }

            // Main Logic
            let maxHeartFill = 33; 
            let visualFillPercent = (percentage / 100) * maxHeartFill;
            updateHeartFill(visualFillPercent);

            // Show HDL Overlay
            if (percentage > 95) {
                if (hdlOverlayEl) hdlOverlayEl.classList.add('visible');
            } else {
                if (hdlOverlayEl) hdlOverlayEl.classList.remove('visible');
            }
        }
    }

    function updateHeartFill(fillPercent) {
        let clipFromTop = 100 - fillPercent;
        const heartOverlay = document.querySelector('.heart-fill-overlay');
        if (heartOverlay) {
            heartOverlay.style.clipPath = `inset(${clipFromTop}% 0 0 0)`;
            heartOverlay.style.webkitClipPath = `inset(${clipFromTop}% 0 0 0)`;
        }
    }

    function stopDrag() {
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', stopDrag);
        document.removeEventListener('touchmove', onMove);
        document.removeEventListener('touchend', stopDrag);
    }

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', stopDrag);
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('touchend', stopDrag);
}