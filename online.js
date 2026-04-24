

//  CLI input/output
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Trivia questions
const questions = [
  {
    question: "What is the capital of Kenya?",
    options: ["A. Nairobi", "B. Mombasa", "C. Kisumu", "D. Nakuru"],
    answer: "A"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["A. Python", "B. Java", "C. C++", "D. JavaScript"],
    answer: "D"
  },
  {
    question: "What does CLI stand for?",
    options: [
      "A. Command Line Interface",
      "B. Computer Linked Input",
      "C. Code Level Integration",
      "D. Central Logic Interface"
    ],
    answer: "A"
  }
];

let score = 0;
let index = 0;
const TIME_LIMIT = 10; // seconds

function askQuestion() {
  if (index >= questions.length) {
    return endGame();
  }

  const q = questions[index];

  console.log(`\n📌 Question ${index + 1}: ${q.question}`);
  q.options.forEach(opt => console.log(opt));

  let timeLeft = TIME_LIMIT;
  console.log(`⏳ You have ${TIME_LIMIT} seconds`);

  // Timer countdown
  const timer = setInterval(() => {
    process.stdout.write(`\r⏱️ Time left: ${timeLeft}s `);
    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(timer);
      console.log("\n⏰ Time's up! Moving on...");
      index++;
      askQuestion();
    }
  }, 1000);

  rl.question("\nYour answer: ", (answer) => {
    clearInterval(timer);

    if (answer.trim().toUpperCase() === q.answer) {
      console.log("✅ Correct!");
      score++;
    } else {
      console.log(`❌ Wrong! Correct answer: ${q.answer}`);
    }

    index++;
    askQuestion();
  });
}

function endGame() {
  console.log("\n🎉 Game Over!");
  console.log(`📊 Final Score: ${score}/${questions.length}`);

  const percent = (score / questions.length) * 100;

  if (percent === 100) console.log("🏆 Excellent!");
  else if (percent >= 70) console.log("👏 Great job!");
  else if (percent >= 40) console.log("🙂 Not bad!");
  else console.log("📚 Try again!");

  rl.close();
}

// Start game
console.log("🎮 Welcome to CLI Trivia Game!");
askQuestion();
 


