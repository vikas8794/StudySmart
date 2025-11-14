const GEMINI_API_KEY = "";

const GEMINI_API_URL = ``;

const fetchGeminiResponse = async (prompt) => {
  const response = await fetch(GEMINI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    }),
  });

  const data = await response.json();
  return (
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    "No response from Gemini"
  );
};

export const generateQuiz = async (text) => {
  const prompt = `Generate 5 one-mark multiple choice questions with 4 options each. Mark the correct answer with * or write 'Answer: ' after each.\n\nContent:\n${text}`;
  return await fetchGeminiResponse(prompt);
};

export const generateFlashcards = async (text) => {
  const prompt = `Summarize the following content into 5 short flashcard points. Each should be 1–2 sentences:\n\n${text}`;
  return await fetchGeminiResponse(prompt);
};
