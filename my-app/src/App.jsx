
import { useState, useEffect } from "react";
import questionsData from "./questions"; // Import directly

function App() {
  const [questions] = useState(questionsData);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [answers, setAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(30);

  // Timer per question
  useEffect(() => {
    if (showResults) return;
    const interval = setInterval(() => {
      setTimer((t) => {
        if (t === 1) {
          handleNext();
          return 30;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [current, showResults]);

  const handleNext = () => {
    if (!selected) return; // prevent next without selection

    const answerObj = {
      question: questions[current].question,
      selected,
      correct: questions[current].answer,
      isCorrect: selected === questions[current].answer
    };
    setAnswers([...answers, answerObj]);

    if (selected === questions[current].answer) setScore(score + 1);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected("");
      setTimer(30);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected("");
    setAnswers([]);
    setScore(0);
    setShowResults(false);
    setTimer(30);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>React Quiz App 📝</h1>

      {showResults ? (
        <div style={styles.results}>
          <h2>Your Score: {score} / {questions.length}</h2>
          <h3>Summary:</h3>
          <ul>
            {answers.map((ans, idx) => (
              <li key={idx} style={{ margin: "10px 0" }}>
                <b>Q:</b> {ans.question} <br />
                <b>Your Answer:</b> {ans.selected} {" "}
                {ans.isCorrect ? "✅" : "❌"} <br />
                {!ans.isCorrect && <span><b>Correct:</b> {ans.correct}</span>}
              </li>
            ))}
          </ul>
          <button onClick={handleRestart} style={styles.button}>Restart Quiz</button>
        </div>
      ) : (
        <div style={styles.quiz}>
          <div style={styles.progress}>
            Question {current + 1} / {questions.length} | Time: {timer}s
          </div>
          <h2 style={styles.question}>{questions[current].question}</h2>
          <div style={styles.options}>
            {questions[current].options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => setSelected(opt)}
                style={{
                  ...styles.optionButton,
                  border: selected === opt ? "2px solid #4CAF50" : "1px solid #ccc",
                  backgroundColor: selected === opt ? "#d4edda" : "#fff"
                }}
              >
                {opt}
              </button>
            ))}
          </div>
          <button
            onClick={handleNext}
            disabled={!selected}
            style={{
              ...styles.button,
              backgroundColor: selected ? "#4CAF50" : "#ccc",
              cursor: selected ? "pointer" : "not-allowed"
            }}
          >
            {current + 1 === questions.length ? "Finish" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    fontFamily: "Roboto, Arial, sans-serif",
    padding: "20px",
    border: "2px solid #4CAF50",
    borderRadius: "10px",
    backgroundColor: "#f9f9f9",
    textAlign: "center"
  },
  title: { color: "#4CAF50" },
  quiz: {},
  progress: { marginBottom: "20px", fontWeight: "bold" },
  question: { marginBottom: "15px" },
  options: { display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" },
  optionButton: { padding: "10px", borderRadius: "5px", cursor: "pointer", width: "100%" },
  button: { padding: "10px 20px", borderRadius: "5px", border: "none", color: "#fff" },
  results: { textAlign: "left" }
};

export default App;
