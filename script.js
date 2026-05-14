const gameContainer = document.getElementById('game-container');
const basket = document.getElementById('basket');
const scoreElement = document.getElementById('score');
const startButton = document.getElementById('start-button');

let score = 0;
let gameActive = false;

// Move a cesta com o mouse
gameContainer.addEventListener('mousemove', (e) => {
    const rect = gameContainer.getBoundingClientRect();
    let x = e.clientX - rect.left - basket.offsetWidth / 2;
    if (x < 0) x = 0;
    if (x > rect.width - basket.offsetWidth) x = rect.width - basket.offsetWidth;
    basket.style.left = x + 'px';
});

function createItem() {
    if (!gameActive) return;

    const item = document.createElement('div');
    item.classList.add('item');
    
    // Itens: Semente (bom), Gota (bom), Poluição (ruim)
    const types = ['🌱', '💧', '💨'];
    const type = types[Math.floor(Math.random() * types.length)];
    item.innerText = type;

    item.style.left = Math.random() * (gameContainer.offsetWidth - 30) + 'px';
    item.style.top = '0px';
    gameContainer.appendChild(item);

    let fallInterval = setInterval(() => {
        let top = parseInt(item.style.top);
        item.style.top = (top + 5) + 'px';

        // Checa colisão com a cesta
        if (top > 250 && top < 290) {
            let itemX = parseInt(item.style.left);
            let basketX = parseInt(basket.style.left);
            
            if (itemX > basketX - 20 && itemX < basketX + 60) {
                if (type === '💨') {
                    score = Math.max(0, score - 5);
                } else {
                    score += 10;
                }
                scoreElement.innerText = `Pontos: ${score}`;
                clearInterval(fallInterval);
                item.remove();
            }
        }

        if (top > 300) {
            clearInterval(fallInterval);
            item.remove();
        }
    }, 30);

    setTimeout(createItem, 1000);
}

startButton.addEventListener('click', () => {
    score = 0;
    scoreElement.innerText = `Pontos: ${score}`;
    gameActive = true;
    gameContainer.style.display = 'block';
    startButton.style.display = 'none';
    createItem();
});