 <!-- INTERACTIVE SCRIPT SYSTEM -->
    
        // INIT LUCIDE ICONS INSTANTLY
        lucide.createIcons();

        // 1. LOADING SCREEN HANDLER
        window.addEventListener('load', () => {
            const preloader = document.getElementById('preloader');
            const loaderBar = document.getElementById('loader-bar');
            const loaderStatus = document.getElementById('loader-status');
            
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.floor(Math.random() * 25) + 15;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    loaderStatus.textContent = "Systems Ready.";
                    setTimeout(() => {
                        preloader.style.opacity = '0';
                        preloader.style.transform = 'scale(1.05)';
                        setTimeout(() => {
                            preloader.style.display = 'none';
                            // Activate skills animation immediately if visible
                            triggerSkillBars();
                        }, 800);
                    }, 400);
                }
                loaderBar.style.width = `${progress}%`;
                if(progress < 50) loaderStatus.textContent = "Booting Visual Frameworks...";
                else if(progress < 85) loaderStatus.textContent = "Assembling Graphic Accelerators...";
            }, 120);
        });

        // 2. DYNAMIC CURSOR
        const cursor = document.getElementById('custom-cursor');
        const cursorBlur = document.getElementById('custom-cursor-blur');

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            
            // Soft inertia follow-up for the glowing ring
            cursorBlur.animate({
                left: `${e.clientX}px`,
                top: `${e.clientY}px`
            }, { duration: 300, fill: "forwards" });
        });

        // 3. MOUSE-REACTIVE GLOW FX
        const ambientGlow = document.getElementById('mouse-glow-aura');
        document.addEventListener('mousemove', (e) => {
            ambientGlow.style.left = `${e.clientX}px`;
            ambientGlow.style.top = `${e.clientY}px`;
        });

        // 4. SCROLL PROGRESS BAR & NAVBAR SHADOWS
        const scrollBar = document.getElementById('scroll-progress');
        const navbar = document.getElementById('navbar');
        const btt = document.getElementById('back-to-top');

        window.addEventListener('scroll', () => {
            const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            scrollBar.style.width = `${scrolled}%`;

            if(window.scrollY > 50) {
                navbar.classList.add('scrolled');
                btt.classList.add('visible');
            } else {
                navbar.classList.remove('scrolled');
                btt.classList.remove('visible');
            }
            
            triggerReveal();
        });

        // 5. INTERSECTION OBSERVER FOR REVEAL ANIMATIONS
        const revealElements = document.querySelectorAll('.reveal');
        
        function triggerReveal() {
            const triggerBottom = window.innerHeight * 0.85;
            revealElements.forEach(el => {
                const elTop = el.getBoundingClientRect().top;
                if(elTop < triggerBottom) {
                    el.classList.add('active');
                    if(el.id === 'skills') {
                        triggerSkillBars();
                    }
                    if(el.id === 'about') {
                        triggerCountUp();
                    }
                }
            });
        }
        // Run once on load
        triggerReveal();

        // 6. TRIGGER SKILLS GRAPHING ANIMATION
        function triggerSkillBars() {
            const skillBars = document.querySelectorAll('.skill-bar');
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            });
        }

        // 7. COUNTER INCREMENT TRIGGER
        let countUpTriggered = false;
        function triggerCountUp() {
            if(countUpTriggered) return;
            countUpTriggered = true;
            const stats = document.querySelectorAll('.stat-num[data-val]');
            stats.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-val'));
                let current = 0;
                const speed = 1500 / target;
                const counter = setInterval(() => {
                    current++;
                    stat.textContent = current;
                    if(current === target) clearInterval(counter);
                }, speed);
            });
        }

        // 8. TYPEWRITER MECHANIC
        const words = ["Web Developer.", "Frontend Specialist.", "AI-Powered Engineer.", "AI Tools Architect.", "Problem Solver."];
        let wordIdx = 0;
        let charIdx = 0;
        let isDeleting = false;
        const typewriterEl = document.getElementById('typewriter');

        function playTypewriter() {
            const currentWord = words[wordIdx];
            if (isDeleting) {
                typewriterEl.textContent = currentWord.substring(0, charIdx - 1);
                charIdx--;
            } else {
                typewriterEl.textContent = currentWord.substring(0, charIdx + 1);
                charIdx++;
            }

            let typeSpeed = isDeleting ? 40 : 100;

            if (!isDeleting && charIdx === currentWord.length) {
                typeSpeed = 1500; // Pause at completion
                isDeleting = true;
            } else if (isDeleting && charIdx === 0) {
                isDeleting = false;
                wordIdx = (wordIdx + 1) % words.length;
                typeSpeed = 400; // Pause before writing next
            }

            setTimeout(playTypewriter, typeSpeed);
        }
        // Run Typewriter
        playTypewriter();

        // 9. ADVANCED 3D TILT EFFECT FOR CARDS
        document.querySelectorAll('.tilt-card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                // Rotation angles restricted safely for cinematic premium effect
                const angleX = -y / 12;
                const angleY = x / 12;
                
                card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-5px)`;
                
                // Dynamic border ambient color tracking
                card.style.borderColor = `rgba(123, 97, 255, ${0.1 + (Math.abs(x)/rect.width)})`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
                card.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            });
        });

        // 10. PREMIUM FORM PROCESSOR (Generates direct formatted mailto link)
        document.getElementById('contactForm').addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const subject = document.getElementById('form-subject').value;
            const message = document.getElementById('form-message').value;
            
            const emailDestination = "kartiksaxena748@gmail.com";
            const formattedBody = `Sender Name: ${name}%0D%0ASender Mail: ${email}%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(message)}`;
            
            const mailtoUri = `mailto:${emailDestination}?subject=${encodeURIComponent(subject)}&body=${formattedBody}`;
            
            // Open user's client automatically
            window.location.href = mailtoUri;
        });

        // Set current year inside footer
        document.getElementById('current-year').textContent = new Date().getFullYear();
