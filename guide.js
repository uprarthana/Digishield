document.addEventListener('DOMContentLoaded', () => {
    const screens = {
        selection: document.getElementById('persona-selection-screen'),
        hub: document.getElementById('persona-hub-view'),
        sim: null
    };

    let state = {
        persona: null,
        scenarios: [],
        index: 0,
        score: 0,
        incorrect: []
    };

    const personaData = {
        students: {
            title: "Guide for Students",
            guides: [{ title: "The 'Task-Based' Job Scam", content: "<p>This is a fast-growing scam on platforms like Telegram and WhatsApp.</p><ul><li><strong>The Trap:</strong> You're offered easy money for simple tasks like 'liking YouTube videos' or 'writing Google reviews'. Initially, they pay you small amounts (e.g., ₹150) to gain your trust.</li><li><strong>The Twist:</strong> They then add you to a 'premium' group and ask you to invest a larger sum (e.g., ₹5,000) for 'prepaid tasks' that promise much higher returns. Once you pay, they block you and disappear.</li><li><strong>The Rule:</strong> If a job asks YOU to pay money for any reason, it is a scam.</li></ul>" }, { title: "Protecting Your Digital Reputation", content: "<p>What you post online can have real-world consequences for college admissions and future jobs.</p><ul><li><strong>Action 1:</strong> Conduct a 'digital audit'. Search your name online and review what comes up. Untag yourself from unprofessional photos.</li><li><strong>Action 2:</strong> Use strong, unique passwords for every account and enable Two-Factor Authentication (2FA). This prevents hackers from taking over your accounts and posting malicious content in your name.</li><li><strong>Action 3:</strong> Be wary of 'sextortion' scams, where fraudsters trick you into sharing compromising images and then blackmail you. Never share intimate photos online.</li></ul>" }],
            scenarios: [{ message: "You receive this offer on Telegram: 'CONGRATS! You are selected for a part-time job. Earn ₹3000 daily by liking 20 YouTube videos. To start, please pay a one-time registration fee of ₹999. This is 100% refundable.'", options: [{ text: "Pay the fee. It's refundable and the job sounds easy.", correct: false }, { text: "Block the number. A real job would never ask for money.", correct: true }], feedback: "Correct! This is a classic task-based scam. The initial promise of easy money is a lure to get you to pay the larger 'fee'." }, { message: "You get an email from 'admin@yourcollege.co.in.net' saying 'Your library account has overdue books. Click here to login and pay the fine to avoid suspension.'", options: [{ text: "Login with my college ID and password to check.", correct: false }, { text: "Ignore it. The email address looks suspicious.", correct: true }], feedback: "Correct! The email address is fake ('co.in.net'). Scammers create lookalike domains to trick you. Always check the sender's address carefully." }, { message: "You find a perfect flat for rent online. The 'owner' says many people are interested and asks you to UPI ₹5,000 as a 'token deposit' to reserve it before you can visit.", options: [{ text: "Pay the deposit to secure the flat.", correct: false }, { text: "Insist on visiting the flat first before paying anything.", correct: true }], feedback: "Correct! Never pay a deposit for a rental property you haven't seen in person. This is a very common rental scam." }]
        },
        homemakers: {
            title: "Guide for Homemakers",
            guides: [{ title: "The Fake Courier / FedEx Scam", content: "<p>This scam creates panic by involving your name with illegal activities.</p><ul><li><strong>The Call:</strong> You get a call from someone pretending to be from FedEx or another courier company. They claim a parcel in your name containing illegal items (like drugs or fake passports) has been seized by customs.</li><li><strong>The Threat:</strong> They transfer the call to a fake police officer who threatens you with arrest and legal action. They may even show you a fake police ID on a video call.</li><li><strong>The Demand:</strong> To clear your name, you must transfer a large sum of money for 'verification'. This is a lie. Real police will never ask for money over the phone.</li></ul>" }, { title: "Safe Online Shopping & Payments", content: "<p>Protect your family's finances while shopping online.</p><ul><li><strong>Action 1:</strong> Always prefer Cash on Delivery (COD) when shopping from new or unfamiliar websites.</li><li><strong>Action 2:</strong> Never save your card details on websites. It's safer to enter them each time.</li><li><strong>Action 3:</strong> If a deal on an Instagram or Facebook page seems too good to be true, it is. Stick to official brand websites and trusted platforms like Amazon and Flipkart.</li></ul>" }],
            scenarios: [{ message: "An Instagram ad shows a popular brand's pressure cooker, usually ₹3,000, for just ₹499. The ad says 'Flash sale, today only! Pay via UPI to confirm order.'", options: [{ text: "It's a great deal, I should buy it now!", correct: false }, { text: "The price is too low and they only accept UPI. It's likely a scam.", correct: true }], feedback: "Correct! An extreme discount combined with a risky payment method like UPI is a huge red flag for a shopping scam." }, { message: "You get an SMS: 'Dear Customer, your electricity bill for last month is unpaid. Your power will be disconnected tonight at 9:30 PM. Please call our officer Mr. Sharma on 98XXXXXX to resolve.'", options: [{ text: "Call the number immediately to avoid a power cut.", correct: false }, { text: "Ignore the SMS and check my bill on the official electricity board app.", correct: true }], feedback: "Correct! Scammers create panic. Always verify bills through official channels, never by calling a number in an SMS." }, { message: "You search for a customer care number online and call it. The 'executive' says to fix your issue, you must install a 'screen sharing' app on your phone.", options: [{ text: "Install the app so they can help me.", correct: false }, { text: "Hang up. A real executive will never ask for screen access.", correct: true }], feedback: "Correct! Scammers use screen sharing apps to see your bank details and OTPs. Never grant screen access to a stranger." }]
        },
        seniors: {
            title: "Guide for Senior Citizens",
            guides: [{ title: "The 'Digital Arrest' Scam", content: "<p>This is a sophisticated scam designed to create extreme fear.</p><ul><li><strong>The Threat:</strong> A scammer calls, pretending to be a senior police officer from Mumbai or Delhi. They claim your bank account or phone number was used in a major crime.</li><li><strong>The 'Arrest':</strong> They will force you onto a Skype or WhatsApp video call, show you a fake police station background, and tell you that you are under 'digital arrest'. You are forbidden from ending the call or talking to anyone else.</li><li><strong>The Goal:</strong> They hold you 'hostage' on the call for hours, psychologically breaking you down until you agree to transfer all your savings to them for 'investigation'. Real police do not operate this way.</li></ul>" }, { title: "AI Voice Cloning - The New Emergency", content: "<p>Scammers can now perfectly imitate the voice of your loved ones.</p><ul><li><strong>The Call:</strong> You receive a frantic call. The voice sounds exactly like your son, daughter, or grandchild. They claim to be in an accident or in trouble with the police and desperately need money sent via UPI immediately.</li><li><strong>The Action:</strong> Do not panic. Hang up. Call your loved one back on the number you already have saved in your phone. This is the only way to confirm if the emergency is real.</li></ul>" }],
            scenarios: [{ message: "A call from an unknown number: 'Hello Amma? It's me, Rohan. I'm in an accident, my phone broke. I need ₹15,000 urgently on this number for the hospital. Please send it fast!' The voice sounds exactly like your son.", options: [{ text: "Immediately send the money to help him.", correct: false }, { text: "Hang up and call Rohan's actual number to check.", correct: true }], feedback: "Correct! This is the safest action. Even if a voice sounds real, always verify an emergency by calling back on a trusted number." }, { message: "You receive a call: 'Hello, I am calling from the Telecom Department. Your Aadhaar is linked to an illegal number. To avoid a case, we need to do a video verification on Skype.'", options: [{ text: "Follow their instructions to clear my name.", correct: false }, { text: "Hang up. Government agencies don't operate like this.", correct: true }], feedback: "Correct! This is the start of a 'Digital Arrest' scam. Government bodies will never contact you on WhatsApp or Skype for such matters." }, { message: "An SMS says: 'Congratulations! Your mobile number has won the KBC lottery of ₹25 Lakhs. To claim, send a WhatsApp message to this number: 78XXXXXX.'", options: [{ text: "Message them to find out how to get the money.", correct: false }, { text: "Delete the message. It's a well-known scam.", correct: true }], feedback: "Correct! Lottery wins you didn't enter are always scams. They will eventually ask you to pay 'taxes' or 'fees' to claim a non-existent prize." }]
        },
        professionals: {
            title: "Guide for Professionals",
            guides: [{ title: "Business Email Compromise (BEC)", content: "<p>This is a highly sophisticated attack targeting companies.</p><ul><li><strong>The Tactic:</strong> Scammers hack or spoof a senior executive's email (like the CEO or CFO). They then email an employee in the finance department with an urgent, confidential request to transfer a large sum of money to a new bank account for a 'secret deal' or 'urgent payment'.</li><li><strong>The Psychology:</strong> The email uses authority and urgency to pressure the employee into acting without following normal verification procedures.</li><li><strong>The Defense:</strong> ALWAYS verbally confirm any unusual or urgent payment request with the executive through a known phone number. Never rely on email alone for verification.</li></ul>" }, { title: "LinkedIn & Recruitment Scams", content: "<p>Scammers create fake profiles of recruiters from top companies to steal your data and money.</p><ul><li><strong>The Lure:</strong> They contact you with an amazing job offer that seems perfect for your skills. The salary is often much higher than average.</li><li><strong>The Catch:</strong> After a quick chat-based 'interview', they will ask you to pay for 'background checks', 'equipment', or 'training materials' before you can receive your official offer letter.</li><li><strong>The Rule:</strong> A legitimate recruiter will never ask you to pay for anything during the hiring process. Always verify the recruiter's profile and the job opening on the company's official careers page.</li></ul>" }],
            scenarios: [{ message: "You get an email from your CEO's address: 'Hi, I'm in a confidential meeting. Need you to urgently process a wire transfer of ₹5 Lakhs to our new vendor, details attached. Please do this in the next 30 minutes and don't speak to anyone about it.'", options: [{ text: "Process the payment as requested by the CEO.", correct: false }, { text: "Call the CEO on their mobile to verbally confirm the request.", correct: true }], feedback: "Correct! This is a classic BEC scam. The urgency and secrecy are designed to bypass security protocols. A quick phone call is the best defense." }, { message: "A 'recruiter' from Google on LinkedIn offers you a job. After a brief chat, she says you're a perfect fit and asks for ₹10,000 for a 'mandatory security verification check' to proceed.", options: [{ text: "Pay the fee to get the Google job.", correct: false }, { text: "Decline and report the profile. Real recruiters don't ask for money.", correct: true }], feedback: "Correct! Recruiters from major companies will never ask for payment. This is a scam to steal your money." }, { message: "You receive an email with a PDF attachment named 'Invoice_Aug2025.pdf' from a supplier you don't recognize. The email says 'Please review the attached invoice for immediate payment.'", options: [{ text: "Open the PDF to see what the invoice is for.", correct: false }, { text: "Delete the email without opening the attachment.", correct: true }], feedback: "Correct! Unsolicited attachments, especially invoices from unknown senders, often contain malware that can infect your computer and steal data." }]
        }
    };

    const toggleScreen = (show, hide) => {
        show.style.display = 'block';
        hide.style.display = 'none';
    };

    const renderHub = () => {
        const data = personaData[state.persona];
        const guidesHtml = data.guides.map(g => `
            <div class="accordion-item">
                <div class="accordion-header">
                    <span>${g.title}</span><span>+</span>
                </div>
                <div class="accordion-content">${g.content}</div>
            </div>`).join('');
        
        screens.hub.innerHTML = `
            <div class="hub-header">
                <button class="back-btn" id="back-to-selection">&larr;</button>
                <h2 class="hub-title">${data.title}</h2>
            </div>
            <div class="hub-content">
                <div class="guide-section">
                    <h3>Top Threats & How to Avoid Them</h3>${guidesHtml}
                </div>
                <div class="simulation-section">
                    <h3>Test Your Knowledge: Scenario Challenge</h3>
                    <div class="simulation-box" id="simulation-box"></div>
                </div>
            </div>`;
        
        screens.sim = screens.hub.querySelector('#simulation-box');
        toggleScreen(screens.hub, screens.selection);
        renderSimulation();
    };

    const renderSimulation = () => {
        const scenario = state.scenarios[state.index];
        if (!scenario) {
            renderResults();
            return;
        }
        
        const optionsHtml = scenario.options.map(o => `<button data-correct="${o.correct}">${o.text}</button>`).join('');
        screens.sim.innerHTML = `
            <div class="progress">Scenario ${state.index + 1} of ${state.scenarios.length}</div>
            <p class="message">${scenario.message}</p>
            <div class="options">${optionsHtml}</div>
            <p class="feedback"></p>
            <button class="next-btn" style="display:none;">Next</button>`;
    };

    const renderResults = () => {
        const analysisHtml = state.incorrect.length ? `
            <div class="results-analysis">
                <h5>Let's Review Your Mistakes:</h5>
                ${state.incorrect.map(s => {
                    const correctOption = s.options.find(o => o.correct).text;
                    return `<div class="mistake-card"><p style="font-style:italic;color:var(--gray-400);"><strong>Scenario:</strong> "${s.message}"</p><p><strong style="color:var(--neon-green);">The Safer Choice:</strong> "${correctOption}"</p><p style="margin-top:0.5rem;"><strong>Why:</strong> ${s.feedback}</p></div>`;
                }).join('')}
            </div>` : `<p style="color:var(--neon-green);margin-top:1rem;">Congratulations! You correctly identified all the threats.</p>`;
        
        screens.sim.innerHTML = `
            <div class="results">
                <h4>Challenge Complete!</h4>
                <p style="font-size:1.5rem;margin:1rem 0;">You scored ${state.score} out of ${state.scenarios.length}</p>
                ${analysisHtml}
                <button id="restart-sim" class="restart-sim-btn" style="margin-top:2rem;">Try Again</button>
            </div>`;
    };

    // Corrected Listener Setup
    document.body.addEventListener('click', e => {
        if (e.target.matches('.persona-card')) {
            state.persona = e.target.dataset.persona;
            state.scenarios = personaData[state.persona].scenarios;
            state.index = 0;
            state.score = 0;
            state.incorrect = [];
            renderHub();
        }

        if (e.target.matches('#back-to-selection')) {
            toggleScreen(screens.selection, screens.hub);
            return;
        }

        if (e.target.matches('.accordion-header')) {
            const content = e.target.nextElementSibling;
            const icon = e.target.querySelector('span:last-child');
            const isVisible = content.style.display === 'block';
            content.style.display = isVisible ? 'none' : 'block';
            icon.textContent = isVisible ? '+' : '-';
        }

        if (e.target.closest('.options button')) {
            const button = e.target.closest('.options button');
            const isCorrect = button.dataset.correct === 'true';
            const scenario = state.scenarios[state.index];
            const feedbackEl = screens.sim.querySelector('.feedback');
            
            screens.sim.querySelectorAll('.options button').forEach(btn => btn.disabled = true);
            
            feedbackEl.style.color = isCorrect ? 'var(--neon-green)' : 'var(--alert-red)';
            feedbackEl.innerText = isCorrect ? scenario.feedback : "That's not the safest choice. Here's why: " + scenario.feedback;
            
            if (isCorrect) state.score++;
            else state.incorrect.push(scenario);
            
            screens.sim.querySelector('.next-btn').style.display = 'block';
        }
        
        if (e.target.matches('.next-btn')) {
            state.index++;
            renderSimulation();
        }
        
        if (e.target.matches('#restart-sim')) {
            state.index = 0;
            state.score = 0;
            state.incorrect = [];
            renderSimulation();
        }
    });
});