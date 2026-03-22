let dinoY = 4
let isJumping = false

let obstacleX = -1
let obstacleType = 0 // 0 = кактус, 1 = чайка

let gameOver = false
let gameStarted = false

let score = 0
let speed = 400

// ===== ОТСЧЁТ =====
function countdown() {
    for (let i = 3; i >= 1; i--) {
        basic.showNumber(i)
        basic.pause(400)
    }
}

// ===== СТАРТ =====
function startGame() {
    gameStarted = false
    basic.clearScreen()

    countdown()

    dinoY = 4
    isJumping = false

    obstacleX = -1
    obstacleType = Math.randomRange(0, 1)

    gameOver = false
    gameStarted = true

    score = 0
    speed = 400

    basic.clearScreen()
}

// ===== ПРЫЖОК (быстро вверх) =====
input.onButtonPressed(Button.A, function () {
    if (!isJumping && !gameOver && gameStarted) {
        isJumping = true

        dinoY = 2
        basic.pause(80)

        dinoY = 1
        basic.pause(120)

        // падение обычное
        dinoY = 2
        basic.pause(120)

        dinoY = 3
        basic.pause(120)

        dinoY = 4
        isJumping = false
    }
})

// ===== БЫСТРОЕ ПАДЕНИЕ =====
input.onButtonPressed(Button.B, function () {
    if (isJumping && !gameOver) {
        dinoY = 4
        isJumping = false
    }
})

// ===== РЕСТАРТ =====
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    startGame()
})

// ===== ЦИКЛ =====
basic.forever(function () {

    if (!gameStarted) return

    if (gameOver) {
        basic.showNumber(score)
        basic.pause(400)
        return
    }

    basic.clearScreen()

    // ===== ДИНО =====
    led.plot(0, dinoY)

    // ===== ПРЕПЯТСТВИЯ =====
    if (obstacleX >= 0) {

        if (obstacleType == 0) {
            // 🌵 кактус
            led.plot(obstacleX, 4)
            led.plot(obstacleX, 3)
        } else {
            // 🐦 чайка (на высоте)
            led.plot(obstacleX, 2)
            led.plot(obstacleX - 1, 2)
        }

        obstacleX += -1

        if (obstacleX < 0) {
            obstacleX = 4
            obstacleType = Math.randomRange(0, 1)
            score += 1

            // ускорение
            if (score % 30 == 0 && speed > 150) {
                speed += -40
            }
        }

    } else {
        basic.pause(1500)
        obstacleX = 4
    }

    // ===== СТОЛКНОВЕНИЯ =====
    if (obstacleType == 0) {
        // кактус
        if (obstacleX == 0 && dinoY >= 3) {
            gameOver = true
        }
    } else {
        // чайка
        if ((obstacleX == 0 || obstacleX == 1) && dinoY <= 2) {
            gameOver = true
        }
    }

    basic.pause(speed)
})
