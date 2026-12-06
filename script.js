const translateButton = document.getElementById("translateButton");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");

translateButton.addEventListener("click", async () => {
  const text = inputText.value.trim();

  if (!text) {
    outputText.value = "Please enter text to translate.";
    return;
  }

  outputText.value = "Translating...";

  try {
    const response = await fetch("http://localhost:3000/translate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text: text,
        sourceLang: sourceLang.value,
        targetLang: targetLang.value
      })
    });

    const data = await response.json();

    if (!response.ok) {
      outputText.value = data.error || "Translation failed.";
      return;
    }

    outputText.value = data.translatedText;
  } catch (error) {
    outputText.value = "Could not connect to the translation server.";
  }
});