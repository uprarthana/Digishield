 document.addEventListener('DOMContentLoaded', () => {
            const selectionScreen = document.getElementById('scenario-selection');
            const simulatorContainer = document.getElementById('simulator-container');
            const chatWindow = document.getElementById('chat-window');
            const choiceContainer = document.getElementById('choice-container');
            const chatHeader = document.getElementById('chat-header');
            
            let currentStep = 'start';
            let userPath = [];
            let currentScenarioData = {};

            const scenarios = {
                friend: {
                    title: "Rahul",
                    scenario: {
                        'start': { type: 'scammer', text: "Hey! It's Rahul. I'm in a bit of a jam, my wallet got stolen and I'm stuck. Can you help me out?", nextStep: 'choice1' },
                        'choice1': { type: 'choice', options: [ { text: "Oh no! Of course, how can I help?", nextStep: 'askForMoney', feedback: { type: 'bad', text: "Be careful! Scammers create a sense of urgency to make you act without thinking." }, analysis: { type: 'red-flag', text: "You accepted the situation without verifying. Scammers rely on this initial trust." } }, { text: "Rahul? This is a new number. How do I know it's you?", nextStep: 'scammerDeflects', feedback: { type: 'good', text: "Excellent! Always verify the person's identity, especially from a new number." }, analysis: { type: 'safe-move', text: "You correctly questioned the new number. This is the most important first step." } } ] },
                        'askForMoney': { type: 'scammer', text: "Thanks so much! I just need about ₹5000 to get a bus ticket home. Can you UPI it to this number quickly? I'll pay you back tomorrow.", nextStep: 'choice2' },
                        'choice2': { type: 'choice', options: [ { text: "Sending it now!", nextStep: 'fail', feedback: { type: 'bad', text: "Never send money without 100% confirmation." }, analysis: { type: 'red-flag', text: "You sent money based on an unverified, urgent request." } }, { text: "Let me call your old number to confirm it's you first.", nextStep: 'scammerExcuses', feedback: { type: 'good', text: "Perfect! Calling their known number is the best way to verify." }, analysis: { type: 'safe-move', text: "You tried to verify through a trusted channel (the old phone number)." } } ] },
                        'scammerDeflects': { type: 'scammer', text: "Yeah sorry, my phone was stolen too. This is a friend's phone. I lost all my contacts. I wouldn't ask if it wasn't a real emergency. I'm really scared.", nextStep: 'choice3' },
                        'choice3': { type: 'choice', options: [ { text: "Okay, what was the name of our college mascot?", nextStep: 'scammerFails', feedback: { type: 'good', text: "A good security question! This makes it much harder for the scammer." }, analysis: { type: 'safe-move', text: "You used a specific, personal question that a stranger couldn't easily guess." } }, { text: "Okay, I believe you. What do you need?", nextStep: 'askForMoney', feedback: { type: 'bad', text: "Even if they offer to answer a question, you should still ask one." }, analysis: { type: 'red-flag', text: "You accepted their excuse without asking a verification question." } } ] },
                        'scammerExcuses': { type: 'scammer', text: "No don't, that phone is gone. I can't pick it up. Please, the last bus is leaving in 15 minutes. I'm counting on you. I always thought I could rely on you.", nextStep: 'choice2' },
                        'scammerFails': { type: 'typing', nextStep: 'success' },
                    }
                },
                courier: {
                    title: "FedEx Security",
                    scenario: {
                        'start': { type: 'scammer', text: "Hello, I'm calling from FedEx. We have a parcel in your name addressed to Taiwan which has been seized by customs. It contains illegal items.", nextStep: 'choice1' },
                        'choice1': { type: 'choice', options: [ { text: "That's a mistake, I haven't sent anything.", nextStep: 'transferToPolice', feedback: { type: 'good', text: "A calm and clear denial is a good start." }, analysis: { type: 'safe-move', text: "You immediately denied sending the parcel, which is the correct response." } }, { text: "What illegal items? I'm scared, what should I do?", nextStep: 'transferToPolice', feedback: { type: 'bad', text: "Showing fear encourages the scammer. Stay calm." }, analysis: { type: 'red-flag', text: "You showed panic, which signals to the scammer that their tactic is working." } } ] },
                        'transferToPolice': { type: 'scammer', text: "To clear your name, I must transfer you to the Cyber Police. Please stay on the line.", nextStep: 'fakePolice' },
                        'fakePolice': { type: 'scammer', text: "This is Inspector Verma from Mumbai Cyber Crime. We've tracked this parcel to you. To avoid immediate 'digital arrest', you must cooperate fully. Do not disconnect this call.", nextStep: 'choice2' },
                        'choice2': { type: 'choice', options: [ { text: "I understand, I will cooperate.", nextStep: 'demandMoney', feedback: { type: 'bad', text: "Never agree to cooperate with 'police' on an unverified phone call. It's a trap." }, analysis: { type: 'red-flag', text: "You agreed to cooperate with the fake police, falling deeper into their trap." } }, { text: "I will visit my local police station to discuss this.", nextStep: 'scammerThreatens', feedback: { type: 'good', text: "Excellent! Involving real-world authorities is the scammer's worst nightmare." }, analysis: { type: 'safe-move', text: "You correctly proposed involving your local, real-life police station." } } ] },
                        'demandMoney': { type: 'scammer', text: "Good. To verify your accounts are not involved in money laundering, you must transfer ₹50,000 to a verification account. It will be refunded in 30 minutes.", nextStep: 'fail' },
                        'scammerThreatens': { type: 'scammer', text: "You cannot disconnect! This is a national security matter! A team is on its way to your house right now!", nextStep: 'success' },
                    }
                },
                electricity: {
                    title: "BSES Power",
                    scenario: {
                        'start': { type: 'scammer', text: "Dear Customer, your electricity bill for last month is unpaid. Your power will be disconnected tonight at 9:30 PM. Please call our officer Mr. Sharma on 98XXXXXX immediately to resolve.", nextStep: 'choice1' },
                        'choice1': { type: 'choice', options: [ { text: "Call the number in the SMS.", nextStep: 'scammerAsksApp', feedback: { type: 'bad', text: "Calling the number in the SMS connects you directly to the scammer." }, analysis: { type: 'red-flag', text: "You trusted the contact information in an unsolicited, threatening message." } }, { text: "Ignore the SMS and check my bill on the official app.", nextStep: 'success', feedback: { type: 'good', text: "Perfect! Always use official channels to verify such claims." }, analysis: { type: 'safe-move', text: "You wisely chose to verify the claim using a trusted, official application." } } ] },
                        'scammerAsksApp': { type: 'scammer', text: "Yes, sir, there is an issue with your account. To fix it, I need you to install a quick support app so I can guide you through the payment.", nextStep: 'choice2' },
                        'choice2': { type: 'choice', options: [ { text: "Okay, which app should I install?", nextStep: 'fail', feedback: { type: 'bad', text: "Never install an app at the direction of a stranger on the phone." }, analysis: { type: 'red-flag', text: "You agreed to install an unknown app, which could give the scammer full control of your phone." } }, { text: "I will not install any app. I will pay on the official website.", nextStep: 'scammerHangsUp', feedback: { type: 'good', text: "Excellent choice. Refusing to install software is a critical security step." }, analysis: { type: 'safe-move', text: "You refused to install suspicious software and insisted on using official channels." } } ] },
                        'scammerHangsUp': { type: 'typing', nextStep: 'success' },
                    }
                },
                 job: {
                    title: "DigiGrowth Marketing",
                    scenario: {
                        'start': { type: 'scammer', text: "Hi, I'm from DigiGrowth Marketing. We have a part-time job. Earn ₹3000 daily by liking 20 YouTube videos. Are you interested?", nextStep: 'choice1' },
                        'choice1': { type: 'choice', options: [ { text: "Yes, sounds easy! How do I start?", nextStep: 'askForFee', feedback: { type: 'bad', text: "Be cautious of jobs that sound too good to be true." }, analysis: { type: 'red-flag', text: "You immediately trusted an unsolicited job offer without any verification." } }, { text: "What is the company's official website?", nextStep: 'scammerAvoids', feedback: { type: 'good', text: "Good move. Always ask for verifiable company details." }, analysis: { type: 'safe-move', text: "You correctly asked for verification, a key step in identifying scams." } } ] },
                        'askForFee': { type: 'scammer', text: "Great! To start, please pay a one-time registration fee of ₹999. This is 100% refundable after you complete your first 5 tasks.", nextStep: 'choice2' },
                        'choice2': { type: 'choice', options: [ { text: "Pay the fee to start earning.", nextStep: 'fail', feedback: { type: 'bad', text: "A real job will never ask you to pay them." }, analysis: { type: 'red-flag', text: "You paid a fee, which is the number one sign of a job scam." } }, { text: "I will not pay any fees for a job.", nextStep: 'scammerPressures', feedback: { type: 'good', text: "Correct! Legitimate employers do not charge fees." }, analysis: { type: 'safe-move', text: "You identified that legitimate jobs do not require payment from the employee." } } ] },
                        'scammerAvoids': { type: 'scammer', text: "All our work is on Telegram for now. We are a new startup. The registration fee is just to ensure we only get serious candidates. We have hundreds of people joining daily.", nextStep: 'choice2' },
                        'scammerPressures': { type: 'scammer', text: "Sir, this is a limited-time opportunity. Many people are waiting. The ₹999 is just a formality. You will earn it back in a few hours.", nextStep: 'finalChoice' },
                        'finalChoice': { type: 'choice', options: [ { text: "Okay, fine, I'll pay.", nextStep: 'fail', feedback: { type: 'bad', text: "They used social pressure and urgency to make you reconsider." }, analysis: { type: 'red-flag', text: "You gave in to high-pressure sales tactics." } }, { text: "No, thank you.", nextStep: 'success', feedback: { type: 'good', text: "You stood your ground and avoided the scam." }, analysis: { type: 'safe-move', text: "You correctly identified and resisted the high-pressure tactics." } } ] }
                    }
                }
            };
            
            document.querySelectorAll('.scenario-btn').forEach(button => {
                button.addEventListener('click', () => {
                    const scenarioKey = button.dataset.scenario;
                    currentScenarioData = scenarios[scenarioKey];
                    selectionScreen.style.display = 'none';
                    simulatorContainer.style.display = 'flex';
                    startNewSimulation();
                });
            });

            function addMessage(type, text, className) {
                const messageDiv = document.createElement('div');
                messageDiv.classList.add('chat-message', type);
                if (className) messageDiv.classList.add(className);
                messageDiv.innerText = text;
                chatWindow.appendChild(messageDiv);
                chatWindow.scrollTop = chatWindow.scrollHeight;
            }

            function showChoices(options) {
                choiceContainer.innerHTML = '';
                options.forEach(option => {
                    const button = document.createElement('button');
                    button.classList.add('choice-btn');
                    button.innerText = option.text;
                    button.onclick = () => {
                        userPath.push({ choice: option.text, analysis: option.analysis });
                        addMessage('user', option.text);
                        addMessage('feedback', option.feedback.text, option.feedback.type);
                        currentStep = option.nextStep;
                        setTimeout(runScenario, 1500);
                    };
                    choiceContainer.appendChild(button);
                });
            }
            
            function showFinalResult(result) {
                chatHeader.innerText = "Simulation Over";
                let analysisHtml = '';
                if (userPath.length > 0) {
                    analysisHtml = `<div class="analysis-section">
                        <h3>Let's Review the Conversation:</h3>
                        ${userPath.map(path => {
                            if (path.analysis.type === 'red-flag') {
                                return `<div class="analysis-point red-flag"><strong>🚩 Red Flag:</strong> ${path.analysis.text}</div>`;
                            } else {
                                return `<div class="analysis-point safe-move"><strong>✅ Safe Move:</strong> ${path.analysis.text}</div>`;
                            }
                        }).join('')}
                    </div>`;
                }

                choiceContainer.innerHTML = '';
                const resultDiv = document.createElement('div');
                resultDiv.classList.add('final-result');
                if (result === 'success') {
                    resultDiv.innerHTML = `
                        <h2 style="color: var(--neon-green);">Scam Avoided!</h2>
                        <p>Great job! You recognized the red flags and protected yourself.</p>
                        ${analysisHtml}
                        <div class="key-takeaway"><strong>Key Takeaway:</strong> Always verify urgent requests through a separate, trusted communication channel.</div>
                    `;
                } else {
                     resultDiv.innerHTML = `
                        <h2 style="color: var(--alert-red);">Scammed!</h2>
                        <p>This was a scam attempt. Let's see what happened.</p>
                        ${analysisHtml}
                        <div class="key-takeaway"><strong>Key Takeaway:</strong> Scammers rely on creating panic and urgency. Always stop and verify before sending money or personal information.</div>
                    `;
                }
                resultDiv.innerHTML += `
                    <button class="btn restart-btn">Try Again</button>
                    <a href="#" id="back-to-selection" class="btn back-link">Choose Scenario</a>
                `;
                resultDiv.querySelector('.restart-btn').onclick = startNewSimulation;
                resultDiv.querySelector('#back-to-selection').onclick = (e) => {
                    e.preventDefault();
                    simulatorContainer.style.display = 'none';
                    selectionScreen.style.display = 'block';
                };
                choiceContainer.appendChild(resultDiv);
                choiceContainer.scrollTop = 0;
            }

            function runScenario() {
                const scenarioSteps = currentScenarioData.scenario;
                const step = scenarioSteps[currentStep];

                if (currentStep === 'fail' || currentStep === 'success') {
                    showFinalResult(currentStep);
                    return;
                }

                if (!step) {
                    addMessage('feedback', "By refusing to engage further, you've avoided the scam!", 'good');
                    setTimeout(() => showFinalResult('success'), 1500);
                    return;
                }

                if (step.type === 'scammer' || step.type === 'feedback') {
                    addMessage(step.type, step.text);
                    currentStep = step.nextStep;
                    setTimeout(runScenario, 1500);
                } else if (step.type === 'typing') {
                     addMessage('scammer', '... (typing)', 'typing-indicator');
                     currentStep = step.nextStep;
                     setTimeout(() => {
                        runScenario();
                     }, 2500);
                } else if (step.type === 'choice') {
                    showChoices(step.options);
                }
            }

            function startNewSimulation() {
                currentStep = 'start';
                userPath = [];
                chatWindow.innerHTML = '';
                chatHeader.innerText = currentScenarioData.title;
                runScenario();
            }
        });