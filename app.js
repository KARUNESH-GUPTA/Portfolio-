// Application Data
const portfolioData = {
  personalInfo: {
    name: "Karunesh Gupta",
    title: "Cybersecurity Enthusiast | Ethical Hacker in the making | B.Tech CSE, AKTU",
    bio: "I'm a passionate Cybersecurity student specializing in ethical hacking, network security, and threat analysis. Currently pursuing B.Tech in Computer Science Engineering with a focus on Cybersecurity from AKTU. My goal is to become a skilled SOC Analyst and contribute to building more secure digital infrastructure.",
    email: "karuneshgupta@email.com",
    linkedin: "linkedin.com/in/karuneshgupta",
    github: "github.com/karuneshgupta"
  },
  skills: {
    python: {
      name: "Python",
      description: "Advanced programming for cybersecurity automation, penetration testing scripts, and security tool development",
      icon: "🐍",
      category: "Programming"
    },
    java: {
      name: "Java",
      description: "Object-oriented programming for enterprise security applications and secure software development",
      icon: "☕",
      category: "Programming"
    },
    javascript: {
      name: "JavaScript",
      description: "Web application security testing, client-side vulnerability assessment, and security tool development",
      icon: "🌐",
      category: "Programming"
    },
    c: {
      name: "C Language",
      description: "System-level programming, memory management, and low-level security implementations",
      icon: "⚡",
      category: "Programming"
    },
    networking: {
      name: "Networking",
      description: "Network protocols, security architecture, firewall configuration, and network threat analysis",
      icon: "🌐",
      category: "Security"
    },
    wireshark: {
      name: "Wireshark",
      description: "Network packet analysis, traffic monitoring, and network forensics for security investigations",
      icon: "🦈",
      category: "Security Tools"
    },
    nmap: {
      name: "Nmap",
      description: "Network discovery, port scanning, and vulnerability assessment for penetration testing",
      icon: "🔍",
      category: "Security Tools"
    },
    aws: {
      name: "AWS",
      description: "Cloud security, IAM management, security groups, and cloud infrastructure protection",
      icon: "☁️",
      category: "Cloud Security"
    },
    kali: {
      name: "Kali Linux",
      description: "Penetration testing distribution with security tools for ethical hacking and vulnerability assessment",
      icon: "🐧",
      category: "Security Tools"
    },
    "ethical-hacking": {
      name: "Ethical Hacking",
      description: "Penetration testing methodologies, vulnerability assessment, and responsible security research",
      icon: "🔒",
      category: "Security"
    },
    linux: {
      name: "Linux",
      description: "System administration, security hardening, and command-line security operations",
      icon: "🐧",
      category: "Operating Systems"
    },
    docker: {
      name: "Docker",
      description: "Container security, image scanning, and secure containerized application deployment",
      icon: "🐳",
      category: "DevSecOps"
    }
  },
  projects: {
    "webapp-pentest": {
      title: "Web Application Penetration Testing",
      description: "Comprehensive security assessment of web applications using industry-standard tools and methodologies",
      technologies: ["Burp Suite", "OWASP ZAP", "SQLMap", "Python"],
      details: {
        objective: "Conducted comprehensive security testing on web applications to identify vulnerabilities and security weaknesses",
        approach: "Utilized OWASP Top 10 methodology, automated scanning tools, and manual testing techniques",
        tools: ["Burp Suite Professional", "OWASP ZAP", "SQLMap", "Custom Python scripts", "Nikto"],
        findings: [
          "Identified 7 critical vulnerabilities including SQL injection and XSS",
          "Discovered authentication bypass mechanisms",
          "Found sensitive data exposure vulnerabilities",
          "Identified security misconfigurations"
        ],
        impact: "Helped secure web applications serving 10,000+ users, implemented security recommendations that reduced attack surface by 85%",
        outcome: "Successfully demonstrated practical application of penetration testing skills and provided actionable security recommendations"
      }
    },
    "iot-security": {
      title: "IoT Security Laboratory",
      description: "Built a comprehensive IoT security testing environment to analyze and secure Internet of Things devices",
      technologies: ["Wireshark", "Kali Linux", "Hardware Analysis", "Network Protocols"],
      details: {
        objective: "Establish a dedicated laboratory for IoT device security testing and vulnerability research",
        approach: "Set up isolated network environment with various IoT devices for security analysis and testing",
        tools: ["Wireshark", "Kali Linux", "IoT Inspector", "Firmware Analysis Toolkit", "Hardware debugging tools"],
        research: [
          "Analyzed communication protocols of 15+ IoT devices",
          "Discovered firmware vulnerabilities in smart home devices",
          "Tested wireless security implementations",
          "Evaluated device authentication mechanisms"
        ],
        impact: "Developed IoT security testing methodology, created vulnerability disclosure reports for manufacturers",
        outcome: "Enhanced understanding of IoT security landscape and contributed to safer smart device implementations"
      }
    }
  },
  certifications: {
    ceh: {
      name: "CEH",
      fullName: "Certified Ethical Hacker",
      issuer: "EC-Council",
      status: "In Progress",
      description: "Comprehensive ethical hacking and penetration testing certification covering advanced security testing techniques"
    },
    "security+": {
      name: "Security+",
      fullName: "CompTIA Security+",
      issuer: "CompTIA",
      status: "Pursuing",
      description: "Foundational cybersecurity certification covering security concepts, threats, vulnerabilities, and risk management"
    },
    "aws-security": {
      name: "AWS Security",
      fullName: "AWS Certified Cloud Security",
      issuer: "Amazon Web Services",
      status: "Planned",
      description: "Cloud security specialization focusing on AWS security services and best practices"
    }
  },
  achievements: {
    competition: {
      title: "Cybersecurity Competition Winner",
      description: "First place in inter-college cybersecurity competition with 200+ participants",
      icon: "🏆",
      year: "2024"
    },
    academic: {
      title: "Academic Excellence",
      description: "Maintained top 10% academic performance with focus on cybersecurity subjects",
      icon: "📚",
      year: "2023-2024"
    },
    research: {
      title: "Security Research",
      description: "Published research paper on IoT security vulnerabilities in IEEE conference",
      icon: "🔬",
      year: "2024"
    },
    opensource: {
      title: "Open Source Contributor",
      description: "Active contributor to cybersecurity tools and educational resources on GitHub",
      icon: "💻",
      year: "2023-2024"
    }
  }
};

