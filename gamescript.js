document.addEventListener("DOMContentLoaded", () => {
    let timeLeft = 60;
    let timer;
    const timerDisplay = document.getElementById("timer");
    const gameBox = document.querySelector(".box");

    function startTimer() {
        clearInterval(timer);
        timeLeft = 60;
        timerDisplay.innerHTML = "Time left: " + timeLeft + "s";

        timer = setInterval(() => {
            timeLeft--;
            timerDisplay.innerHTML = "Time left: " + timeLeft + "s"
            if (timeLeft == 0) {
                clearInterval(timer);
                timerDisplay.innerHTML = "Time's up!";
                alert("You ran out of time! Restarting...");
                location.reload();
            }
        }, 1000);
    }

    function triggerWrong() {
        gameBox.classList.add("shake");
        setTimeout(() => gameBox.classList.remove("shake"), 400);
    }

    document.body.style.backgroundImage = "url('level1.jpeg')";
    startTimer();

    window.showHint = function (level) {
        document.getElementById("hint" + level).classList.toggle("hidden");
    };

    window.exitGame = function () {
        if (confirm("Are you sure you want to exit?")) {
            window.location.href = "Main.html";
        }
    };

    window.checkLevel1 = function () {
        let ans = document.getElementById("answer1").value.trim().toLowerCase();
        let msg = document.getElementById("msg1");

        if (ans === "gender equality") {
            clearInterval(timer);
            msg.innerHTML = "Correct! Moving to Level 2...";
            msg.className = "success";

            setTimeout(() => {
                document.getElementById("level1").classList.add("hidden");
                document.getElementById("level2").classList.remove("hidden");
                gameBox.classList.remove("align-right");
                gameBox.classList.add("align-center");
                document.body.style.backgroundImage = "url('level2.jpeg')";
                startTimer();
            }, 1000);
        } else {
            msg.innerHTML = "Wrong answer!";
            msg.className = "error";
            triggerWrong();
        }
    };

    window.checkLevel2 = function () {
        let ans = document.getElementById("answer2").value.trim().toLowerCase();
        let msg = document.getElementById("msg2");

        if (ans === "zero hunger" || ans === "0 hunger") {
            clearInterval(timer);
            msg.innerHTML = "Correct! Moving to Level 3...";
            msg.className = "success";

            setTimeout(() => {
                document.getElementById("level2").classList.add("hidden");
                document.getElementById("level3").classList.remove("hidden");
                document.body.style.backgroundImage = "url('level3.jpeg')";
                startTimer();
            }, 1000);
        } else {
            msg.innerHTML = "Wrong answer!"; msg.className = "error";
            triggerWrong();
        }
    };

    window.checkLevel3 = function () {
        let ans = document.getElementById("answer3").value.trim().toLowerCase();
        let msg = document.getElementById("msg3");

        if (ans === "no poverty") {
            clearInterval(timer);
            msg.innerHTML = "Correct!";
            msg.className = "success";
            setTimeout(() => {
                document.getElementById("level3").classList.add("hidden"); document.getElementById("win").classList.remove("hidden");
                document.body.classList.add("win-bg");
            }, 1000);
        } else {
            msg.innerHTML = "Wrong answer!";
            msg.className = "error";
            triggerWrong();
        }
    };
});