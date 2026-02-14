// Brainrot Navigation Logic

document.addEventListener('DOMContentLoaded', () => {
    // Login Form Handling
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate processing
            const btn = loginForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'Authenticating...';
            btn.disabled = true;

            setTimeout(() => {
                window.location.href = 'italian.html';
            }, 1500);
        });
    }

    // NPC Interaction Logic
    const npc = document.getElementById('npc-character');
    if (npc) {
        const dialogues = [
            "Great weather we're having.",
            "I used to be an adventurer like you.",
            "Have you heard of the high elves?",
            "Stop right there, criminal scum!",
            "Need something?",
            "Hmm."
        ];
        npc.addEventListener('click', () => {
            const dialogueBox = document.getElementById('npc-dialogue');
            const randomDialogue = dialogues[Math.floor(Math.random() * dialogues.length)];
            dialogueBox.textContent = `"${randomDialogue}"`;
        });
    }

    // Fanum Tax Logic
    const foodItems = document.querySelectorAll('.food-item');
    foodItems.forEach(item => {
        item.addEventListener('mouseover', () => {
            item.style.opacity = '0';
            setTimeout(() => {
                item.style.display = 'none';
                const msg = document.createElement('div');
                msg.textContent = 'TAXED!';
                msg.style.position = 'absolute';
                msg.style.left = item.offsetLeft + 'px';
                msg.style.top = item.offsetTop + 'px';
                msg.style.color = 'red';
                msg.style.fontWeight = 'bold';
                document.body.appendChild(msg);
                setTimeout(() => msg.remove(), 1000);
            }, 300);
        });
    });
});
