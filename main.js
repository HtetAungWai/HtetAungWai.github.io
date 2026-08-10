/* ==========================================================================
   Htet Aung Wai - Cybersecurity Portfolio Engine
   Version: 2.4 (Interactive CLI, Matrix Rain, Modal Manager, Filter Engine)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // 01. Typewriter Animation Engine
  // --------------------------------------------------------------------------
  const typewriterElement = document.getElementById('typewriter-text');
  const roles = [
    "Penetration Tester & Ethical Hacker",
    "Python Security Tool Developer",
    "Network Defense & SOC Analyst",
    "CTF Player & Vulnerability Researcher"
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
    'pyshield': {
      title: 'PyShield - Automated Vulnerability Scanner',
      category: 'Security Tooling / Python Automation',
      tech: ['Python 3', 'Scapy', 'Sockets', 'Multi-threading', 'CVE Map'],
      summary: 'PyShield is a modular Python CLI framework developed for fast internal network discovery, port scanning, service banner grabbing, and basic vulnerability detection.',
      features: [
        'Multi-threaded port scanner scanning 1,000 common ports in under 5 seconds.',
        'HTTP security header auditor (X-Frame-Options, CSP, HSTS verification).',
        'Automatic CVE mapping against NVD databases for detected service banners.',
        'Generates styled HTML & JSON security compliance audit reports.'
      ],
      code: `def scan_port(target_ip, port):
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(0.5)
        result = sock.connect_ex((target_ip, port))
        if result == 0:
            banner = grab_banner(sock)
            return {"port": port, "state": "OPEN", "banner": banner}
        sock.close()
    except Exception as e:
        return None`
    },
    'ad-lab': {
      title: 'Active Directory Threat Hunting Homelab',
      category: 'Defensive Security & Blue Team Operations',
      tech: ['Windows Server 2022', 'Active Directory', 'Wazuh SIEM', 'Sysmon'],
      summary: 'Custom virtualized Active Directory environment built to simulate real-world enterprise attack scenarios and tune telemetry rules.',
      features: [
        'Configured Domain Controller with AD DS, DNS, DHCP, and vulnerable Kerberos service accounts.',
        'Deployed Sysmon with SwiftOnSecurity config to log process creation and LSASS memory access.',
        'Created custom Wazuh rules to trigger high-severity alerts on Event ID 4768 (Kerberoasting) and 4624 (Pass-the-Hash).',
        'Conducted simulated attacks using Mimikatz, Rubeus, and BloodHound to map attack paths.'
      ]
    },
    'bankvault': {
      title: 'Web Application Security Assessment: BankVault',
      category: 'Penetration Testing Audit Report',
      tech: ['Burp Suite Professional', 'SQLMap', 'OWASP Top 10', 'CVSS 3.1'],
      summary: 'Full offensive assessment conducted on a realistic banking application simulation, leading to the discovery of 3 critical vulnerabilities.',
      features: [
        'Discovered Authentication Bypass via Time-based Blind SQL Injection on the login endpoint.',
        'Identified Insecure Direct Object Reference (IDOR) allowing unauthorized account balance retrieval.',
        'Provided actionable developer remediation guidelines and re-tested fixes to confirm security posture.'
      ]
    },
    'packetpulse': {
      title: 'PacketPulse - Real-time Network Anomaly Detector',
      category: 'Network Security & Traffic Inspection',
      tech: ['Python 3', 'Scapy', 'PCAP Parser', 'Rich Terminal UI'],
      summary: 'Real-time packet inspection tool designed to detect anomalous traffic spikes, ARP spoofing attacks, and clear-text credential transmissions.',
      features: [
        'Real-time packet capturing on specific network interfaces.',
        'Automatic ARP table monitoring to trigger rogue MAC address warnings.',
        'Payload regex parser flagging unencrypted FTP, HTTP basic auth, and Telnet logins.'
      ]
    },
    'htb-obscurity': {
      title: 'HackTheBox Machine Walkthrough: Obscurity',
      category: 'Offensive CTF Writeup',
      tech: ['Linux Exploitation', 'Python Code Audit', 'Privilege Escalation'],
      summary: 'Deep dive technical analysis of breaking into an Insane Linux machine on HackTheBox.',
      features: [
        'Source code audit of custom Python HTTP server to execute remote command injection.',
        'Cracked custom XOR encryption key used by internal developer backup script.',
        'Privilege escalation via race condition in root security monitoring process.'
      ]
    },
    'docker-soc': {
      title: 'Dockerized Security Operations Center (SOC) Stack',
      category: 'Security Infrastructure',
      tech: ['Docker Compose', 'Wazuh', 'Suricata IDS', 'Elasticsearch'],
      summary: 'One-click deployment script using Docker Compose to launch a full SOC monitoring pipeline for lab networks.',
      features: [
        'Containerized Wazuh Indexer, Dashboard, and Manager for centralized log aggregation.',
        'Integrated Suricata IDS sniffing interface traffic and piping alert signatures to Wazuh.',
        'Pre-built Grafana dashboards for visual threat monitoring.'
      ]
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
          
          <h4 style="font-family:var(--font-code); color:var(--text-main); margin-bottom:0.5rem;">Key Architecture & Findings:</h4>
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
          
          <a href="https://github.com/HtetAungWai" target="_blank" class="cyber-btn sm primary"><i class="fa-brands fa-github"></i> Visit GitHub Repo</a>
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
  <span class="highlight-cyan">whoami</span>      - Display operator summary
  <span class="highlight-cyan">education</span>   - View academic & certification history
  <span class="highlight-cyan">experience</span>  - Display work & security research trajectory
  <span class="highlight-cyan">projects</span>    - List security tools & CTF writeups
  <span class="highlight-cyan">skills</span>      - Output technical skill matrix
  <span class="highlight-cyan">contact</span>     - View contact channels & social links
  <span class="highlight-cyan">pgp</span>         - Show public encryption key block
  <span class="highlight-cyan">matrix</span>      - Toggle background matrix rain
  <span class="highlight-cyan">date</span>        - Output current system time
  <span class="highlight-cyan">clear</span>       - Clear console log
  <span class="highlight-cyan">sudo</span>        - Security administrative check`,

    'whoami': `<span class="highlight-green">Htet Aung Wai</span> - Cybersecurity Enthusiast & Ethical Hacker.
Specialties: Web PenTesting, Network Defense, Python Automation, CTF Analysis.
Location: Myanmar / Global Remote.`,

    'education': `1. B.Sc. in Computer Science (Undergrad) - Focus on Networks & Security
2. Certifications: CompTIA Security+ Path, TryHackMe Top 3%, PortSwigger Labs.`,

    'experience': `1. Cybersecurity Specialist & Security Researcher (Independent Lab, 2023 - Present)
2. Junior Network & IT Security Assistant (2022 - 2023)
3. Tech Community Contributor & CTF Walkthrough Writer (2021 - 2022)`,

    'projects': `Top Security Projects:
  1. <span class="highlight-cyan">PyShield</span> - Automated Vulnerability & Port Scanner (Python)
  2. <span class="highlight-cyan">Active Directory Lab</span> - Threat Hunting & Sysmon SIEM Setup
  3. <span class="highlight-cyan">BankVault Audit</span> - Web Application Pentest Report
  4. <span class="highlight-cyan">PacketPulse</span> - Network Traffic Anomaly Detector`,

    'skills': `Security Arsenal:
  [Offensive] Burp Suite, Nmap, Metasploit, SQLi, XSS, OWASP Top 10
  [Defensive] Wireshark, Wazuh SIEM, Suricata IDS, Linux Hardening
  [Scripting] Python 3, Bash, PowerShell, Scapy, Sockets`,

    'contact': `Email: htetaungwai.cyber@gmail.com
GitHub: https://github.com/HtetAungWai
LinkedIn: https://linkedin.com`,

    'pgp': `PGP Fingerprint: 4A92 B7C1 88E0 99DF 12B4 56F0 77E2 119A`,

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
      formStatus.style.color = 'var(--color-green)';
      formStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Encrypted payload transmitted successfully. Standby for response.';
      contactForm.reset();
      showToast('Message Transmitted!');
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
