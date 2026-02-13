function handleYes() {
	document.getElementById('proposal').classList.add('hidden');
	document.getElementById('success').classList.remove('hidden');
	createConfetti();
}

function createConfetti() {
	for (let i = 0; i < 30; i++) {
		const confetti = document.createElement('div');
		confetti.textContent = '🎉';
		confetti.style.position = 'fixed';
		confetti.style.left = Math.random() * 100 + '%';
		confetti.style.top = '-10px';
		confetti.style.fontSize = '24px';
		confetti.style.animation = `fall ${2 + Math.random()}s linear`;
		document.body.appendChild(confetti);
		setTimeout(() => confetti.remove(), 2000);
	}
}

// No button movement logic
window.addEventListener('DOMContentLoaded', function() {
	const noBtn = document.getElementById('noBtn');
	const buttonGroup = document.querySelector('.button-group');
	let moveCount = 0;
	function moveNoButton(e) {
		const btn = noBtn;
		const groupRect = buttonGroup.getBoundingClientRect();
		const btnRect = btn.getBoundingClientRect();
		let newLeft, newTop;
		// Try to move to a random position within the button group
		let tries = 0;
		do {
			newLeft = Math.random() * (groupRect.width - btnRect.width);
			newTop = Math.random() * (groupRect.height - btnRect.height);
			tries++;
		} while (
			Math.abs(newLeft - (btn.offsetLeft || 0)) < 30 &&
			Math.abs(newTop - (btn.offsetTop || 0)) < 30 &&
			tries < 10
		);
		btn.style.position = 'relative';
		btn.style.left = newLeft + 'px';
		btn.style.top = newTop + 'px';
		moveCount++;
	}
	if (noBtn) {
		noBtn.addEventListener('mouseenter', moveNoButton);
		noBtn.addEventListener('mousedown', moveNoButton);
		noBtn.addEventListener('touchstart', moveNoButton);
		// Prevent click
		noBtn.addEventListener('click', function(e) {
			e.preventDefault();
			moveNoButton();
		});
	}
	// Add confetti keyframes if not present
	const style = document.createElement('style');
	style.textContent = `
		@keyframes fall {
			to {
				transform: translateY(100vh) rotateZ(360deg);
				opacity: 0;
			}
		}
	`;
	document.head.appendChild(style);
});
