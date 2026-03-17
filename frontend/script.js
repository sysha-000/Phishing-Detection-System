// ----------------------
// SCREEN NAVIGATION
// ----------------------
function showScreen(id){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0,0);
}


// ----------------------
// HERO IMAGE SLIDER
// ----------------------
let heroImages = document.querySelectorAll('.hero-images img');
let current = 0;

if(heroImages.length > 0){
  heroImages[0].style.opacity = 1;
}

setInterval(()=>{
  if(heroImages.length > 0){
    heroImages.forEach(img => img.style.opacity = 0);
    current = (current + 1) % heroImages.length;
    heroImages[current].style.opacity = 1;
  }
}, 2500);


// ----------------------
// GEMINI AI CHATBOT
// ----------------------
async function scanMessage(){
  let msg = document.getElementById('chatMsg').value;

  // Validation
  if(msg.trim() === ""){
    document.getElementById('chatResp').innerText = "⚠️ Please enter your text to scan";
    return;
  }

  document.getElementById('chatResp').innerText = "🔍 Analyzing with AI...";

  try{
    let response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyB1KqTC3_MshVoussl3iPAA4T_HmCZ1Zqg", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `You are a cybersecurity expert.

Analyze the message and respond strictly in this format:

Risk Level: (Low/Medium/High)
Type: (Phishing / SMS Scam / Social Media Scam / Safe)
Reason: (1-2 lines simple explanation)

Message:
${msg}`
              }
            ]
          }
        ]
      })
    });

    let data = await response.json();

    // Safe extraction
    let result = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if(result){
      document.getElementById('chatResp').innerText = result;
    } else {
      document.getElementById('chatResp').innerText = "⚠️ No response from AI";
    }

  } catch(error){
    document.getElementById('chatResp').innerText = "❌ Error connecting to AI";
    console.error(error);
  }
}


// ----------------------
// TRAIN SECTION
// ----------------------
let trainExamples = [
  "Your bank account is at risk! Click this link immediately.",
  "Win a ₹1000 gift card by filling this form.",
  "Hello, let's meet tomorrow for lunch.",
  "Update your password now or your account will be locked.",
  "Congrats! You have been selected for a prize.",
  "Can we reschedule our meeting to next week?"
];

let trainAnswers = [true, true, false, true, true, false];

let trainIndex = 0;


// Show question
function showTrain(){
  document.getElementById('trainMessage').innerText = trainExamples[trainIndex];
  document.getElementById('trainResult').innerText = "";
}


// Answer check
function trainAnswer(userAnswer){
  let correct = trainAnswers[trainIndex];
  let result = document.getElementById('trainResult');

  if(userAnswer === correct){
    result.innerText = "✅ Correct! This is a scam.";
    result.style.color = "limegreen";
  } else {
    result.innerText = "❌ Wrong! Stay alert.";
    result.style.color = "red";
  }
}


// Next question
function nextTrain(){
  trainIndex = (trainIndex + 1) % trainExamples.length;
  showTrain();
}


// Previous question
function prevTrain(){
  trainIndex = (trainIndex - 1 + trainExamples.length) % trainExamples.length;
  showTrain();
}


// Initialize
showTrain();