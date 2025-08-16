const questions = [ {question : "What is the largest animal in the world?" , 
    answers : [ {text : "shark" , correct : false} , 
    {text : "blue whale" , correct : true} , 
    {text : "elephant" , correct : false} , 
    {text : "giraffe" , correct : false}

    ]
} , {question : "What is the smallest country in the world?" , 
    answers : [ {text : "Egypt" , correct : false} , 
    {text : "Vatican City" , correct : true} , 
    {text : "Emarites" , correct : false} , 
    {text : "Korea" , correct : false}

    ]
} , {question : "What is the largest desert in the world?" , 
    answers : [ {text : "Goby" , correct : false} , 
    {text : "Antarcatica" , correct : true} , 
    {text : "Sahara" , correct : false} , 
    {text : "Kalahari" , correct : false}

    ]
} , {question : "What is the smallest continent in the world?" , 
    answers : [ {text : "Asia" , correct : false} , 
    {text : "Australia" , correct : true} , 
    {text : "Antartica" , correct : false} , 
    {text : "Africa" , correct : false}

    ]
} , {question : "What is the fifth planet in our solar system?" , 
    answers : [ {text : "Mars" , correct : false} , 
    {text : "Jupiter" , correct : true} , 
    {text : "Mercury" , correct : false} , 
    {text : "Uranus" , correct : false}

    ]
} , {question : "What is the biggest continent in the world?" , 
    answers : [ {text : "North America" , correct : false} , 
    {text : "Aisa" , correct : true} , 
    {text : "Europe" , correct : false} , 
    {text : "South America" , correct : false}

    ]
} , {question : "Who was the first president of the U.S.A?" , 
    answers : [ {text : "Donald Trump" , correct : false} , 
    {text : "George Washington" , correct : true} , 
    {text : "Thomas Jefferson" , correct : false} , 
    {text : "Abraham Lincoln" , correct : false}

    ]
} , {question : "What is 100 + 50 - 25 + 50 - 75 + 150?" , 
    answers : [ {text : "150" , correct : false} , 
    {text : "250" , correct : true} , 
    {text : "300" , correct : false} , 
    {text : "75" , correct : false}

    ]
} , {question : "Who made th app called Amazon?" , 
    answers : [ {text : "Mark Rober" , correct : false} , 
    {text : "Jeff Bezos" , correct : true} , 
    {text : "Elon Mask" , correct : false} , 
    {text : "ishowspeed" , correct : false}

    ]
} ];
const question_element = document.getElementById("question");
const answer_buttons = document.getElementById("answer-buttons");
const next_button = document.getElementById("next-button");
let current_question_index = 0;
let score = 0;
function start_quiz(){
current_question_index = 0;
score = 0;
next_button.innerHTML = "next";
show_question();
}
function show_question(){
reset_state();
let current_question = questions[current_question_index];
let question_number = current_question_index +1;
question_element.innerHTML = question_number +". "+current_question.question;
current_question.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answer_buttons.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", select_answer);
  });
}
function reset_state(){
next_button.style.display = "none";
while (answer_buttons.firstChild){
    answer_buttons.removeChild(answer_buttons.firstChild);
}
}
function select_answer(e){
const selected_button = e.target;
const is_correct = selected_button.dataset.correct==="true";
if (is_correct)
{selected_button.classList.add("correct");
score ++;
}
else {
selected_button.classList.add("incorrect");
}
Array.from(answer_buttons.children).forEach((button) => {
    if (button.dataset.correct==="true"){
        button.classList.add("correct");
    }
    button.disabled = true;
} );
next_button.style.display = "block";
}
next_button.addEventListener("click",()=>{
if (current_question_index < questions.length){
handle_next_button();
}
else {
start_quiz();
}
})
function show_score(){
reset_state();
question_element.innerHTML = `you scored ${score} out of ${questions.length}`
}
function handle_next_button(){
current_question_index++;
if (current_question_index < questions.length){
show_question();
}
else {
    show_score();
}
}
start_quiz();