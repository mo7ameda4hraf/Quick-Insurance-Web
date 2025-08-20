let time = 60;
let counter = document.getElementById("timer");
let timer;

function startCounter() {
    clearInterval(timer);

    time = 60;
    counter.textContent = time;

    timer = setInterval(() => {
        time--;
        counter.textContent = time;
        if (time <= 0) {
            clearInterval(timer);
        }
    }, 1000);
}

startCounter();

let packTimer = document.getElementById("packTimer");
packTimer.onclick = startCounter;

//------------------------------------

let inputs = document.querySelectorAll("input")
    // console.log(inputs);

inputs.forEach((input, index) => {
    input.addEventListener("input", function() {

        let next = inputs[index + 1]
            // console.log(next);
        if (next) next.focus();
    })
})