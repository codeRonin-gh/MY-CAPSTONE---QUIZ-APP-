import React, { useState } from "react";
import "./index.css";

const App = () => {
  const [username, setUsername] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [started, setStarted] = useState(false);
  const [showSplash, setShowSplash] = useState(false);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showTrophy, setShowTrophy] = useState(false);

  const categories = [
    "History",
    "Literature",
    "Music",
    "Health",
    "General Knowledge",
  ];

  // 🔹 More questions (default 10)
  const questions = [
    {
      category: "General Knowledge",
      question: "What is the capital of France?",
      options: ["Paris", "Rome", "Madrid", "London"],
      answer: "Paris",
    },
    {
      category: "History",
      question: "Who was the first President of Ghana?",
      options: ["Kwame Nkrumah", "Kofi Annan", "J. J. Rawlings", "John Kufuor"],
      answer: "Kwame Nkrumah",
    },
    {
      category: "Music",
      question: "Which instrument has 88 keys?",
      options: ["Piano", "Guitar", "Violin", "Drums"],
      answer: "Piano",
    },
    {
      category: "Literature",
      question: "Who wrote 'Things Fall Apart'?",
      options: [
        "Chinua Achebe",
        "Wole Soyinka",
        "Ngugi wa Thiong’o",
        "Ama Ata Aidoo",
      ],
      answer: "Chinua Achebe",
    },
    {
      category: "Health",
      question:
        "Which vitamin is produced when the skin is exposed to sunlight?",
      options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin E"],
      answer: "Vitamin D",
    },
    {
      category: "Music",
      question: "Which singer is known as the 'King of Pop'?",
      options: ["Elvis Presley", "Michael Jackson", "Prince", "James Brown"],
      answer: "Michael Jackson",
    },
    {
      category: "General Knowledge",
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Mars", "Jupiter", "Venus"],
      answer: "Mars",
    },
    {
      category: "History",
      question: "In what year did World War II end?",
      options: ["1940", "1945", "1950", "1960"],
      answer: "1945",
    },
    {
      category: "Literature",
      question: "Which author created Harry Potter?",
      options: ["J.K. Rowling", "C.S. Lewis", "Tolkien", "Roald Dahl"],
      answer: "J.K. Rowling",
    },
    {
      category: "Health",
      question: "How many bones are in the adult human body?",
      options: ["206", "210", "190", "250"],
      answer: "206",
    },
  ];

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handlePreStart = () => {
    if (username && selectedCategories.length > 0) {
      setShowSplash(true);
    } else {
      alert("Please enter a username and select at least one category.");
    }
  };

  const startQuiz = () => {
    setStarted(true);
    setShowSplash(false);
  };

  const handleAnswer = (option) => {
    const correct = questions[currentQuestion].answer;
    if (option === correct) {
      setScore(score + 1);
      setShowTrophy(true);
      setTimeout(() => setShowTrophy(false), 1200);
    }
    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 800);
    } else {
      alert(
        `Quiz completed! 🎉 Final Score: ${
          score + (option === correct ? 1 : 0)
        }`
      );
      setStarted(false);
      setScore(0);
      setCurrentQuestion(0);
    }
  };

  // 🔹 Splash screen
  if (showSplash) {
    return (
      <div className="app-container splash-bg">
        <div className="splash-text">
          <h1 className="pop-title">QUIZZIES</h1>
          <h2 className="pop-subtitle">WELCOME {username.toUpperCase()}</h2>
          <button className="start-btn" onClick={startQuiz}>
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="app-container default-bg">
        <div className="sign-in-card">
          <h1 className="title">Welcome to Quizzies</h1>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="input-box"
          />
          <h2 className="subtitle">Choose Categories</h2>
          <div className="category-list">
            {categories.map((cat) => (
              <label key={cat} className="category-item">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                />
                {cat}
              </label>
            ))}
          </div>
          <button onClick={handlePreStart} className="start-btn">
            Continue
          </button>
        </div>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div
      className={`app-container category-bg ${q.category
        .toLowerCase()
        .replace(" ", "-")}`}
    >
      <div className="quiz-card">
        <h2 className="subtitle">
          {q.category} — Question {currentQuestion + 1} / {questions.length}
        </h2>
        <p className="question">{q.question}</p>
        <div className="answers-vertical">
          {q.options.map((option, idx) => (
            <label key={idx} className="answer-label">
              <input
                type="checkbox"
                className="answer-checkbox"
                onChange={() => handleAnswer(option)}
              />
              {option}
            </label>
          ))}
        </div>
        <p className="score">Score: {score}</p>
        {showTrophy && <div className="trophy">🏆</div>}
      </div>
    </div>
  );
};

export default App;
