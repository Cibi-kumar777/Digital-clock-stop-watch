// =======================
// DIGITAL CLOCK
// =======================

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = String(hours).padStart(2, '0');
    minutes = String(minutes).padStart(2, '0');
    seconds = String(seconds).padStart(2, '0');

    document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);
updateClock();


// =======================
// STOPWATCH
// =======================

let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

function updateDisplay(){

    document.getElementById("display").textContent =
        `${String(hours).padStart(2,'0')}:` +
        `${String(minutes).padStart(2,'0')}:` +
        `${String(seconds).padStart(2,'0')}`;
}

function startWatch(){

    if(timer !== null) return;

    timer = setInterval(() => {

        seconds++;

        if(seconds === 60){
            seconds = 0;
            minutes++;
        }

        if(minutes === 60){
            minutes = 0;
            hours++;
        }

        updateDisplay();

    },1000);
}

function stopWatch(){

    clearInterval(timer);
    timer = null;
}

function resetWatch(){

    clearInterval(timer);
    timer = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();
}

document.getElementById("start").addEventListener("click", startWatch);
document.getElementById("stop").addEventListener("click", stopWatch);
document.getElementById("reset").addEventListener("click", resetWatch);

updateDisplay();