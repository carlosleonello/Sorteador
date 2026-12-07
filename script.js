const form = document.getElementById("draw-form")
const message = document.getElementById("draw-message")
const drawButton = document.querySelector('button[type="submit"]')
const drawAgainButton = document.getElementById("draw-again")

let drawCount = 0

let isDrawing = false

form.noValidate = true

form.addEventListener("submit", function (event) {
    event.preventDefault()

    if (isDrawing) {
        return
    }

    message.textContent = ""

    const quantity = document.getElementById("quantity").valueAsNumber
    const minimum = document.getElementById("minimum").valueAsNumber
    const maximum = document.getElementById("maximum").valueAsNumber
    const noRepeat = document.getElementById("no-repeat").checked

    if (!Number.isSafeInteger(quantity) || !Number.isSafeInteger(minimum) || !Number.isSafeInteger(maximum)) {
        message.textContent = "Preencha todos os campos com números inteiros válidos."
        return
    }

    if (quantity < 1) {
        message.textContent = "Escolha uma quantidade de pelo menos um número."
        return
    }

    if (maximum <= minimum) {
        message.textContent = "O valor máximo deve ser maior que o mínimo."
        return
    }

    const availableNumber = maximum - minimum + 1

    if (noRepeat && quantity > availableNumber) {
        message.textContent = "Diminua a quantidade ou aumente o intervalo para sortear sem repetição."
        return
    }

    const drawnNumbers = []

    while (drawnNumbers.length < quantity) {
        const number = Math.floor(Math.random() * availableNumber) + minimum
        
        if (noRepeat && drawnNumbers.includes(number)) {
            continue
        }

        drawnNumbers.push(number)
    }

    const resultList = document.getElementById("drawn-numbers")

    isDrawing = true
    document.getElementById("result-message").textContent = ""
    drawButton.disabled = true
    drawAgainButton.disabled = true
    drawAgainButton.hidden = true

    resultList.replaceChildren()

    drawnNumbers.forEach(function (number, index) {
        const item = document.createElement("li")
        item.textContent = number
        item.style.setProperty("--index", index)
        resultList.append(item)
    })

     const lastItem = resultList.lastElementChild

    lastItem.addEventListener("animationend", function finishDrawing(animationEvent) {
        if (animationEvent.animationName !== "reveal-number") {
            return
        }

        lastItem.removeEventListener("animationend", finishDrawing)

        isDrawing = false
        drawButton.disabled = false
        drawAgainButton.disabled = false
        drawAgainButton.hidden = false
        document.getElementById("result-message").textContent = "Sorteio realizado com sucesso"
        drawAgainButton.focus()
    })

    drawCount += 1

    document.getElementById("result-count").textContent = `${drawCount}º resultado`
    document.querySelector(".draw").hidden = true
    document.getElementById("draw-results").hidden = false
})

drawAgainButton.addEventListener("click", function () {
    form.requestSubmit()
})