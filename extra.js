// Sabhi markers ko select karein
const markers = document.querySelectorAll('.bar-marker');

// Track karne ke liye variable: Kya LDL slider upar gaya tha?
let ldlMovedUp = false;

markers.forEach(marker => {
    // Mouse (Desktop) ke liye
    marker.addEventListener('mousedown', (e) => startDrag(e, marker));
    
    // Touch (Mobile) ke liye
    marker.addEventListener('touchstart', (e) => startDrag(e, marker));
});

function startDrag(e, marker) {
    e.preventDefault(); // Default selection rokein

    // Container ki height aur position nikalein
    const container = marker.parentElement;
    const containerRect = container.getBoundingClientRect();
    const containerHeight = container.offsetHeight;
    const markerHeight = marker.offsetHeight;

    // Mouse move function
    function onMove(event) {
        // ClientY check karein (Mouse ya Touch ke hisab se)
        let clientY;
        if (event.type.includes('touch')) {
            clientY = event.touches[0].clientY;
        } else {
            clientY = event.clientY;
        }

        // Nayi position calculate karein
        let newBottom = containerRect.bottom - clientY;

        // Position ko limits me rakhein
        const maxMove = containerHeight - markerHeight;
        
        if (newBottom < 0) newBottom = 0;
        if (newBottom > maxMove) newBottom = maxMove;

        // Style apply karein (Marker ko move karein)
        marker.style.bottom = newBottom + 'px';
        
        // ---------------------------------------------------------
        // --- LOGIC: LDL marker & Heart Fill & Badge Trigger ---
        // ---------------------------------------------------------
        if (marker.classList.contains('ldl-bg')) {
            // Percentage calculate karein (0 se 100)
            let percentage = (newBottom / maxMove) * 100;
            if (percentage < 0) percentage = 0;
            if (percentage > 100) percentage = 100;

            // 1. Fill Logic (Clip Path)
            let clipFromTop = 100 - percentage;
            const heartOverlay = document.querySelector('.heart-fill-overlay');
            if (heartOverlay) {
                heartOverlay.style.clipPath = `inset(${clipFromTop}% 0 0 0)`;
                heartOverlay.style.webkitClipPath = `inset(${clipFromTop}% 0 0 0)`;
            }

            // 2. BADGE LOGIC START
            const badge = document.querySelector('.impact-badge');
            
            // Check: Agar user ne slider thoda upar kiya (e.g. > 10%)
            if (percentage > 10) {
                ldlMovedUp = true; // Flag set kar diya ki "Haan, user upar gaya tha"
                
                // Agar badge already dikh raha hai aur user wapis upar ja raha hai, 
                // to badge chhupa do (optional, but looks better)
                if (badge) badge.classList.remove('visible');
            }

            // Check: Agar user wapis poora neeche aa gaya (Percentage near 0)
            // AND user pehle upar gaya tha (ldlMovedUp === true)
            if (percentage < 2 && ldlMovedUp === true) {
                if (badge) {
                    badge.classList.add('visible'); // Badge dikhao
                }
            }
            // BADGE LOGIC END
        }
    }

    // Drag khatam hone par events hata dein
    function stopDrag() {
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', stopDrag);
        document.removeEventListener('touchmove', onMove);
        document.removeEventListener('touchend', stopDrag);
    }

    // Listeners add karein
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', stopDrag);
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('touchend', stopDrag);
}