let timer = document.querySelector(".timer");
let start = document.querySelector(".start");
let stopB = document.querySelector(".stop");
let reset = document.querySelector(".reset");

let startTime = 0;
let elapsedTime = 0;
let timerInterval;

function startTimer() {
   startTime = Date.now() - elapsedTime;

  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    timer.textContent = formateTime(elapsedTime)
  }, 10)

  start.disabled = true;
  stopB.disabled = false;
}

function formateTime(elapsedTime) {
  let milliseconds = Math.floor((elapsedTime % 1000) / 10);
  let seconds = Math.floor((elapsedTime % (1000 * 60)) / 1000);
  let minutes = Math.floor((elapsedTime % (1000 * 60 * 60)) / (1000 * 60));
  let hours = Math.floor(elapsedTime / (1000 * 60 * 60));

  return (
    (hours ? (hours > 9 ? hours : "0" + hours) : "00") +
    ":" +
    (minutes ? (minutes > 9 ? minutes : "0" + minutes) : "00") +
    ":" +
    (seconds ? (seconds > 9 ? seconds : "0" + seconds) : "00") +
    "." +
    (milliseconds > 9 ? milliseconds : "0" + milliseconds)
  );
  
}

function stopTimer(){
  clearTimeout(timerInterval);
  start.disabled = false;
  stopB.disabled = true;
}

function resetTimer(){
  clearTimeout(timerInterval);

  timer.textContent = "00:00:00"
  start.disabled = false;
  stopB.disabled = true;
}

start.addEventListener("click" , startTimer);
stopB.addEventListener("click" , stopTimer);
reset.addEventListener("click" , resetTimer);