// DOM Elements
const modal = document.getElementById('detailModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');
const backToTop = document.getElementById('backToTop');
const themeToggleBtn = document.getElementById('themeToggle');
const mobileNavBtn = document.getElementById('mobileNavBtn');
const motionToggleBtn = document.getElementById('motionToggle');
const navLinksContainer = document.querySelector('.nav-links');

// Accessibility & State
let lastFocusedElement = null;
let focusTrapHandler = null;
let prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let parallaxPaused = false;

// Navigation functionality
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  // Smooth scrolling for navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

        // Update active link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        // Close mobile menu if open
        if (mobileNavBtn && navLinksContainer && navLinksContainer.classList.contains('open')) {
          navLinksContainer.classList.remove('open');
          mobileNavBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
    // Keyboard support for nav links
    link.setAttribute('tabindex', '0');
    link.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        link.click();
      }
    });
  });

  // Update active navigation based on scroll position
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    {
      threshold: 0.6,
      rootMargin: '-10% 0px -60% 0px'
    }
  );

  sections.forEach(section => observer.observe(section));
}

// Scroll to section function
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Modal functionality
function openModal(content) {
  lastFocusedElement = document.activeElement;
  modalBody.innerHTML = content;
  // Ensure the modal title has an id for aria-labelledby
  const title = modalBody.querySelector('.modal-title');
  if (title) title.id = 'modalTitle';
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  // Mark main as hidden for screen readers
  const main = document.getElementById('main');
  if (main) main.setAttribute('aria-hidden', 'true');
  // Trap focus
  trapFocus(modal);
  // Pause parallax and animations
  parallaxPaused = true;
  // Focus the close button for clarity
  modalClose.focus();
}

