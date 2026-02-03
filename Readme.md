DigiShield 🛡
India's Cyber Safety Shield
Live Demo: https://digishield.netlify.app/

About The Project
DigiShield is a comprehensive, human-centered web portal designed to educate and empower every Indian to navigate the digital world safely and confidently. This project was developed as a submission for the 

CodeFury 8.0 national-level hackathon, organized by IEEE UVCE Computer Society.




Our solution directly addresses 

Theme 3: Safety and Security , which highlighted the rapid increase in cyber fraud cases across India. The challenge was to design an innovative platform that raises awareness and educates diverse demographics—such as students, professionals, homemakers, and senior citizens—against unique digital threats like phishing, UPI scams, and identity theft. DigiShield is our answer to this critical national need.



Features
DigiShield is packed with interactive and practical features to make cyber safety accessible and engaging for everyone:

Personalized Learning Hub: A core feature that provides tailored safety guides and interactive challenges based on user personas like "Student," "Homemaker," or "Senior Citizen".

Realistic Scam Simulator: A chat-based simulation where users can safely interact with realistic scam scenarios (e.g., Fake Courier, Friend in Trouble) and learn to spot red flags through instant feedback.

AI-Powered Safety Tools:

Suspicious Message Analyzer: An AI tool to analyze potentially fraudulent SMS or email content for warning signs.

Password Strength Checker: An instant analysis of password strength with suggestions for improvement.

Live Cybercrime News Feed: A real-time, filterable news feed powered by the NewsAPI that keeps users updated on the latest cybersecurity threats and data breaches.

Secure User Authentication: A complete sign-up and login system powered by Firebase, allowing for a personalized user experience.

Direct Crime Reporting: A prominent "Report Scam" button that directs users straight to the official Government of India's National Cyber Crime Reporting Portal, empowering them to take immediate action.

🛠 Tech Stack
This project was built using a modern, scalable, and secure technology stack:

Frontend:

HTML5

CSS3

Vanilla JavaScript

Backend & Services:

Firebase Authentication: For secure user management.

Netlify Functions: For securely handling API requests on the server-side.

APIs:

Google Generative AI: Powers the AI Safety Tools.

NewsAPI: For the live news feed.

Getting Started
To get a local copy up and running, follow these simple steps.

Prerequisites
You need a modern web browser and a code editor like VS Code with the "Live Server" extension.

Installation & Setup
Clone the repository:

Bash

git clone https://github.com/your-username/digishield.git
Navigate to the project directory:

Bash

cd digishield
API Key Setup (Important):
This project uses serverless functions to protect API keys. To run it locally with the Netlify CLI, you would create a .env file in the root directory and add your secret keys:

VITE_NEWS_API_KEY='Your_NewsAPI_Key_Here'
VITE_GOOGLE_AI_KEY='Your_Google_AI_Key_Here'
Launch the website:

Open the project in VS Code.

Right-click on home.html and select "Open with Live Server".

Team
This project was proudly developed by Random Guys for the CodeFury 8.0 Hackathon.

Acknowledgements
We extend our gratitude to 

IEEE UVCE and the CodeFury 8.0 organizing committee for providing this incredible platform and opportunity.



Thanks to the judges and mentors for their guidance.