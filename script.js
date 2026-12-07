const form = document.getElementById("draw-form")
const message = document.getElementById("draw-message")

let drawCount = 0

form.noValidate = true

form.addEventListener("submit", function (event) {
    event.preventDefault()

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

    resultList.replaceChildren()

    drawnNumbers.forEach(function (number) {
        const item = document.createElement("li")
        item.textContent = number
        resultList.append(item)
    })

    drawCount += 1

    document.getElementById("result-count").textContent = `${drawCount}º resultado`
    document.querySelector(".draw").hidden = true
    document.getElementById("draw-results").hidden = false
    document.getElementById("draw-again").focus()
})

document.getElementById("draw-again").addEventListener("click", function () {
    form.requestSubmit()
})