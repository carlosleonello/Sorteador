const form = document.getElementById("draw-form")
const message = document.getElementById("draw-message")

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

    console.log({quantity, minimum, maximum, noRepeat})
})