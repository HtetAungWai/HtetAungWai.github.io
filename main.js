/* ==========================================================================
   Htet Aung Wai - Cybersecurity Portfolio Engine
   Interactive CLI, Matrix Rain, Modal Manager, Filter Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // 01. Typewriter Animation Engine
  // --------------------------------------------------------------------------
  const typewriterElement = document.getElementById('typewriter-text');
  const roles = [
    "Security Analyst (SOC, Splunk)",
    "AI Automation Builder",
    "Final-year IT Student @ Stamford",
    "Future AI Security Engineer"
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500;
    }

    setTimeout(typeEffect, typingSpeed);
  }

  if (typewriterElement) {
    typeEffect();
  }

  // --------------------------------------------------------------------------
  // 02. Matrix Digital Rain Canvas Animation
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('matrix-canvas');
  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let isMatrixRunning = true;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const matrixChars = '0123456789ABCDEFHKLMNOPQRSTUVXYZ@#$%&*<>[]{}//\\';
  const fontSize = 14;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = [];

  function initDrops() {
    columns = Math.floor(canvas.width / fontSize);
    drops = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.floor(Math.random() * -100);
    }
  }
  initDrops();

  function drawMatrix() {
    ctx.fillStyle = 'rgba(10, 15, 29, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00f3ff';
    ctx.font = `${fontSize}px 'Fira Code', monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      // Color variation for first character glow
      if (Math.random() > 0.9) {
        ctx.fillStyle = '#00ff66';
      } else {
        ctx.fillStyle = '#00f3ff';
      }

      ctx.fillText(char, x, y);

      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }

    if (isMatrixRunning) {
      animationFrameId = requestAnimationFrame(drawMatrix);
    }
  }

  drawMatrix();

  // Matrix Toggle Button
  const matrixToggleBtn = document.getElementById('matrix-toggle-btn');
  if (matrixToggleBtn) {
    matrixToggleBtn.addEventListener('click', () => {
      isMatrixRunning = !isMatrixRunning;
      if (isMatrixRunning) {
        drawMatrix();
        showToast('Matrix Rain: ENABLED');
        matrixToggleBtn.classList.add('accent');
      } else {
        cancelAnimationFrame(animationFrameId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        showToast('Matrix Rain: PAUSED');
        matrixToggleBtn.classList.remove('accent');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 03. Mobile Navigation & Scroll Spy
  // --------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
      }
    });
  });

  // Active Link on Scroll
  window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // --------------------------------------------------------------------------
  // 04. Projects Category Filter Engine
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'slideIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 05. Project Technical Details Modal Data & Handlers
  // --------------------------------------------------------------------------
  const projectDetails = {
    'rag': {
      title: 'AI Study Assistant (RAG)',
      category: 'AI Capstone / Python',
      tech: ['Python', 'RAG', 'LLM'],
      summary: 'A study tool built on retrieval-augmented generation: it answers from the student\'s own course material instead of general knowledge.',
      features: [
        'Upload course files and notes as the knowledge base.',
        'Ask questions, take quizzes and practise flashcards.',
        'Every answer is grounded in the uploaded material, with sources shown.'
      ],
      link: 'https://github.com/HtetAungWai/StudyAssitant_RAG',
      linkLabel: 'Visit GitHub Repo'
    },
    'font-detector': {
      title: 'Burmese Font Detector',
      category: 'NLP Tool / Python',
      tech: ['Python', 'Jupyter', 'Excel'],
      summary: 'Burmese text is written in two incompatible encodings, Zawgyi and Unicode. This tool tells them apart.',
      features: [
        'Checks a single string of Burmese text.',
        'Checks a whole Excel column at once.'
      ],
      link: 'https://github.com/HtetAungWai/Burmese_Font_Detector',
      linkLabel: 'Visit GitHub Repo'
    },
    'tutorlearn': {
      title: 'tutorlearnmm.com',
      category: 'Client Project / Project Management',
      tech: ['PHP Laravel', 'JavaScript', 'Project Management', 'QA Testing'],
      summary: 'A live online tutoring LMS, similar to Preply, built for a client by a 4-person team that I led (Jan – Nov 2026).',
      features: [
        'Turned client requirements into tasks and assigned the work.',
        'Tested the full set of LMS functions: user sign-in, lesson booking, attendance tracking and payments.',
        'Delivered and launched the live platform.'
      ],
      link: 'https://tutorlearnmm.com',
      linkLabel: 'Visit Live Site'
    },
    'ctf-workshop': {
      title: 'Cybersecurity Awareness Workshop & CTF',
      category: 'TechBridge Club / Teaching',
      tech: ['CTF', 'Security Awareness', 'Teaching'],
      summary: 'One of 6 TechBridge Club workshops I led in 8 months, which together reached 120+ participants.',
      features: [
        'Taught students how to recognise and avoid common security threats.',
        'Finished with a hands-on Capture the Flag (CTF) challenge.'
      ]
    },
    'paper': {
      title: 'Potential Solutions for Job Displacement by Artificial Intelligence',
      category: 'Publication / First Author',
      tech: ['AI & Society', 'Research'],
      summary: 'Wai, H. A., Wiley, R., & Tantong, K. (2025). Phetchabun Rajabhat Journal, 27(2), 1–16. TCI Tier 2.',
      features: [
        'Peer-reviewed journal article, written as first author.'
      ],
      link: 'https://so05.tci-thaijo.org/index.php/jpcru/article/view/280488/188749',
      linkLabel: 'Read the Paper'
    }
  };

  const projectModal = document.getElementById('project-modal');
  const projectModalBody = document.getElementById('project-modal-body');
  const closeProjectModalBtn = document.getElementById('close-project-modal-btn');

  document.querySelectorAll('.view-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const projKey = btn.getAttribute('data-project');
      const data = projectDetails[projKey];
      if (data) {
        projectModalBody.innerHTML = `
          <h2 style="font-family:var(--font-code); color:var(--color-cyan); margin-bottom:0.4rem;">${data.title}</h2>
          <div style="font-family:var(--font-code); font-size:0.85rem; color:var(--color-green); margin-bottom:1rem;">[ ${data.category} ]</div>
          <p style="color:var(--text-muted); margin-bottom:1.25rem;">${data.summary}</p>
          
          <h4 style="font-family:var(--font-code); color:var(--text-main); margin-bottom:0.5rem;">Highlights:</h4>
          <ul style="margin-left:1.25rem; color:var(--text-muted); font-size:0.9rem; margin-bottom:1.5rem;">
            ${data.features.map(f => `<li style="margin-bottom:0.4rem;">${f}</li>`).join('')}
          </ul>
          
          ${data.code ? `
            <h4 style="font-family:var(--font-code); color:var(--text-main); margin-bottom:0.5rem;">Snippet Showcase:</h4>
            <pre style="background:rgba(0,0,0,0.6); padding:1rem; border-radius:6px; border:1px solid var(--border-glass); font-family:var(--font-code); font-size:0.8rem; color:var(--color-cyan); overflow-x:auto; margin-bottom:1.5rem;"><code>${data.code}</code></pre>
          ` : ''}
          
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:1.5rem;">
            ${data.tech.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>
          
          ${data.link ? `<a href="${data.link}" target="_blank" class="cyber-btn sm primary"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${data.linkLabel}</a>` : ''}
        `;
        projectModal.classList.add('active');
      }
    });
  });

  if (closeProjectModalBtn) {
    closeProjectModalBtn.addEventListener('click', () => {
      projectModal.classList.remove('active');
    });
  }

  // --------------------------------------------------------------------------
  // 06. Interactive CLI Terminal Modal Parser
  // --------------------------------------------------------------------------
  const terminalModal = document.getElementById('terminal-modal');
  const openTerminalBtns = [
    document.getElementById('open-terminal-btn'),
    document.getElementById('hero-cli-trigger')
  ];
  const closeTerminalBtn = document.getElementById('close-terminal-btn');
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');

  openTerminalBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        terminalModal.classList.add('active');
        setTimeout(() => terminalInput.focus(), 100);
      });
    }
  });

  if (closeTerminalBtn) {
    closeTerminalBtn.addEventListener('click', () => {
      terminalModal.classList.remove('active');
    });
  }

  // Toggle terminal via tilde ~ key
  document.addEventListener('keydown', (e) => {
    if (e.key === '`' || e.key === '~') {
      e.preventDefault();
      terminalModal.classList.toggle('active');
      if (terminalModal.classList.contains('active')) {
        setTimeout(() => terminalInput.focus(), 100);
      }
    }
  });

  const cliCommands = {
    'help': `Available System Commands:
  <span class="highlight-cyan">whoami</span>      - Display profile summary
  <span class="highlight-cyan">education</span>   - View degrees & certifications
  <span class="highlight-cyan">experience</span>  - Display work & leadership history
  <span class="highlight-cyan">projects</span>    - List projects & research
  <span class="highlight-cyan">skills</span>      - Output technical skills
  <span class="highlight-cyan">contact</span>     - View contact channels & social links
  <span class="highlight-cyan">matrix</span>      - Toggle background matrix rain
  <span class="highlight-cyan">date</span>        - Output current system time
  <span class="highlight-cyan">clear</span>       - Clear console log
  <span class="highlight-cyan">sudo</span>        - Security administrative check`,

    'whoami': `<span class="highlight-green">Htet Aung Wai</span> - Former Level 2 Security Analyst, final-year IT student.
Focus: SOC operations, Splunk, AI automation. Goal: AI Security Engineer.
Location: Bangkok, Thailand. Seeking a Security Analyst internship from Feb 2027.`,

    'education': `1. B.Sc. Information Technology - Stamford International University (2024 - Dec 2027 expected), GPA 4.00
2. B.S. Computer Science - University of the People (2023 - 2026), GPA 3.86
3. Certs: Google Cybersecurity, TryHackMe SOC Level 1 & Security Engineer, ISO/IEC 27001 Associate, LFS101 Linux, Claude Code in Action`,

    'experience': `1. Level 2 Security Analyst - Kernellix, Yangon (Dec 2021 - Mar 2023)
2. Project Manager & Team Lead - tutorlearnmm.com (Jan 2026 - Nov 2026)
3. Founder & President - TechBridge Club, Stamford (Mar 2026 - Present)
4. Data Annotator & Burmese Language Evaluator - Freelance (Jun 2026 - Sep 2026)`,

    'projects': `Projects & Research:
  1. <span class="highlight-cyan">AI Study Assistant</span> - RAG study tool (Python)
  2. <span class="highlight-cyan">Burmese Font Detector</span> - Zawgyi vs Unicode detection (Python)
  3. <span class="highlight-cyan">tutorlearnmm.com</span> - Live tutoring LMS, project lead
  4. <span class="highlight-cyan">Paper</span> - Potential Solutions for Job Displacement by AI (2025)`,

    'skills': `Skills:
  [Security]    SOC monitoring, alert triage, Splunk, EDR, phishing & malware triage, ISO/IEC 27001
  [AI]          RAG / LLM apps, n8n automation, Claude Code
  [Programming] Python, JavaScript, HTML/CSS, SQL, Git/GitHub
  [Systems]     Linux, Windows, networking fundamentals`,

    'contact': `Email: htetaungwai1994@gmail.com
GitHub: https://github.com/HtetAungWai
LinkedIn: https://www.linkedin.com/in/htet-aung-wai-54174523b/`,

    'date': `System UTC Time: ${new Date().toUTCString()}`,

    'sudo': `<span style="color:var(--color-pink);">[!] Permission Denied: User 'guest' is not in the sudoers file. Incident reported to Htet Aung Wai.</span>`
  };

  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const inputVal = terminalInput.value.trim().toLowerCase();
        terminalInput.value = '';

        if (!inputVal) return;

        // Render command line prompt entry
        const cmdEntry = document.createElement('div');
        cmdEntry.className = 'terminal-line';
        cmdEntry.innerHTML = `<span class="prompt">htet@sec-ops:~$</span> ${inputVal}`;
        terminalOutput.appendChild(cmdEntry);

        if (inputVal === 'clear') {
          terminalOutput.innerHTML = '';
          return;
        } else if (inputVal === 'matrix') {
          matrixToggleBtn.click();
          const responseDiv = document.createElement('div');
          responseDiv.className = 'terminal-line highlight-green';
          responseDiv.innerHTML = 'Matrix Rain canvas toggled.';
          terminalOutput.appendChild(responseDiv);
        } else if (cliCommands[inputVal]) {
          const responseDiv = document.createElement('div');
          responseDiv.className = 'terminal-line';
          responseDiv.innerHTML = cliCommands[inputVal];
          terminalOutput.appendChild(responseDiv);
        } else {
          const responseDiv = document.createElement('div');
          responseDiv.className = 'terminal-line muted';
          responseDiv.innerHTML = `zsh: command not found: ${inputVal}. Type <span class="highlight-cyan">'help'</span> for available commands.`;
          terminalOutput.appendChild(responseDiv);
        }

        // Scroll terminal to bottom
        const terminalBody = document.getElementById('terminal-body');
        terminalBody.scrollTop = terminalBody.scrollHeight;
      }
    });
  }

  // --------------------------------------------------------------------------
  // 07. PGP Modal & Copy Buttons
  // --------------------------------------------------------------------------
  const pgpModal = document.getElementById('pgp-modal');
  const viewPgpBtn = document.getElementById('view-pgp-btn');
  const closePgpModalBtn = document.getElementById('close-pgp-modal-btn');
  const copyPgpKeyBtn = document.getElementById('copy-pgp-key-btn');

  if (viewPgpBtn) {
    viewPgpBtn.addEventListener('click', () => {
      pgpModal.classList.add('active');
    });
  }
  if (closePgpModalBtn) {
    closePgpModalBtn.addEventListener('click', () => {
      pgpModal.classList.remove('active');
    });
  }

  // Copy Buttons
  document.querySelectorAll('[data-clipboard]').forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-clipboard');
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast('Copied to clipboard!');
      });
    });
  });

  if (copyPgpKeyBtn) {
    copyPgpKeyBtn.addEventListener('click', () => {
      const pgpText = document.getElementById('pgp-key-block').innerText;
      navigator.clipboard.writeText(pgpText).then(() => {
        showToast('PGP Key block copied!');
      });
    });
  }

  // Contact Form Submission Mock
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value;
      const body = `${message}\n\nFrom: ${name} (${email})`;
      window.location.href = `mailto:htetaungwai1994@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      formStatus.style.color = 'var(--color-green)';
      formStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Your email app should open with the message ready to send.';
      showToast('Opening your email app...');
    });
  }

  // --------------------------------------------------------------------------
  // 08. Toast Helper Engine
  // --------------------------------------------------------------------------
  function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-shield-check glow-cyan"></i> ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

});
