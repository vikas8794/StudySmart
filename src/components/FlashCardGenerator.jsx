import { useState } from "react";
import { generateFlashcards } from "../services/aiService";

const FlashcardGenerator = ({ text, onBack }) => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const response = await generateFlashcards(text);
    const cardList = response.trim().split("\n").filter(Boolean);
    setCards(cardList);
    setLoading(false);
  };
  return (
    <div className="text-center mt-4">
      <button onClick={onBack}>← Back</button>

      <h5>Generate Flashcards</h5>
      <button className="btn btn-warning" onClick={handleGenerate}>
        Generate
      </button>
      {loading && <p>Generating flashcards...</p>}
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#fff9db",
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "12px",
              margin: "10px",
              width: "250px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            {card}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlashcardGenerator;