function closeModal() {
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = 'auto';
  // Remove aria-hidden from main
  const main = document.getElementById('main');
  if (main) main.removeAttribute('aria-hidden');
  // Release focus trap
  removeFocusTrap();
  parallaxPaused = false;
  // Restore focus where it was
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function trapFocus(modalEl) {
  const focusableSelectors = 'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';
  const focusable = Array.from(modalEl.querySelectorAll(focusableSelectors));
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  function handleKey(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
  document.addEventListener('keydown', handleKey);
  focusTrapHandler = () => document.removeEventListener('keydown', handleKey);
}

function removeFocusTrap() {
  if (focusTrapHandler) {
    focusTrapHandler();
    focusTrapHandler = null;
  }
}

// Generate modal content for different types
function generateSkillModal(skillKey) {
  const skill = portfolioData.skills[skillKey];
  if (!skill) return '';

  return `
    <div class="modal-header">
      <div class="modal-icon">${skill.icon}</div>
      <h2 class="modal-title">${skill.name}</h2>
      <div class="modal-category">${skill.category}</div>
    </div>
    <div class="modal-description">
      <p>${skill.description}</p>
    </div>
    <div class="modal-applications">
      <h3>Applications in Cybersecurity:</h3>
      <ul>
        ${getSkillApplications(skillKey).map(app => `<li>${app}</li>`).join('')}
      </ul>
    </div>
  `;
}

function getSkillApplications(skillKey) {
  const applications = {
    python: [
      "Automated penetration testing scripts",
      "Security tool development",
      "Log analysis and SIEM integration",
      "Vulnerability assessment automation"
    ],
    java: [
      "Enterprise security application development",
      "Secure coding practices implementation",
      "Security framework development",
      "Enterprise security solutions"
    ],
    javascript: [
      "Web application security testing",
      "Client-side vulnerability assessment",
      "Security tool frontend development",
      "Browser security analysis"
    ],
    networking: [
      "Network security architecture design",
      "Firewall configuration and management",
      "Network threat analysis",
      "Protocol security assessment"
    ],
    wireshark: [
      "Network forensics investigations",
      "Malware traffic analysis",
      "Network security monitoring",
      "Protocol vulnerability research"
    ]
  };

  return applications[skillKey] || [
    "Security analysis and assessment",
    "Threat detection and prevention",
    "Security tool implementation",
    "Vulnerability research and analysis"
  ];
}

function generateProjectModal(projectKey) {
  const project = portfolioData.projects[projectKey];
  if (!project) return '';

  return `
    <div class="modal-header">
      <h2 class="modal-title">${project.title}</h2>
      <div class="modal-category">Security Project</div>
    </div>
    <div class="modal-section">
      <h3>Project Overview</h3>
      <p>${project.description}</p>
    </div>
    <div class="modal-section">
      <h3>Objective</h3>
      <p>${project.details.objective}</p>
    </div>
    <div class="modal-section">
      <h3>Approach</h3>
      <p>${project.details.approach}</p>
    </div>
    <div class="modal-section">
      <h3>Tools & Technologies</h3>
      <div class="modal-tech-grid">
        ${project.details.tools.map(tool => `<span class="modal-tech-tag">${tool}</span>`).join('')}
      </div>
    </div>
    <div class="modal-section">
      <h3>Key ${project.details.findings ? 'Findings' : 'Research Areas'}</h3>
      <ul>
        ${(project.details.findings || project.details.research).map(item => `<li>${item}</li>`).join('')}
      </ul>
    </div>
    <div class="modal-section">
      <h3>Impact</h3>
      <p>${project.details.impact}</p>
    </div>
    <div class="modal-section">
      <h3>Outcome</h3>
      <p>${project.details.outcome}</p>
    </div>
  `;
}

function generateCertificationModal(certKey) {
  const cert = portfolioData.certifications[certKey];
  if (!cert) return '';

  return `
    <div class="modal-header">
      <div class="modal-icon">🛡️</div>
      <h2 class="modal-title">${cert.fullName}</h2>
      <div class="modal-category">Professional Certification</div>
    </div>
    <div class="modal-section">
      <h3>Issuing Authority</h3>
      <p>${cert.issuer}</p>
    </div>
    <div class="modal-section">
      <h3>Current Status</h3>
      <div class="status-badge status-${cert.status.toLowerCase().replace(' ', '-')}">${cert.status}</div>
    </div>
    <div class="modal-section">
      <h3>Certification Overview</h3>
      <p>${cert.description}</p>
    </div>
    <div class="modal-section">
      <h3>Career Impact</h3>
      <p>This certification demonstrates expertise in ${cert.name === 'CEH' ? 'ethical hacking and penetration testing' : cert.name === 'Security+' ? 'foundational cybersecurity concepts' : 'cloud security management'}, enhancing career prospects in cybersecurity roles and validating professional competency in the field.</p>
    </div>
  `;
}

function generateAchievementModal(achievementKey) {
  const achievement = portfolioData.achievements[achievementKey];
  if (!achievement) return '';

  return `
    <div class="modal-header">
      <div class="modal-icon">${achievement.icon}</div>
      <h2 class="modal-title">${achievement.title}</h2>
      <div class="modal-category">Achievement - ${achievement.year}</div>
    </div>
    <div class="modal-section">
      <h3>Description</h3>
      <p>${achievement.description}</p>
    </div>
    <div class="modal-section">
      <h3>Significance</h3>
      <p>${getAchievementSignificance(achievementKey)}</p>
    </div>
  `;
}

function getAchievementSignificance(achievementKey) {
  const significance = {
    competition: "This achievement demonstrates practical cybersecurity skills and competitive problem-solving abilities. Winning against 200+ participants showcases exceptional technical competency and quick thinking under pressure.",
    academic: "Consistent academic excellence reflects dedication to learning cybersecurity concepts and maintaining high standards in technical education. This achievement indicates strong foundational knowledge across all cybersecurity domains.",
    research: "Publishing research in an IEEE conference demonstrates contribution to the cybersecurity field and validates research capabilities. This achievement shows ability to identify security issues and propose innovative solutions.",
    opensource: "Active contribution to open-source cybersecurity projects demonstrates community engagement and practical skill application. This achievement shows commitment to knowledge sharing and collaborative development."
  };

  return significance[achievementKey] || "This achievement represents significant accomplishment in the cybersecurity field.";
}

// Event listeners for interactive elements
function initEventListeners() {
  // Modal close events
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  // Skill card events
  document.querySelectorAll('.skill-card').forEach(card => {
    const nameEl = card.querySelector('.skill-name');
    if (nameEl) card.setAttribute('aria-label', nameEl.textContent);
    card.addEventListener('click', () => {
      const skillKey = card.getAttribute('data-skill');
      const content = generateSkillModal(skillKey);
      openModal(content);
    });
    // Make card keyboard-accessible
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  // Project card events
  document.querySelectorAll('.project-card').forEach(card => {
    const button = card.querySelector('.project-btn');
    if (button) {
      const title = card.querySelector('.project-title');
      if (title) button.setAttribute('aria-label', `View details for ${title.textContent}`);
      button.setAttribute('tabindex', '0');
      button.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); button.click(); } });
    }
    const handler = () => {
      const projectKey = card.getAttribute('data-project');
      const content = generateProjectModal(projectKey);
      openModal(content);
    };

    card.addEventListener('click', handler);
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      handler();
    });
    // keyboard
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }
    });
  });

  // Certification events
  document.querySelectorAll('.cert-badge').forEach(badge => {
    badge.addEventListener('click', () => {
      const certKey = badge.getAttribute('data-cert');
      const content = generateCertificationModal(certKey);
      openModal(content);
    });
    badge.setAttribute('tabindex', '0');
    badge.setAttribute('role', 'button');
    badge.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); badge.click(); }
    });
  });

  // Achievement events
  document.querySelectorAll('.achievement-card').forEach(card => {
    card.addEventListener('click', () => {
      const achievementKey = card.getAttribute('data-achievement');
      const content = generateAchievementModal(achievementKey);
      openModal(content);
    });
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); } });
  });

  // Contact form
  contactForm.addEventListener('submit', handleFormSubmit);

  // Copy email button
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(portfolioData.personalInfo.email);
        showMessage('Email address copied to clipboard', 'success');
      } catch (err) {
        showMessage('Unable to copy email; please use mail client', 'error');
      }
    });
  }

  // Back-to-top button
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) backToTop.classList.add('show');
      else backToTop.classList.remove('show');
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // theme toggle
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-color-scheme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-color-scheme', next);
      localStorage.setItem('theme', next);
    });
  }

  // mobile nav
  if (mobileNavBtn) {
    mobileNavBtn.addEventListener('click', () => {
      const expanded = mobileNavBtn.getAttribute('aria-expanded') === 'true';
      mobileNavBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      navLinksContainer.classList.toggle('open');
    });
  }

  // Project filters
  const filterCheckboxes = document.querySelectorAll('.filter-checkbox');
  if (filterCheckboxes.length) {
    filterCheckboxes.forEach(cb => cb.addEventListener('change', () => {
      const selected = Array.from(filterCheckboxes).filter(f => f.checked).map(f => f.value.toLowerCase());
      const projectCards = document.querySelectorAll('.project-card');
      projectCards.forEach(card => {
        const techs = (card.getAttribute('data-tech') || '').toLowerCase();
        if (selected.length === 0) { card.style.display = ''; }
        else {
          const show = selected.some(s => techs.includes(s));
          card.style.display = show ? '' : 'none';
        }
      });
    }));
  }

  // Add proficiency bars for skills
  document.querySelectorAll('.skill-card').forEach(card => {
    const prof = card.getAttribute('data-proficiency') || '0';
    card.style.setProperty('--proficiency', `${prof}%`);
    // create markup for bar
    let progWrap = card.querySelector('.proficiency');
    if (!progWrap) {
      progWrap = document.createElement('div');
      progWrap.className = 'proficiency';
      progWrap.setAttribute('aria-hidden', 'true');
      const bar = document.createElement('div');
      bar.className = 'bar';
      progWrap.appendChild(bar);
      card.appendChild(progWrap);
      // set width via CSS variable
      bar.style.width = `${prof}%`;
    } else {
      const b = progWrap.querySelector('.bar');
      if (b) b.style.width = `${prof}%`;
    }
  });
}

