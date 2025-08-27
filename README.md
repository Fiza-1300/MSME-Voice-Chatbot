🗣️ MSME Voice Assistant
A voice-enabled web chatbot designed to help MSME owners and startups easily access information about funding options, government schemes, and tax systems in different states of India. The chatbot uses speech recognition and speech synthesis to provide an interactive, human-like experience.
🚀 Features
🎤 Voice Input: Users can ask questions by speaking instead of typing
🧠 Keyword + Location Detection: Detects intent (funding, tax, schemes) and location (e.g., Delhi, Maharashtra)
🔊 Voice Output: Reads answers aloud for accessibility
📊 Knowledge Base (data.json): Contains verified MSME-related information for different states
📝 Text Input Option (optional): Users can type queries if voice is not available
💡 Context Memory: Remembers the last mentioned location in follow-up queries
🎨 Clean UI: Simple and mobile-friendly design
🧩 Tech Stack
Frontend: HTML, CSS, JavaScript
APIs:
Web Speech API (SpeechRecognition for input, SpeechSynthesis for output)
Data Source: Local data.json file (can be extended with live APIs later)


📂 Project Structure
msme-voice-assistant/
│
├── index.html       # Main webpage UI
├── script.js        # Core chatbot logic (voice recognition, matching, response)
├── data.json        # Knowledge base with MSME schemes, taxes, funding
└── style.css        # (Optional) Styling for the webpage


⚙️ Installation & Usage
1.Clone or download the project folder
   git clone https://github.com/yourusername/msme-voice-assistant.git

2.Open the index.html file in Google Chrome (recommended).

3.Click “🎤 Talk to Bot” and ask a question like:
 a). “What are the MSME schemes in Delhi?”
 b). “Tell me about funding in Maharashtra”
 c). “What taxes do startups in Delhi need to pay?”
 
4.The bot will display and speak the answer.


🧾 Example Queries
“Find funding options in Delhi”
“What tax do MSMEs pay in Delhi?”
“Government schemes for startups in Maharashtra”
“Tell me about MSME support in Gujarat”

🔮 Future Enhancements
🌐 Integrate with live government APIs for real-time updates
🗂️ Expand database with more states and schemes
📱 Convert into a Progressive Web App (PWA) for mobile use
🗣️ Add Hindi/other regional language support
🤖 Improve intent detection with NLP libraries (like TensorFlow.js or Rasa)
