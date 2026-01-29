const questions = [
    {
        question: "Which of the following is not a front-end technology?",
        answers: [
            {text: "HTML", correct: false},
             {text: "CSS", correct: false},
              {text: "JavaScript", correct: false},
               {text: "SOL", correct: true},

        ]
    },
    {
        question: "Amongst which of the following programming language is used as a server-side language?",
        answers: [
            {text: "Python", correct: false},
             {text: "C++", correct: false},
              {text: "JavaScript", correct: false},
               {text: "Both Python & JavaScript", correct: true},
        ]
    },
    {
        question: "Amongst which of the following type of database is used in Full stack development?",
        answers: [
            {text: "Relational", correct: true},
             {text: "JSON", correct: false},
              {text: "XML", correct: false},
               {text: "GraphQL", correct: false},
        ]
    },
    {
        question: "Amongst which of the following protocol is used to exchange the data between client and server?",
        answers: [
            {text: "HTTP", correct: true},
             {text: "TCP/IP", correct: false},
              {text: "SMTP", correct: false},
               {text: "FTP", correct: false},
        ]
    },
    {
        question: "Amongst which of the following is not a NoSQL database used in Full Stack Development?",
        answers: [
            {text: "MongoDB", correct: false},
             {text: "PostgreSQL", correct: false},
              {text: "CouchDB", correct: false},
               {text: "Hadoop", correct: true},
        ]
    },
     {
        question: "Which of the following is an array method in JavaScript?",
        answers: [
            {text: "map", correct: false},
             {text: "every", correct: false},
              {text: "reduce", correct: false},
               {text: "all the above", correct: true},
        ]
    },
];
const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
   resetState();

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;

    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);

        // select ans
       if (answer.correct) {
    button.dataset.correct = "true";
}

        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){                     //hides button and ans
    nextButton.style.display = "none";
    answerButton.innerHTML = "";
}

 function selectAnswer(e){                //select ans
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect){
        selectedBtn.classList.add("correct");
        score++ //increase the score
    } else {
        selectedBtn.classList.add("incorrect")

    }
 

Array.from(answerButton.children).forEach(button => {     //show correct ans and disables all other button
    if(button.dataset.correct === "true"){
        button.classList.add("correct");
    }
    button.disabled = true;
}); 
nextButton.style.display = "block";
}

function showScore () {                          //shows score
     resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length} !`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton () {     //takes to next question
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", ()=> {
    if(currentQuestionIndex < questions.length) {
   handleNextButton();
    } else {
        startQuiz();
    }
});
startQuiz();