// Contact form handling
function handleFormSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  // Basic validation
  if (!name.trim() || !email.trim() || !message.trim()) {
    showMessage('Please fill in all fields.', 'error');
    return;
  }

  if (!isValidEmail(email)) {
    showMessage('Please enter a valid email address.', 'error');
    return;
  }

  const formStatus = document.getElementById('formStatus');
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoading = submitBtn.querySelector('.btn-loading');

  // Show loading state
  if (btnText) btnText.classList.add('hidden');
  if (btnLoading) btnLoading.classList.remove('hidden');
  submitBtn.disabled = true;

  // Send to backend
  fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, message })
  })
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        showMessage(data.error, 'error');
      } else {
        contactForm.reset();
        showSuccessMessage();
        if (formStatus) formStatus.textContent = 'Message sent successfully.';
      }
    })
    .catch(error => {
      console.error('Error:', error);
      showMessage('Failed to send message. Please try again.', 'error');
    })
    .finally(() => {
      if (btnText) btnText.classList.remove('hidden');
      if (btnLoading) btnLoading.classList.add('hidden');
      submitBtn.disabled = false;
    });
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showMessage(message, type = 'info') {
  // Create temporary message element
  const messageEl = document.createElement('div');
  messageEl.className = `message message-${type}`;
  messageEl.textContent = message;
  messageEl.style.cssText = `
    position: fixed;
    top: 2rem;
    right: 2rem;
    padding: 1rem 2rem;
    border-radius: 8px;
    color: white;
    font-weight: 500;
    z-index: 3000;
    animation: slideInRight 0.3s ease;
  `;

  if (type === 'error') {
    messageEl.style.background = 'rgba(255, 84, 89, 0.9)';
    messageEl.style.border = '1px solid #ff5459';
  }

  document.body.appendChild(messageEl);
  const formStatus = document.getElementById('formStatus');
  if (formStatus) formStatus.textContent = message;

  setTimeout(() => {
    messageEl.remove();
  }, 3000);
}

