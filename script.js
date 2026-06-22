// Hra - Psí Skok
const gameContainer = document.getElementById('gameContainer');
const dogPlayer = document.getElementById('dogPlayer');
const obstaclesContainer = document.getElementById('obstacles');
const scoreDisplay = document.getElementById('score');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalScoreDisplay = document.getElementById('finalScore');
const restartBtn = document.getElementById('restartBtn');

// Stavové proměnné
let isJumping = false;
let score = 0;
let gameRunning = true;
let obstacleSpeed = 6;
let spawnRate = 70; // Každých 70ms se vytvoří překážka

// Pozice psa
let dogBottom = 80;
const jumpHeight = 150;
const jumpDuration = 0.5;

// Klávesnice - Space pro skok
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && gameRunning) {
        e.preventDefault();
        if (!isJumping) {
            jump();
        }
    }
});

// Kliknutí na tlačítko restartovat
restartBtn.addEventListener('click', restartGame);

// Funkce pro skok
function jump() {
    if (isJumping) return;
    
    isJumping = true;
    dogPlayer.classList.add('jumping');
    dogPlayer.classList.add('running');
    
    // Po skončení animace
    setTimeout(() => {
        isJumping = false;
        dogPlayer.classList.remove('jumping');
        dogPlayer.classList.add('running');
    }, 3200);
}

// Běh psa - přidáme třídu running
function startRunning() {
    dogPlayer.classList.add('running');
}

// Kontrola kolize
function checkCollision(obstacle) {
    const dogRect = dogPlayer.getBoundingClientRect();
    const obstacleRect = obstacle.getBoundingClientRect();
    
    return !(dogRect.right < obstacleRect.left || 
             dogRect.left > obstacleRect.right || 
             dogRect.bottom < obstacleRect.top || 
             dogRect.top > obstacleRect.bottom);
}

// Vytvoření překážky
let obstacleCounter = 0;
setInterval(() => {
    if (!gameRunning) return;
    
    obstacleCounter++;
    if (obstacleCounter < spawnRate) return;
    
    obstacleCounter = 0;
    
    const obstacle = document.createElement('div');
    obstacle.className = 'obstacle';

    const supportLeft = document.createElement('div');
    supportLeft.className = 'hurdle-support left';
    const supportRight = document.createElement('div');
    supportRight.className = 'hurdle-support right';
    const hurdleBar = document.createElement('div');
    hurdleBar.className = 'hurdle-bar';

    obstacle.append(supportLeft, supportRight, hurdleBar);
    obstaclesContainer.appendChild(obstacle);
    
    // Počáteční pozice
    let position = gameContainer.offsetWidth;
    
    // Animační loop pro překážku
    const moveInterval = setInterval(() => {
        position -= obstacleSpeed;
        obstacle.style.right = (gameContainer.offsetWidth - position) + 'px';
        
        // Kontrola kolize
        if (checkCollision(obstacle) && gameRunning) {
            endGame();
            clearInterval(moveInterval);
            return;
        }
        
        // Překážka vyšla ze hry
        if (position < -50) {
            obstacle.remove();
            clearInterval(moveInterval);
            
            // Zvýšení skóre
            if (gameRunning) {
                score++;
                scoreDisplay.textContent = score;
                
                // Zvýšení difficulty
                if (score % 5 === 0) {
                    obstacleSpeed += 0.7;
                    if (spawnRate > 45) spawnRate -= 3;
                }
            }
        }
    }, 30);
}, 30);

// Konec hry
function endGame() {
    gameRunning = false;
    dogPlayer.classList.remove('running');
    finalScoreDisplay.textContent = score;
    gameOverScreen.style.display = 'flex';
}

// Restart hry
function restartGame() {
    // Reset všech proměnných
    score = 0;
    gameRunning = true;
    obstacleSpeed = 5;
    spawnRate = 80;
    isJumping = false;
    dogBottom = 80;
    
    // Update UI
    scoreDisplay.textContent = '0';
    gameOverScreen.style.display = 'none';
    
    // Vyčistit všechny překážky
    const obstacles = document.querySelectorAll('.obstacle');
    obstacles.forEach(obs => obs.remove());
    
    // Reset pozice psa
    dogPlayer.classList.remove('jumping', 'running');
    
    // Začít znovu
    startRunning();
}

// Start hry
startRunning();
