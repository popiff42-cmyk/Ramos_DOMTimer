let seconds = 0;
let timerInterval = '';
let timerRunning = false


let timerDisplay = document.getElementById('timerDisplay');
let startButton = document.getElementById('startTimer');
let stopButton = document.getElementById('stopTimer');
let resetButton = document.getElementById('resetTimer');


startButton.addEventListener('click', function() {
    if (timerRunning == false) {
        timerRunning = true;
        timerInterval = setInterval(function() {
        seconds = seconds + 1;
        timerDisplay.innerHTML = seconds;
    }, 1000);
    }
});


stopButton.addEventListener('click', function() {
    clearInterval(timerInterval);
    timerRunning = false;
});


resetButton.addEventListener('click', function() {
    clearInterval(timerInterval);
    seconds = 0;
    timerDisplay.innerHTML = seconds;
    timerRunning = false
});
