const speakBtn = document.getElementById("speakBtn");
const responseDiv = document.getElementById("response");

speakBtn.onclick = () => {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-IN";
  recognition.start();

  recognition.onresult = async (event) => {
    const userInput = event.results[0][0].transcript.toLowerCase();
    console.log("You said:", userInput);
    responseDiv.innerHTML = `You said: "${userInput}"<br><br>Looking for answers...`;

    const res = await fetch("data.json");
    const data = await res.json();

    let found = false;

    for (const item of data) {
      if (userInput.includes(item.keyword) && userInput.includes(item.location)) {
        found = true;
        responseDiv.innerHTML = `<strong>Answer:</strong><br>${item.response}`;
        speak(item.response);
        break;
      }
    }

    if (!found) {
      responseDiv.innerHTML = "❌ Sorry, I couldn't find anything for that. Try asking about funding, tax, or schemes in Delhi or other cities.";
      speak("Sorry, I couldn't find anything for that.");
    }
  };
};

function speak(text) {
  const synth = window.speechSynthesis;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-IN";
  synth.speak(utter);
}