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

gameLoop();