function showSuccessMessage() {
  successMessage.classList.remove('hidden');
  setTimeout(() => {
    successMessage.classList.add('hidden');
  }, 3000);
}

// Parallax effects
function initParallaxEffects() {
  if (prefersReducedMotion) return; // Respect user preference
  const particles = document.querySelectorAll('.particle');
  const holoShapes = document.querySelectorAll('.holo-shape');

  window.addEventListener('scroll', () => {
    if (parallaxPaused) return; // pause when modal is open
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    // Parallax for particles
    particles.forEach((particle, index) => {
      const speed = 0.5 + (index * 0.1);
      particle.style.transform = `translateY(${scrolled * speed}px)`;
    });

    // Parallax for holographic shapes
    holoShapes.forEach((shape, index) => {
      const speed = 0.3 + (index * 0.05);
      shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
  });
}

// Intersection Observer for animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // If user prefers reduced motion, don't apply animations
  if (prefersReducedMotion) {
    document.querySelectorAll('section').forEach(section => {
      section.style.opacity = '1';
      section.style.transform = 'none';
    });
    document.querySelectorAll('.skill-card, .project-card, .achievement-card, .cert-badge').forEach(card => {
      card.style.opacity = '1';
      card.style.transform = 'none';
    });
    return;
  }

  // Observe sections for fade-in animation
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });

  // Observe cards for stagger animation
  document.querySelectorAll('.skill-card, .project-card, .achievement-card, .cert-badge').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });
}

