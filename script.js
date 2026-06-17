let questions = [
    { q: "2 + 2 = ?", options: ["3","4","5","6"], answer: 1 },
    { q: "Capital of India?", options: ["Delhi","Mumbai","Chennai","Kolkata"], answer: 0 },
    { q: "Sun rises from?", options: ["West","East","North","South"], answer: 1 }
];

let index = 0;
let score = 0;
let time = 10;
let timer;

function startTimer(){
    time = 10;
    document.getElementById("timer").innerText = "Time: " + time;

    timer = setInterval(()=>{
        time--;
        document.getElementById("timer").innerText = "Time: " + time;

        if(time === 0){
            clearInterval(timer);
            nextQuestion();
        }
    },1000);
}
function restartQuiz(){
    index = 0;
    score = 0;

    shuffleQuestions(); // ✅ must

    document.getElementById("question").style.display="block";
    document.getElementById("options").style.display="block";
    document.getElementById("timer").style.display="block";
    document.getElementById("nextBtn").style.display="block";

    document.getElementById("result").innerHTML = "";

    document.getElementById("certificate").style.display="none";
    document.getElementById("leaderboard").style.display="none";

    loadQuestion();
}
function toggleMode(){
    document.body.classList.toggle("light");

    let btn = document.getElementById("modeBtn");

    if(document.body.classList.contains("light")){
        btn.innerText = "☀️ Light Mode";
    } else {
        btn.innerText = "🌙 Dark Mode";
    }
}
function loadQuestion(){

    let qBox = document.getElementById("question");
    let optBox = document.getElementById("options");

    // fade out first
    qBox.classList.add("fade-out");
    optBox.classList.add("fade-out");

    setTimeout(()=>{

        startTimer();

        let q = questions[index];
        qBox.innerText = q.q;

        let html = "";
        q.options.forEach((opt,i)=>{
            html += `<div class="option" onclick="checkAnswer(${i}, this)">${opt}</div>`;
        });

        optBox.innerHTML = html;

        // fade in
        qBox.classList.remove("fade-out");
        optBox.classList.remove("fade-out");

        qBox.classList.add("fade-in");
        optBox.classList.add("fade-in");

    }, 200);
    let progress = (index / questions.length) * 100;
document.getElementById("progress").style.width = progress + "%";
updateProgress();
}

function checkAnswer(i, el){
    clearInterval(timer);

    document.getElementById("options").style.pointerEvents = "none";

    let correct = questions[index].answer;
    let options = document.querySelectorAll(".option");
if(i !== correct){
    document.querySelector(".phone").classList.add("shake");

    setTimeout(()=>{
        document.querySelector(".phone").classList.remove("shake");
    },300);
}
    if(i === correct){
        el.classList.add("correct");
        score++;
        playSound("correct");
    } else {
        el.classList.add("wrong");
        options[correct].classList.add("correct");
        playSound("wrong");
    }

    // 🔥 AUTO NEXT HERE
    setTimeout(()=>{
        nextQuestion();
    }, 1000);
}

function nextQuestion(){
    index++;

    if(index < questions.length){
        loadQuestion();
    } else {
       saveScore();
showLeaderboard();
document.getElementById("leaderboard").style.display = "block";

// certificate show only AFTER leaderboard setup
document.getElementById("certificate").style.display="block";

document.getElementById("certScore").innerText =
"Score: " + score + "/" + questions.length;
      document.getElementById("question").style.display="none";
document.getElementById("options").style.display="none";
document.getElementById("timer").style.display="none";

let final = document.getElementById("result");
let count = 0;

let interval = setInterval(()=>{
    final.innerHTML = "🏆 Score: " + count + "/" + questions.length;
    count++;

    if(count > score){
        clearInterval(interval);
    }
}, 150);

document.getElementById("restartBtn").style.display="block";
showLeaderboard();
document.getElementById("leaderboard").style.display = "block";
    }
}
showLeaderboard();
function updateProgress(){
    let progress = (index / questions.length) * 100;
    document.getElementById("progress").style.width = progress + "%";
}

loadQuestion();
function showQuestionNumber(){
    document.getElementById("qno").innerText =
    "Question " + (index + 1) + " / " + questions.length;
}
function startGame(){
    document.getElementById("startScreen").style.display = "none";
    document.getElementById("gameScreen").style.display = "block";

    index = 0;
    score = 0;

    loadQuestion();
}
function downloadCert(){

    let cert = document.getElementById("certificate");

    // 🔥 IMPORTANT: make visible temporarily
    cert.style.display = "block";

    html2canvas(cert).then(canvas => {

        let link = document.createElement("a");
        link.download = "certificate.png";
        link.href = canvas.toDataURL();
        link.click();

        // 🔥 back to hidden after download
        cert.style.display = "none";
    });
}
function shuffleQuestions(){
    questions.sort(() => Math.random() - 0.5);
}
function saveScore(){
    let scores = JSON.parse(localStorage.getItem("scores")) || [];

    scores.push({
        score: score,
        total: questions.length,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("scores", JSON.stringify(scores));
}
function showLeaderboard(){
    let scores = JSON.parse(localStorage.getItem("scores")) || [];

    let list = "";

    scores.reverse().forEach((s)=>{
        list += `<li>🏆 ${s.score}/${s.total} - ${s.date}</li>`;
    });

    document.getElementById("scoreList").innerHTML = list;
}
function clearBoard(){
    localStorage.removeItem("scores");
    document.getElementById("scoreList").innerHTML = "";
}
shuffleQuestions();
loadQuestion();
updateProgress();