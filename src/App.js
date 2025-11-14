import { signOut } from "firebase/auth";
import { useState } from "react";
import { auth } from "./services/Auth";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import PDFUpload from "./components/PDFUpload";
import ChoicePanel from "./components/ChoicePanel";
import QuizGenerator from "./components/QuizGenerator";
import FlashcardGenerator from "./components/FlashCardGenerator";

function App() {
  const [user, setUser] = useState(null);
  const [pdfText, setPdfText] = useState("");
  const [step, setStep] = useState("upload");
  const [choice, setChoice] = useState("");

  const handleLogout = () => {
    signOut(auth).then(() => setUser(null));
  };
  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="container">
        {!user ? (
          <Login setUser={setUser} />
        ) : step === "upload" ? (
          <PDFUpload setText={setPdfText} onNext={() => setStep("choice")} />
        ) : step === "choice" ? (
          <ChoicePanel
            onSelect={(val) => {
              setChoice(val);
              setStep("generate");
            }}
            onBack={() => setStep("upload")}
          />
        ) : choice === "quiz" ? (
          <QuizGenerator text={pdfText} onBack={() => setStep("choice")} />
        ) : (
          <FlashcardGenerator text={pdfText} onBack={() => setStep("choice")} />
        )}
      </div>
    </>
  );
}

export default App;
