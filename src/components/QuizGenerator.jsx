import { useState } from "react";
import { generateQuiz } from "../services/aiService";

const QuizGenerator = ({ text, onBack }) => {
  const [quiz, setQuiz] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateQuiz(text);
    setQuiz(result.trim());
    setLoading(false);
  };

  return (
    <div className="text-center mt-4">
      <button onClick={onBack}>← Back</button>
      <h5>Generate 1-mark Quiz</h5>
      <button className="btn btn-info" onClick={handleGenerate}>
        Generate Quiz
      </button>
      {loading && <p>Generating quiz...</p>}
      <pre
        style={{ textAlign: "left", whiteSpace: "pre-wrap", marginTop: "20px" }}
      >
        {quiz}
      </pre>
    </div>
  );
};

export default QuizGenerator;
