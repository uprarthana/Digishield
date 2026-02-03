 document.addEventListener('DOMContentLoaded', () => {
            
            // --- Canvas Particles & Shield Animation ---
            try {
                const canvas = document.getElementById('hero-canvas');
                if (canvas) {
                    const ctx = canvas.getContext('2d');
                    let width, height, particles = [];
                    const particleCount = 500;
                    
                    const resize = () => {
                        width = window.innerWidth;
                        height = window.innerHeight;
                        canvas.width = width;
                        canvas.height = height;
                    };

                    const drawParticles = () => {
                        ctx.fillStyle = 'rgba(0, 123, 255, 0.8)';
                        for(let p of particles) {
                            p.z -= 0.5;
                            if (p.z <= 0) {
                                p.z = width;
                            }
                            const scale = width / (width + p.z);
                            const px = (p.x - width / 2) * scale + width / 2;
                            const py = (p.y - height / 2) * scale + height / 2;
                            const pr = p.radius * scale;

                            ctx.beginPath();
                            ctx.arc(px, py, pr, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    };
                    
                    const drawShield = () => {
                        ctx.beginPath();
                        for(let i = 0; i < segments; i++) {
                            
                            if(i === 0) {
                                ctx.moveTo(x, y);
                            } else {
                                ctx.lineTo(x, y);
                            }
                        }
                        ctx.closePath();
                        ctx.strokeStyle = 'rgba(0, 123, 255, 0.5)';
                        ctx.lineWidth = 5;
                        ctx.stroke();
                    };

                    const animate = () => {
                        ctx.clearRect(0, 0, width, height);
                        drawParticles();
                    };

                    const init = () => {
                        resize();
                        for (let i = 0; i < particleCount; i++) {
                            particles.push({
                                x: Math.random() * width,
                                y: Math.random() * height,
                                z: Math.random() * width,
                                radius: Math.random() * 1.5 + 0.5
                            });
                        }
                        window.addEventListener('resize', resize);
                        animate();
                    };
                    
                    init();
                }
            } catch (error) { console.error("Error initializing canvas animation:", error); }

            // --- Scroll Reveal Animation ---
            try {
                const revealElements = document.querySelectorAll('.reveal');
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                        }
                    });
                }, { threshold: 0.1 });
                revealElements.forEach(el => observer.observe(el));
            } catch (error) { console.error("Error initializing scroll animations:", error); }    

            try {
                const revealElements = document.querySelectorAll('.reveal');
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                        }
                    });
                }, { threshold: 0.1 });
                revealElements.forEach(el => observer.observe(el));
            } catch (error) { console.error("Error initializing scroll animations:", error); }
            
            try {
                // --- Modals and Static Content ---
                const modal = document.getElementById('ai-modal');
                const modalTitle = document.getElementById('modal-title');
                const modalBody = document.getElementById('modal-body');
                const modalCloseBtn = document.getElementById('modal-close');
                const explainButtons = document.querySelectorAll('.ai-button');
                const bestPracticesBtn = document.getElementById('best-practices-btn');
                
                function openModal(title, content) {
                    modalTitle.innerHTML = title;
                    modalBody.innerHTML = content;
                    modal.classList.add('visible');
                }
                function closeModal() { modal.classList.remove('visible'); }
                modalCloseBtn.addEventListener('click', closeModal);
                modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

                explainButtons.forEach(button => {
                    button.addEventListener('click', () => {
                        const scamType = button.dataset.scam;
                        const explanation = button.dataset.explanation;
                        if (scamType && explanation) {
                            openModal(`Explaining ${scamType}`, `<p>${explanation}</p>`);
                        }
                    });
                });

                bestPracticesBtn.addEventListener('click', () => {
                    const title = "Cyber Safety Best Practices";
                    const content = `
                        <ul>
                            <li><strong>Use Strong, Unique Passwords:</strong> Combine letters, numbers, and symbols. Use a different password for every account.</li>
                            <li><strong>Enable Two-Factor Authentication (2FA):</strong> Add an extra layer of security to your accounts whenever possible.</li>
                            <li><strong>Think Before You Click:</strong> Be suspicious of unsolicited emails, messages, or links, especially if they create a sense of urgency.</li>
                            <li><strong>Never Share Your OTP:</strong> Your One-Time Password is for your eyes only. No legitimate company will ever ask for it.</li>
                            <li><strong>Keep Software Updated:</strong> Regularly update your phone, computer, and apps to protect against the latest threats.</li>
                        </ul>
                    `;
                    openModal(title, content);
                });
                
            } catch (error) { console.error("Error initializing interactive features:", error); }

            try {
                // --- AI TOOLS (GEMINI API INTEGRATION) ---
                const passwordBtn = document.getElementById('password-btn');
                const passwordInput = document.getElementById('password-input');
                const passwordResult = document.getElementById('password-result');

                const analyzeBtn = document.getElementById('analyze-btn');
                const messageInput = document.getElementById('message-input');
                const analyzerResult = document.getElementById('analyzer-result');

                const apiKey = "AIzaSyA49I5VcPRnXfpsyLE5ZdeZ6yjkLV2LZcM"; // API key is handled by the environment
                const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

                async function callGenerativeAI(prompt, resultElement) {
                    if (!prompt.trim()) {
                        resultElement.textContent = 'Please enter some text to analyze.';
                        return;
                    }
                    
                    resultElement.innerHTML = '<div class="loader"></div>';

                    const payload = { contents: [{ parts: [{ text: prompt }] }] };

                    try {
                        const response = await fetch(apiUrl, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload)
                        });

                        if (!response.ok) throw new Error(`API Error: ${response.statusText}`);

                        const data = await response.json();
                        
                        if (data.candidates && data.candidates.length > 0) {
                            const text = data.candidates[0].content.parts[0].text;
                            resultElement.textContent = text;
                        } else {
                           resultElement.textContent = 'Sorry, the AI could not provide a response.';
                           console.error("API Response Error:", data);
                        }

                    } catch (error) {
                        console.error('Error calling Generative AI:', error);
                        resultElement.textContent = 'An error occurred. Please try again later.';
                    }
                }

                passwordBtn.addEventListener('click', () => {
                    const userPassword = passwordInput.value;
                    const prompt = `Analyze the strength of this password: "${userPassword}". Do not repeat the password in your response. Provide a one-word strength rating (Weak, Moderate, Strong, or Very Strong). Then, provide a few simple, numbered tips to make it better. Use plain text and do not use any markdown formatting.`;
                    callGenerativeAI(prompt, passwordResult);
                });

                analyzeBtn.addEventListener('click', () => {
                    const userMessage = messageInput.value;
                    const prompt = `Analyze this message for scam signs: "${userMessage}". Provide a simple, one-sentence verdict (e.g., "This looks like a scam."). Then, list the specific reasons in a clear, numbered list. Use plain text and do not use any markdown formatting.`;
                    callGenerativeAI(prompt, analyzerResult);
                });

            } catch (e) { console.error("Error setting up AI tools:", e) }

            try {
                // --- QUIZ LOGIC ---
                const quizOverlay = document.getElementById('quiz-overlay');
                const startQuizBtn = document.getElementById('start-quiz-btn');
                const closeQuizBtn = document.getElementById('close-quiz-btn');
                const quizData = [
                    { question: "You receive an SMS: 'Dear customer, your bank account will be blocked. Please update your PAN card details by clicking here: http://bit.ly/kyc-update-sbi'. What should you do?", options: ["Click the link immediately to prevent your account from being blocked.", "Delete the SMS and ignore it, as banks never send links like this.", "Reply to the SMS with your PAN card number for verification.", "Call the phone number the SMS came from to check if it's real."], correctAnswer: "Delete the SMS and ignore it, as banks never send links like this.", feedback: "Correct! Banks never ask for sensitive information via SMS links. This is a classic phishing attempt to steal your data." },
                    { question: "You are selling an old phone online. A buyer agrees to pay ₹10,000 via UPI and sends you a 'Collect Request' for that amount. What happens if you enter your UPI PIN?", options: ["You will receive ₹10,000 from the buyer.", "You will send ₹10,000 to the buyer.", "The transaction will be verified, and then you'll receive the money.", "Your UPI app will ask for the buyer's details for confirmation."], correctAnswer: "You will send ₹10,000 to the buyer.", feedback: "Exactly! You only need to enter your PIN to *send* money, never to *receive* it. This is a common UPI scam." },
                    { question: "A job ad on social media offers a simple data entry job with a salary of ₹50,000 per month. To apply, you must first pay a 'registration fee' of ₹1,500. Is this likely a real job offer?", options: ["Yes, registration fees are standard for high-paying remote jobs.", "Maybe, I should pay the fee to see if the job is real.", "No, legitimate employers never ask for money to apply for a job.", "Yes, but I should ask for a discount on the fee."], correctAnswer: "No, legitimate employers never ask for money to apply for a job.", feedback: "Correct! Any job offer that asks you to pay a fee upfront is almost certainly a scam." },
                    { question: "Which of these passwords is the strongest?", options: ["P@ssword123", "R@hul1995", "12345678", "Correct!Horse2Battery-Staple"], correctAnswer: "Correct!Horse2Battery-Staple", feedback: "Great choice! Long, unpredictable passphrases combining multiple words, numbers, and symbols are much stronger and harder to crack than simple substitutions." },
                    { question: "You get a call from someone claiming to be from a major online shopping site. They say you've won a new car, but to claim it, you need to pay a 1% 'GST tax' via a link they send. What is this?", options: ["A standard procedure for claiming large prizes.", "A legitimate tax requirement by the government.", "A processing fee that I will get back later.", "A scam to steal my money and personal details."], correctAnswer: "A scam to steal my money and personal details.", feedback: "Correct! Unexpected prize notifications that require you to pay a fee or tax are always scams. They create a sense of urgency to trick you into paying." }
                ];
                const quizContent = document.getElementById('quiz-content');
                const resultsContainer = document.getElementById('results-container');
                const questionText = document.getElementById('question-text');
                const optionsGrid = document.getElementById('options-grid');
                const feedbackText = document.getElementById('feedback-text');
                const progressText = document.getElementById('progress-text');
                const nextBtn = document.getElementById('next-btn');
                const restartBtn = document.getElementById('restart-btn');
                const scoreText = document.getElementById('score-text');
                const resultMessage = document.getElementById('result-message');
                let currentQuestionIndex = 0;
                let score = 0;

                function startQuiz() {
                    currentQuestionIndex = 0; score = 0;
                    quizContent.style.display = 'block';
                    resultsContainer.style.display = 'none';
                    nextBtn.style.display = 'none';
                    showQuestion();
                }
                function showQuestion() {
                    resetState();
                    const currentQuestion = quizData[currentQuestionIndex];
                    questionText.innerText = currentQuestion.question;
                    progressText.innerText = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
                    currentQuestion.options.forEach(option => {
                        const button = document.createElement('button');
                        button.innerText = option;
                        button.classList.add('option-btn');
                        button.addEventListener('click', selectAnswer);
                        optionsGrid.appendChild(button);
                    });
                }
                function resetState() {
                    nextBtn.style.display = 'none';
                    feedbackText.innerText = '';
                    while (optionsGrid.firstChild) { optionsGrid.removeChild(optionsGrid.firstChild); }
                }
                function selectAnswer(e) {
                    const selectedBtn = e.target;
                    const correct = selectedBtn.innerText === quizData[currentQuestionIndex].correctAnswer;
                    if (correct) { score++; selectedBtn.classList.add('correct'); } else { selectedBtn.classList.add('incorrect'); }
                    feedbackText.innerText = quizData[currentQuestionIndex].feedback;
                    Array.from(optionsGrid.children).forEach(button => {
                        if (button.innerText === quizData[currentQuestionIndex].correctAnswer) { button.classList.add('correct'); }
                        button.disabled = true;
                    });
                    nextBtn.style.display = 'block';
                }
                function showResults() {
                    quizContent.style.display = 'none';
                    resultsContainer.style.display = 'block';
                    restartBtn.style.display = 'inline-block';
                    closeQuizBtn.style.display = 'inline-block';
                    scoreText.innerText = `Your final score: ${score} out of ${quizData.length}`;
                    if (score === quizData.length) { resultMessage.innerText = "Excellent! You're a cyber safety expert!"; }
                    else if (score >= quizData.length / 2) { resultMessage.innerText = "Good job! You have a solid understanding of online safety."; }
                    else { resultMessage.innerText = "There's more to learn. Keep exploring DigiShield to improve your skills!"; }
                }
                startQuizBtn.addEventListener('click', () => { quizOverlay.style.display = 'flex'; startQuiz(); });
                closeQuizBtn.addEventListener('click', () => { quizOverlay.style.display = 'none'; });
                nextBtn.addEventListener('click', () => {
                    currentQuestionIndex++;
                    if (currentQuestionIndex < quizData.length) { showQuestion(); } else { showResults(); }
                });
                restartBtn.addEventListener('click', startQuiz);
            } catch(e) { console.error("Error initializing quiz:", e); }
        });