

//  CLI COMMANDS
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// The  questions
const questions = [
  {
    question: "What is the capital of Uganda?",
    options: ["1. KAMPALA", "2.JINJA", "3. MBALE", "4. MASAKA"],
    answer: "1"
  },
  {
    question: "Which is the largest mammal?",
    options: ["1. Blue Whale", "2. Elephant", "3.Girrafe", "4. Hippopotomus"],
    answer: "1"

  },
  {
    question: "What does KM stand for?",
    options: [
      "A. Kilometer",
      "B. Kommittee"
      
    ],
    answer: "A"
  }
];

let score = 0;
let index = 0;
const Time_Limit=100 // seconds
//Function to ask questions

function askQuestion ()  {if (index >= questions.length) {
    return endGame();
  }

}

    if (index >= questions.length) {
    return endGame();
}
    {if (index >= questions.length) {
    return endGame();}

    };

  

  const q = questions[index];

  console.log(`\n Question ${index + 1}: ${q.question}`);
  q.options.forEach(opt => console.log(opt));

  let timeLeft = TIME_LIMIT = 10; // seconds;
  console.log(` You have ${TIME_LIMIT}  seconds`);

  // Countdown
  const timer = setInterval(() => {
    process.stdout.write(`\r Time left: ${timeLeft}s `);
    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(timer);
      console.log("\ Time's up! Moving on...");
      index++;
      askQuestion();
    }
  }, 1000);

  rl.question("\nYour answer: ", (answer) => {
    clearInterval(timer);

    if (answer.trim().toUpperCase() === q.answer) {
      console.log(" Correct!");
      score++;
    } else {
      console.log(` Wrong! Correct answer: ${q.answer}`);
    }

    index++;
    askQuestion();
  });
//Function to end the game

function endGame() {
  console.log("Game Over!");
  console.log(`Final Score: ${score}/${questions.length}`);

  

  rl.close();
}

// Start game
console.log(" Welcome to CLI Trivia Game!");
askQuestion();
 


