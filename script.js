// Interaction & Observation Script for Rentak Diri v2 (Expanded Journey)

let answersFilled = 0;
const totalSteps = 4;

document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Drifting Appearance
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Update current node based on scroll block viewed
                const step = entry.target.getAttribute('data-step');
                if (step) {
                    highlightNode(step);
                }
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -100px 0px" // Triggers a bit earlier before bottom
    });

    document.querySelectorAll('.viewport-reveal').forEach(card => {
        observer.observe(card);
    });
});

function selectOption(element, step) {
    // 1. Remove 'selected' class from siblings in same card
    const container = element.closest('.options-container');
    const wasAlreadySelected = container.querySelector('.selected') !== null;
    
    container.querySelectorAll('.option-item').forEach(item => {
        item.classList.remove('selected');
    });

    // 2. Add 'selected' to clicked element
    element.classList.add('selected');

    // 3. Update answers count
    if (!wasAlreadySelected) {
        answersFilled++;
        markNodeDone(step);
    }
    
    updatePulseStatus();

    // 4. Smooth scroll to next card after a brief delay
    setTimeout(() => {
        if (step < totalSteps) {
            const nextCardId = 'c' + (step + 1);
            const next = document.getElementById(nextCardId);
            if (next) {
                // Ensure it's somewhat visible before scrolling or force visibility
                next.classList.add('visible');
                next.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        } else {
            // Scroll to lead capture
            document.querySelector('.reveal-section').scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 800);
}

function updatePulseStatus() {
    const statusText = document.getElementById('pulse-status');
    const qCount = document.getElementById('q-count');
    const rhythmLine = document.querySelector('.glow-path-vert');
    
    // Update Question Tracker
    qCount.textContent = answersFilled;

    // Fast Pulse animation transition
    statusText.style.transform = "rotate(180deg) scale(1.1)";
    statusText.style.color = "var(--cyan-glow)";
    
    setTimeout(() => {
        statusText.style.transform = "rotate(180deg) scale(1)";
        if (answersFilled === totalSteps) {
            statusText.textContent = "Harmoni: Sempurna 100%";
            rhythmLine.style.animationDuration = "1s"; // Fast heartbeat
        } else {
            statusText.textContent = "Pulse: Harmoni Sedang Dikira";
            rhythmLine.style.animationDuration = "2s";
        }
    }, 300);
}

function highlightNode(step) {
    // Current node glowing
    document.querySelectorAll('.node').forEach(node => node.classList.remove('current'));
    const currentNode = document.getElementById('n' + step);
    if(currentNode) currentNode.classList.add('current');
}

function markNodeDone(step) {
    const node = document.getElementById('n' + step);
    if(node) node.classList.add('done');
}

// Parallax effect restricted to cards for performance (Cinematic feel)
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.glass-card.visible'); // Only active ones
    const limit = 30; // 30 pixels transform limit
    
    // Calculate ratio from center
    const x = (window.innerWidth / 2 - e.pageX) / 80;
    const y = (window.innerHeight / 2 - e.pageY) / 80;

    cards.forEach(card => {
        card.style.transform = `translateY(0) rotateY(${x}deg) rotateX(${y}deg)`;
    });
});
