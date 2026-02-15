const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let player = { x: 400, y: 300, size: 20 };

document.addEventListener('keydown', (e) => {
    const speed = 5;
    if (e.key === 'w') player.y -= speed;
    if (e.key === 's') player.y += speed;
    if (e.key === 'a') player.x -= speed;
    if (e.key === 'd') player.x += speed;
});

function gameLoop() {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'white';
    ctx.fillRect(player.x, player.y, player.size, player.size);

    requestAnimationFrame(gameLoop);
}

function gameLoop() {
    // 1. Fill entire canvas with darkness
    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)'; // almost black
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Create a circular "flashlight" around player
    ctx.save();
    ctx.beginPath();
    ctx.arc(player.x + player.size/2, player.y + player.size/2, 100, 0, Math.PI * 2);
    ctx.clip();
    
    // Optional: clear part of the darkness where flashlight shines
    ctx.clearRect(player.x - 100, player.y - 100, 200, 200);
    ctx.restore();

    // 3. Draw the player
    ctx.fillStyle = 'white';
    ctx.fillRect(player.x, player.y, player.size, player.size);

    // Loop
    requestAnimationFrame(gameLoop);
}

