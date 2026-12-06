const express = require("express");

const app = express();

app.use(express.json());

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("Translation server is running!");
});

app.post("/translate", async (req, res) => {
  const text = req.body.text;
  const sourceLang = req.body.sourceLang || "en";
  const targetLang = req.body.targetLang || "hi";

  if (!text) {
    return res.status(400).json({
      error: "Please enter text to translate."
    });
  }

  const languagePair = `${sourceLang}|${targetLang}`;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${languagePair}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!data.responseData || !data.responseData.translatedText) {
      return res.status(500).json({
        error: "Translation service could not translate this text."
      });
    }

    res.json({
      translatedText: data.responseData.translatedText
    });
  } catch (error) {
    res.status(500).json({
      error: "Could not connect to the translation service."
    });
  }
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});