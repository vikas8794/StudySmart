const ChoicePanel = ({ onSelect, onBack }) => (
  <div className="text-center mt-4">
    <button onClick={onBack}>← Back</button>
    <h5>What would you like to generate</h5>
    <button className="btn btn-info m-2" onClick={() => onSelect("quiz")}>
      Quiz
    </button>
    <button
      className="btn btn-warning m-2"
      onClick={() => onSelect("flashcard")}
    >
      FlashCards
    </button>
  </div>
);

export default ChoicePanel;