// Add custom styles for modal content
function addModalStyles() {
  const modalStyles = `
    <style>
      .modal-header {
        text-align: center;
        margin-bottom: 2rem;
        padding-bottom: 2rem;
        border-bottom: 1px solid var(--glass-border);
      }
      
      .modal-icon {
        font-size: 4rem;
        margin-bottom: 1rem;
        display: block;
      }
      
      .modal-title {
        color: var(--neon-blue);
        font-size: 2rem;
        margin-bottom: 0.5rem;
        font-family: 'Orbitron', monospace;
      }
      
      .modal-category {
        color: var(--neon-green);
        font-size: 1rem;
        text-transform: uppercase;
        font-weight: 500;
      }
      
      .modal-section {
        margin-bottom: 2rem;
      }
      
      .modal-section h3 {
        color: var(--text-primary);
        font-size: 1.3rem;
        margin-bottom: 1rem;
        padding-left: 1rem;
        border-left: 3px solid var(--neon-blue);
      }
      
      .modal-section p {
        color: var(--text-secondary);
        line-height: 1.7;
        margin-bottom: 1rem;
      }
      
      .modal-section ul {
        list-style: none;
        padding: 0;
      }
      
      .modal-section li {
        color: var(--text-secondary);
        padding: 0.5rem 0;
        padding-left: 1.5rem;
        position: relative;
      }
      
      .modal-section li::before {
        content: '▶';
        color: var(--neon-green);
        position: absolute;
        left: 0;
        font-size: 0.8rem;
      }
      
      .modal-tech-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }
      
      .modal-tech-tag {
        background: rgba(0, 245, 255, 0.1);
        color: var(--neon-blue);
        padding: 0.4rem 1rem;
        border-radius: 20px;
        font-size: 0.9rem;
        border: 1px solid rgba(0, 245, 255, 0.3);
      }
      
      .status-badge {
        display: inline-block;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-weight: 500;
        text-transform: uppercase;
        font-size: 0.9rem;
      }
      
      .status-in-progress {
        background: rgba(0, 245, 255, 0.1);
        color: var(--neon-blue);
        border: 1px solid var(--neon-blue);
      }
      
      .status-pursuing {
        background: rgba(57, 255, 20, 0.1);
        color: var(--neon-green);
        border: 1px solid var(--neon-green);
      }
      
      .status-planned {
        background: rgba(255, 255, 255, 0.1);
        color: var(--text-secondary);
        border: 1px solid var(--text-secondary);
      }
    </style>
  `;

  document.head.insertAdjacentHTML('beforeend', modalStyles);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initEventListeners();
  initParallaxEffects();
  initScrollAnimations();
  addModalStyles();
  // Initial theme (persist in localStorage)
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) document.documentElement.setAttribute('data-color-scheme', savedTheme);
  else document.documentElement.setAttribute('data-color-scheme', 'dark');

  console.log('🚀 Cybersecurity Portfolio Initialized');
  // initialize motion toggle
  const savedMotion = localStorage.getItem('reducedMotion');
  if (savedMotion === 'true') {
    document.documentElement.classList.add('reduced-motion');
    prefersReducedMotion = true;
  }
  if (motionToggleBtn) {
    motionToggleBtn.addEventListener('click', () => {
      const isReduced = document.documentElement.classList.toggle('reduced-motion');
      prefersReducedMotion = !!isReduced;
      localStorage.setItem('reducedMotion', isReduced);
    });
  }
});

// Make scrollToSection available globally
window.scrollToSection = scrollToSection;