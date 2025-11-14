import React, { useState } from "react";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
const PDFUpload = ({ setText, onNext }) => {
  const [loading, setLoading] = useState(false);

  const handlePDF = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    const reader = new FileReader();
    reader.onload = async () => {
      const typedArray = new Uint8Array(reader.result);
      const pdf = await pdfjsLib.getDocument(typedArray).promise;
      let fullText = "";
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const strings = content.items.map((item) => item.str);
        fullText += strings.join(" ") + "\n\n";
      }

      setText(fullText);
      setLoading(false);
      onNext();
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="text-center mt-4">
      <h4>Upload your PDF</h4>
      <input type="file" accept="application/pdf" onChange={handlePDF} />
      {loading && <p>Reading PDF...</p>}
    </div>
  );
};

export default PDFUpload;
