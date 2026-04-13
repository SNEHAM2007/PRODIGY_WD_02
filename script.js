let timer;
let seconds = 0;
let isRunning = false;

function updateDisplay() {
    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;

    document.getElementById("display").innerText =
        `${format(hrs)}:${format(mins)}:${format(secs)}`;
}

function format(num) {
    return num < 10 ? "0" + num : num;
}

function start() {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
            seconds++;
            updateDisplay();
        }, 1000);
    }
}

function pause() {
    clearInterval(timer);
    isRunning = false;
}

function reset() {
    clearInterval(timer);
    seconds = 0;
    isRunning = false;
    updateDisplay();
    document.getElementById("laps").innerHTML = "";
}

function lap() {
    if (isRunning) {
        let lapTime = document.getElementById("display").innerText;
        let li = document.createElement("li");
        li.textContent = lapTime;
        document.getElementById("laps").appendChild(li);
    }
}