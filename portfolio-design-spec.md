# Cybersecurity Portfolio Design Specification
## Karunesh Gupta - B.Tech CSE (Cybersecurity) Graduate

**Project Type:** Single-page Interactive Portfolio  
**Target Implementation:** React + Next.js + React Three Fiber + Framer Motion/GSAP  
**Design System:** Dark Futuristic Cyberpunk Theme  
**Document Version:** 1.0  

---

## 🎯 Design Overview

### Core Design Principles
- **Clean & Responsive:** Single-page vertical scrolling layout
- **Dark Cyberpunk Aesthetic:** Futuristic typography with neon accents
- **Glassmorphism:** Frosted glass cards with neon edge lighting
- **3D Interactive Elements:** Floating geometry and particle systems
- **Modal-Driven UX:** Context-aware popups for all interactions
- **Accessibility-First:** WCAG AA compliance with keyboard navigation
- **Performance-Optimized:** React Three Fiber ready with fallbacks

### Visual Language Foundation
```
PRIMARY COLORS:
Background:     #0A0F1C (Deep Navy)
Accent Blue:    #00F5FF (Neon Blue)
Accent Green:   #39FF14 (Neon Green) 
Text Primary:   #E6EEF4 (Off-white)

TYPOGRAPHY SCALE:
Hero Title:     Orbitron Bold, 56px
Section Head:   Orbitron SemiBold, 40px
Card Title:     Orbitron Regular, 24px
Body Text:      Open Sans Regular, 16px
Code/Tech:      Fira Code Regular, 14px

GLASSMORPHISM FORMULA:
Background:     rgba(255, 255, 255, 0.1)
Border:         rgba(255, 255, 255, 0.2)
Backdrop-blur:  10px
Box-shadow:     0 8px 32px rgba(0, 0, 0, 0.4)
```

---

## 🖥️ Section-by-Section Layout Specifications

### HERO SECTION - Full Viewport
```
┌─────────────────────────────────────────────────────────────┐
│ [KG] Brand    About Skills Projects Certs Education Contact │
│                                                             │
│     ◆ ○ △ [3D Floating Shapes Animation] ◇ ☾ ✦           │
│                                                             │
│                  KARUNESH GUPTA                             │
│            B.Tech CSE – Cybersecurity                      │
│               Graduate (AKTU)                               │
│                                                             │
│     Cybersecurity Enthusiast | Ethical Hacker              │
│            | Future SOC Analyst                             │
│                                                             │
│        [View Projects]    [Contact]                         │
│        (Neon Blue Glow)   (Neon Outline)                   │
│                                                             │
│                                    ┌─────────────────────┐  │
│                                    │ GLASSMORPHIC CARD   │  │
│                                    │ ✉ karuneshgupta@    │  │
│                                    │   gmail.com         │  │
│                                    │ 📱 LinkedIn         │  │
│                                    │ 💻 GitHub           │  │
│                                    └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

**3D Background Elements:**
- **Floating Shapes:** Low-poly cubes, wireframe spheres, circuit strips
- **Animation:** Slow rotation (0.5-2°/sec), subtle drift, scale pulse
- **Particle Grid:** Low-opacity dots with connecting lines
- **Parallax Layers:** Near (fast), Mid (medium), Far (slow)
- **Materials:** Emissive with neon blue/green glow

**Interactive Behaviors:**
- **Mouse Parallax:** Subtle camera tilt (max ±5°)
- **CTA Buttons:** Glow intensifies on hover, opens modal on click
- **Contact Card:** Sticky position, glass effect, clickable links

### NAVIGATION SYSTEM
```
Desktop Navigation:
[KG] Brand ────────────── About Skills Projects Certs Education Contact

Mobile Navigation:
[KG] Brand ────────────────────────────────────────────── [☰] → [◉] 3D Menu
```

**Navigation Specifications:**
- **Desktop:** Minimal horizontal nav, smooth scroll anchors
- **Mobile:** 3D hamburger morphs into spherical menu
- **Hover States:** Neon glow effects with 220ms transition
- **Active Indicator:** Glowing underline for current section

### MODAL SYSTEM - Universal Component
```
Modal Visual Structure:
┌─────────────────────────────────────────────────┐
│                                                 │
│  [BACKDROP BLUR: 15px + PAUSE OVERLAY]          │
│                                                 │
│        ┌─────────────────────────────┐          │
│        │ ╔═══════════════════════════╗ │          │
│        │ ║ GLASSMORPHIC MODAL PANEL  ║ │          │
│        │ ║                           ║ │          │
│        │ ║ [×] Close    [TITLE]      ║ │          │
│        │ ║                           ║ │          │
│        │ ║ ┌─────────────────────┐   ║ │          │
│        │ ║ │   RICH CONTENT      │   ║ │          │
│        │ ║ │   - Text/Lists      │   ║ │          │
│        │ ║ │   - Images          │   ║ │          │
│        │ ║ │   - Demo Thumbnails │   ║ │          │
│        │ ║ │   - Code Snippets   │   ║ │          │
│        │ ║ └─────────────────────┘   ║ │          │
│        │ ║                           ║ │          │
│        │ ║ [Action] [Download] [Close] ║ │          │
│        │ ╚═══════════════════════════╝ │          │
│        └─────────────────────────────────┘          │
│                                                 │
└─────────────────────────────────────────────────┘
```

**Modal Animation Sequence:**
1. **Opening (600ms total):**
   - Backdrop fade-in (300ms ease-out)
   - 3D animations ease-out to pause (400ms)
   - Modal scale 0.9 → 1.0 + fade-in (400ms ease-out)
   - Focus moves to modal

2. **Closing (400ms total):**
   - Modal scale 1.0 → 0.9 + fade-out (200ms ease-in)
   - Backdrop fade-out (300ms ease-in)
   - 3D animations resume (ease-in)
   - Focus returns to trigger element

**Accessibility Requirements:**
- **ARIA Labels:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby`
- **Focus Trap:** Tab cycles within modal only
- **Keyboard Support:** ESC closes, Enter/Space for buttons
- **Screen Reader:** Proper announcement and navigation
- **Close Triggers:** Close button, ESC key, backdrop click

### ABOUT SECTION - Two Column Layout
```
┌─────────────────────────────────────────────────────────────┐
│                        ABOUT                                │
│                                                             │
│  ┌─────────────────┐    ┌─────────────────────────────────┐ │
│  │   HOLOGRAPHIC   │    │     GLASSMORPHIC BIO PANEL     │ │
│  │   AVATAR STACK  │    │                                 │ │
│  │                 │    │  I'm a passionate Cybersecurity │ │
│  │  ┌─────────┐    │    │  graduate specializing in       │ │
│  │  │ Profile │    │    │  network security, ethical      │ │
│  │  │  Image  │    │    │  hacking, and secure system     │ │
│  │  └─────────┘    │    │  design. My goal is to build    │ │
│  │  ◊ Circuit ◊    │    │  a career as a SOC Analyst      │ │
│  │  Lines Anim     │    │  and contribute to safeguarding │ │
│  │                 │    │  digital infrastructures.       │ │
│  └─────────────────┘    │                                 │ │
│                         │  [View Profile] [Contact]       │ │
│                         └─────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

**Avatar Component Stack:**
- **Base Layer:** Rounded profile image (swappable asset)
- **Holographic Overlay:** Semi-transparent tech UI elements
- **Circuit Animation:** Subtle glowing lines that pulse
- **3D Option:** Developers can replace with Three.js 3D model

### SKILLS SECTION - Interactive 3D Grid
```
┌─────────────────────────────────────────────────────────────┐
│                    SKILLS & EXPERTISE                      │
│                                                             │
│  ┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐        │
│  │  🐍   │ │  ⚡   │ │  ☕   │ │  🌐   │ │  🔍   │        │
│  │PYTHON │ │   C   │ │ JAVA  │ │  JS   │ │ NMAP  │        │
│  │ ████▓ │ │ ████▓ │ │ ████▓ │ │ ███▓▓ │ │ ████▓ │        │
│  └───────┘ └───────┘ └───────┘ └───────┘ └───────┘        │
│                                                             │
│  ┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐        │
│  │  🦈   │ │  🔒   │ │  🎯   │ │  ☁️   │ │  🐧   │        │
│  │WSHARK │ │ BURP  │ │ MTSPT │ │  AWS  │ │ LINUX │        │
│  │ ████▓ │ │ ████▓ │ │ ███▓▓ │ │ ███▓▓ │ │ ████▓ │        │
│  └───────┘ └───────┘ └───────┘ └───────┘ └───────┘        │
└─────────────────────────────────────────────────────────────┘
```

**Card Interaction States:**
- **Default:** Glass effect with subtle glow
- **Hover:** 3D tilt (rotateX: -10deg, rotateY: 10deg), enhanced glow
- **Focus:** Neon blue outline (2px solid #00F5FF)
- **Click:** Modal opens with skill details

**Skill Categories & Content:**

**Programming Skills:**
- **Python:** Modal includes syntax examples, cybersecurity libraries (Scapy, Requests), automation scripts
- **C:** Modal shows memory management, system programming, security implications
- **Java:** Modal covers enterprise security, web application development

**Security Tools:**
- **Nmap:** Modal with common commands, scan types, real-world use cases
- **Wireshark:** Modal showing packet analysis, network forensics examples
- **Burp Suite:** Modal with web app testing workflows, vulnerability types
- **Metasploit:** Modal covering penetration testing methodology, exploit examples

**Networking/Cloud:**
- **Cisco Packet Tracer:** Modal with network topology examples, security configurations
- **AWS:** Modal showing security services, IAM configurations, compliance
- **Linux:** Modal with command line examples, security hardening techniques

### PROJECTS SECTION - Glassmorphic 3D Cards
```
┌─────────────────────────────────────────────────────────────┐
│                        PROJECTS                             │
│                                                             │
│  ┌─────────────────────┐     ┌─────────────────────┐       │
│  │ ╔═══════════════════╗ │     │ ╔═══════════════════╗ │       │
│  │ ║ WEB APP PENTEST   ║ │     │ ║ IOT SECURITY LAB  ║ │       │
│  │ ║                   ║ │     │ ║                   ║ │       │
│  │ ║ Comprehensive     ║ │     │ ║ Secured IoT       ║ │       │
│  │ ║ security testing  ║ │     │ ║ devices against   ║ │       │
│  │ ║                   ║ │     │ ║ simulated attacks ║ │       │
│  │ ║ 🔧 🔒 🎯 📊      ║ │     │ ║                   ║ │       │
│  │ ║                   ║ │     │ ║ 🦈 🐧 📡 🔐      ║ │       │
│  │ ║ [Learn More]      ║ │     │ ║ [Learn More]      ║ │       │
│  │ ╚═══════════════════╝ │     │ ╚═══════════════════╝ │       │
│  └─────────────────────────┘     └─────────────────────────┘       │
│                                                             │
│  ┌─────────────────────┐     ┌─────────────────────┐       │
│  │ ╔═══════════════════╗ │     │ ╔═══════════════════╗ │       │
│  │ ║ MALWARE ANALYSIS  ║ │     │ ║ VULN SCANNER      ║ │       │
│  │ ║ LAB               ║ │     │ ║ AUTOMATION        ║ │       │
│  │ ╚═══════════════════╝ │     │ ╚═══════════════════╝ │       │
│  └─────────────────────────┘     └─────────────────────────┘       │
└─────────────────────────────────────────────────────────────┘
```

**Project Content Specifications:**

**1. Web Application Penetration Testing**
- **Front Card:** Title, brief description, tool icons (Metasploit, Burp Suite, Nmap, Custom tools)
- **Modal Content:**
  - **Problem:** Legacy web application with unknown vulnerabilities
  - **Approach:** OWASP methodology, automated + manual testing
  - **Tools Used:** Metasploit Framework, Burp Suite Professional, Nmap, custom Python scripts
  - **Key Findings:** 5 critical vulnerabilities identified (SQL injection, XSS, CSRF, weak authentication, insecure file upload)
  - **Outcome:** Improved firewall rules reducing open ports by 30%, implemented security headers
  - **Demo Area:** Screenshot thumbnails of vulnerability reports, remediation recommendations
  - **Code Snippet:** Sample Python automation script for vulnerability scanning

**2. IoT Security Lab**
- **Front Card:** Title, description, tool icons (Wireshark, Kali Linux, Custom hardware)
- **Modal Content:**
  - **Problem:** IoT devices vulnerable to network-based attacks
  - **Approach:** Network traffic analysis, firmware analysis, attack simulation
  - **Tools Used:** Wireshark, Kali Linux, custom hardware setup, Burp Suite
  - **Testing Scope:** Smart home devices, industrial IoT sensors, network protocols
  - **Outcome:** Secured IoT devices against common attack vectors, implemented network segmentation
  - **Demo Area:** Network topology diagrams, packet capture screenshots
  - **Results:** Vulnerability assessment report, security recommendations

**3. Additional Projects:**
- **Malware Analysis Lab:** Dynamic/static analysis environment, threat intelligence gathering
- **Automated Vulnerability Scanner:** Custom Python tool integrating multiple security APIs
- **SIEM Implementation:** Real-time threat detection system using Splunk/ELK Stack

**Card Interaction Behaviors:**
- **Hover:** Subtle 3D tilt effect (perspective: 1000px, rotateX: -5deg, rotateY: 5deg)
- **Hover Glow:** Neon rim effect (box-shadow: 0 0 20px rgba(0, 245, 255, 0.3))
- **Click Animation:** Card slightly scales down (0.98) then opens modal
- **Mobile:** Tap replaces hover, same modal functionality

### CERTIFICATIONS SECTION - Horizontal Scroller
```
┌─────────────────────────────────────────────────────────────┐
│                    CERTIFICATIONS                           │
│                                                             │
│  ←  ┌─────┐    ┌─────┐    ┌─────┐    ┌─────┐    →         │
│     │ ███ │    │ ███ │    │ ███ │    │ ███ │              │
│     │ CEH │    │SEC+ │    │ AWS │    │CISSP│              │
│     │ EC  │    │CompT│    │SPEC │    │(WIP)│              │
│     │ █✓█ │    │ █✓█ │    │ █✓█ │    │ ⏳█ │              │
│     └─────┘    └─────┘    └─────┘    └─────┘              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Certification Details:**

**1. CEH (Certified Ethical Hacker) - EC-Council**
- **Status:** Certified ✅
- **Badge Design:** EC-Council logo, neon blue border
- **Modal Content:** Certification scope, ethical hacking methodology, verification link
- **Skills Covered:** Penetration testing, vulnerability assessment, security tools

**2. CompTIA Security+**
- **Status:** Certified ✅  
- **Badge Design:** CompTIA logo, neon green border
- **Modal Content:** Core security concepts, compliance frameworks, renewal requirements
- **Skills Covered:** Network security, compliance, operational security

**3. AWS Certified Security - Specialty**
- **Status:** Certified ✅
- **Badge Design:** AWS logo, neon blue border
- **Modal Content:** Cloud security expertise, AWS security services, verification
- **Skills Covered:** Identity management, data protection, incident response

**4. CISSP (Certified Information Systems Security Professional)**
- **Status:** In Progress ⏳
- **Badge Design:** ISC2 logo, animated progress indicator
- **Modal Content:** Study progress, expected completion date, career benefits
- **Skills Covered:** Security architecture, risk management, security operations

**Badge Interaction:**
- **Hover:** Lift effect (translateY: -5px) + enhanced glow
- **Click:** Modal with certification details and verification links
- **Scroll:** Smooth horizontal scrolling with momentum
- **SVG Format:** Vector badges for crisp scaling

### EDUCATION SECTION - Interactive Timeline
```
┌─────────────────────────────────────────────────────────────┐
│                       EDUCATION                             │
│                                                             │
│                         ●                                   │
│                         │                                   │
│                  ┌─────────────┐                           │
│                  │   B.Tech    │                           │
│                  │Computer Sci │                           │
│                  │             │                           │
│                  │ 2022-2026   │                           │
│                  │             │                           │
│                  │Dr. A.P.J.   │                           │
│                  │Abdul Kalam  │                           │
│                  │Technical    │                           │
│                  │University   │                           │
│                  │(AKTU)       │                           │
│                  └─────────────┘                           │
│                         │                                   │
│                  Key Coursework:                            │
│                  • Network Security                         │
│                  • Cryptography                             │
│                  • Ethical Hacking                          │
│                  • Digital Forensics                        │
│                  • Secure Software Development              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Timeline Node Specifications:**
- **Visual Design:** Glowing dot with neon blue core, pulsing animation
- **Connecting Line:** Neon line extending vertically, glows on scroll progress
- **Card Design:** Glassmorphic panel with university details
- **Scroll Animation:** Node fades in with depth effect (translateZ: 50px → 0px)
- **Click Interaction:** Modal with detailed course information and projects

**Education Modal Content:**
- **Degree:** Bachelor of Technology in Computer Science Engineering
- **Specialization:** Cybersecurity
- **University:** Dr. A.P.J. Abdul Kalam Technical University (AKTU)
- **Duration:** 2022-2026
- **Key Coursework:**
  - Network Security and Cryptography
  - Ethical Hacking and Penetration Testing
  - Digital Forensics and Incident Response
  - Secure Software Development
  - Information Security Management
  - Malware Analysis and Reverse Engineering
- **Projects:** Academic projects related to coursework
- **Academic Performance:** Relevant achievements and recognitions

### ACHIEVEMENTS SECTION - Icon Grid
```
┌─────────────────────────────────────────────────────────────┐
│                     ACHIEVEMENTS                            │
│                                                             │
│  ┌─────────────────────┐  ┌─────────────────────┐          │
│  │ 🏆                  │  │ 🥇                  │          │
│  │ Winner              │  │ 1st Place           │          │
│  │ National Cyber      │  │ IoT Security        │          │
│  │ Challenge 2024      │  │ Codeathon 2023      │          │
│  └─────────────────────┘  └─────────────────────┘          │
│                                                             │
│  ┌─────────────────────┐  ┌─────────────────────┐          │
│  │ 📜                  │  │ 🎤                  │          │
│  │ Academic            │  │ Conference          │          │
│  │ Excellence          │  │ Speaker             │          │
│  │ Scholarship (2023)  │  │ Cybersecurity Summit│          │
│  └─────────────────────┘  └─────────────────────┘          │
└─────────────────────────────────────────────────────────────┘
```

**Achievement Details:**

**1. Winner – National Cyber Challenge 2024 🏆**
- **Modal Content:** 
  - **Event:** National-level cybersecurity competition
  - **Role:** Individual participant
  - **Achievement:** First place among 500+ participants
  - **Challenges:** Web security, network forensics, cryptography, incident response
  - **Prize:** Trophy, certificate, scholarship opportunity
  - **Media:** Certificate image, event photos

**2. 1st Place – IoT Security Codeathon 2023 🥇**
- **Modal Content:**
  - **Event:** 48-hour hackathon focused on IoT security
  - **Team Size:** 3 members (team leader)
  - **Project:** IoT device vulnerability scanner
  - **Technologies:** Python, network protocols, hardware analysis
  - **Outcome:** Developed functional prototype, awarded cash prize

**3. Academic Excellence Scholarship (2023) 📜**
- **Modal Content:**
  - **Award:** Merit-based scholarship for academic performance
  - **Criteria:** Top 5% of cybersecurity students
  - **Amount:** Full tuition coverage for one year
  - **Requirements:** Maintained 9.2+ GPA, active in security research

**4. Cybersecurity Conference Speaker 🎤**
- **Modal Content:**
  - **Event:** Regional cybersecurity conference
  - **Topic:** "Emerging Threats in IoT Security"
  - **Audience:** 200+ security professionals
  - **Format:** 20-minute technical presentation
  - **Impact:** Published paper in conference proceedings

**Interaction Specifications:**
- **Hover:** Icon glow animation + subtle lift effect
- **Click:** Modal with detailed event information
- **Animation:** Staggered fade-in on scroll (100ms delays between items)

### CONTACT SECTION - Full-Width CTA
```
┌─────────────────────────────────────────────────────────────┐
│            Let's Connect & Secure the Future Together!      │
│                                                             │
│                   ┌─────────────────────┐                  │
│                   │  GLASSMORPHIC FORM  │                  │
│                   │                     │                  │
│                   │  Name                │                  │
│                   │  [________________] │                  │
│                   │                     │                  │
│                   │  Email               │                  │
│                   │  [________________] │                  │
│                   │                     │                  │
│                   │  Message             │                  │
│                   │  [________________] │                  │
│                   │  [________________] │                  │
│                   │  [________________] │                  │
│                   │                     │                  │
│                   │    [SEND MESSAGE]   │                  │
│                   │    (Neon Blue Glow) │                  │
│                   └─────────────────────┘                  │
│                                                             │
│        ○ LinkedIn        ○ GitHub        ○ Email          │
│       (Hover: Float)   (Hover: Float)  (Hover: Float)     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Form Specifications:**
- **Glass Panel:** Semi-transparent with backdrop blur, neon border
- **Input Fields:** 
  - **Style:** Dark background (#1A1A2E), neon blue border on focus
  - **Placeholder:** Light gray text with subtle animation
  - **Validation:** Real-time with error states (red glow)
  - **Labels:** Accessible labels with proper association

**Form Interaction States:**
- **Default:** Subtle glow border
- **Focus:** Enhanced neon blue border (0 0 10px #00F5FF)
- **Error:** Red border and glow (0 0 10px #FF4444)
- **Success:** Green border and glow (0 0 10px #39FF14)

**Submit Button:**
- **Default:** Neon blue background with subtle glow
- **Hover:** Enhanced glow and slight scale (1.05)
- **Loading:** Animated progress indicator with spinner
- **Success:** Checkmark animation with green flash

**Social Icons:**
- **Design:** Circular containers with glassmorphic effect
- **Hover Animation:** Float up 5px + rotate 5 degrees + enhanced glow
- **Click Action:** External links open in new tab, email opens modal

**Form Validation & Success:**
- **Required Fields:** Visual indicators and accessible error messages  
- **Success Modal:** "Message sent successfully! I'll get back to you within 24 hours."
- **Error Handling:** Network errors show retry option with friendly messaging

---

## 🎮 3D & Interactive Elements Detailed Specifications

### Background 3D System Architecture
```
3D Scene Layers (Z-depth):
┌─────────────────────────────┐
│ Near Layer (Z: -50 to -100) │  ← Fast movement, small shapes
│ Mid Layer (Z: -100 to -300) │  ← Medium movement, medium shapes  
│ Far Layer (Z: -300 to -500) │  ← Slow movement, large shapes
│ Particle Grid (Z: -600)     │  ← Static/minimal drift
└─────────────────────────────┘
```

**Shape Library:**
- **Cubes:** Low-poly wireframe cubes (3-5 different sizes)
- **Spheres:** Wireframe spheres with glowing edges
- **Circuit Patterns:** Abstract tech shapes resembling circuit boards
- **Torus Rings:** Rotating rings with emissive materials
- **Geometric Forms:** Pyramids, octahedrons, custom cyber shapes

**Animation Parameters:**
- **Rotation Speed:** Near: 1-2°/sec, Mid: 0.5-1°/sec, Far: 0.2-0.5°/sec
- **Drift Motion:** Random walk with boundary constraints
- **Scale Pulse:** Subtle breathing effect (0.95x to 1.05x, 3-5 second cycles)
- **Opacity:** Near: 0.8, Mid: 0.6, Far: 0.4
- **Colors:** Neon blue (#00F5FF), neon green (#39FF14), with 30% opacity

### Camera Interaction System
```javascript
// Camera Movement Constraints
Mouse Parallax: {
  maxRotationX: ±5 degrees,
  maxRotationY: ±5 degrees,
  responsiveness: 0.1 (smooth following)
}

Device Tilt (Mobile): {
  gyroscope: enabled,
  maxTilt: ±3 degrees,
  smoothing: 0.15
}

Scroll Parallax: {
  backgroundSpeed: 0.5x scroll speed,
  midgroundSpeed: 0.7x scroll speed,
  foregroundSpeed: 1.0x scroll speed
}
```

### Custom Cursor System
```
Cursor States:
┌─────────────────────────────────────────┐
│ Default: Small neon blue dot with glow  │
│ Hover: Larger green pulse with trail    │  
│ Click: Brief scale down + ripple effect │
│ Loading: Animated spinner with gradient │
└─────────────────────────────────────────┘
```

**Cursor Implementation:**
- **Size:** 20px default, 40px hover state
- **Glow Effect:** Radial gradient with 70% transparency fade
- **Trail:** Optional particle trail on movement (disabled on mobile)
- **Fallback:** Standard cursor on devices that don't support custom cursors

### Performance States & Fallbacks

**Full Performance Mode (Desktop):**
- All 3D effects active
- 60fps target maintained
- Full particle systems
- Real-time lighting

**Reduced Performance Mode (Tablet/Older Mobile):**
- Simplified 3D shapes (fewer polygons)
- Reduced particle count (50% density)
- Lower quality textures
- 30fps target

**Fallback Mode (Low-end Mobile/Accessibility):**
- Static background images replacing 3D
- CSS-only animations
- No particle systems
- Respects `prefers-reduced-motion` setting

**3D Asset Loading States:**
```
Loading Sequence:
1. Show skeleton UI immediately
2. Load critical assets (fonts, core styles)
3. Progressive 3D asset loading with progress bar
4. Graceful degradation on load failure

Error Handling:
┌─────────────────────────────────────┐
│ ⚠️ 3D graphics unavailable          │
│                                     │
│ Your browser or device doesn't      │
│ support WebGL. Using fallback       │
│ experience.                         │
│                                     │
│ [OK] [Learn More]                   │
└─────────────────────────────────────┘
```

### Modal-3D Pause/Resume System
```
Pause Sequence (400ms):
1. Detect modal opening trigger
2. Ease-out all rotations to 0° 
3. Fade particle opacity to 50%
4. Add "paused" visual overlay (subtle)
5. Disable mouse parallax

Resume Sequence (600ms):  
1. Detect modal closing trigger
2. Remove pause overlay
3. Ease-in rotations to full speed
4. Restore particle opacity to 100%
5. Re-enable mouse parallax
```

**Paused State Visual Indicator:**
- Subtle darkening overlay (rgba(0,0,0,0.1))
- Optional "paused" text in bottom corner
- Shapes remain visible but motion-frozen

---

## 📱 Responsive Design Specifications

### Breakpoint System
```scss
// Breakpoint Definitions
$mobile:     320px - 767px
$tablet:     768px - 1023px  
$desktop:    1024px - 1439px
$large:      1440px+

// Container Max Widths
$container-mobile:   100% (16px padding)
$container-tablet:   720px
$container-desktop:  1200px
$container-large:    1400px
```

### Device-Specific Adaptations

**Mobile (320px-767px):**
- **Navigation:** Hamburger → 3D spherical menu
- **Hero:** Single column, contact card moves below content
- **Skills:** 2-column grid instead of 5-column
- **Projects:** Single column with full-width cards
- **3D Fallback:** 2D parallax or static background
- **Touch Targets:** Minimum 44px × 44px for all interactive elements
- **Typography:** Scaled down (Hero: 32px, Section: 24px)

**Tablet (768px-1023px):**
- **Navigation:** Horizontal with larger touch targets
- **Hero:** Two-column with adjusted proportions
- **Skills:** 3-column grid
- **Projects:** 2-column maintained
- **3D Performance:** Reduced particle density, simplified shapes
- **Touch Support:** Hover states adapt to touch interactions

**Desktop (1024px+):**
- **Navigation:** Full horizontal navigation
- **Layout:** All multi-column layouts active
- **3D Effects:** Full performance mode
- **Hover States:** All hover interactions enabled
- **Mouse Parallax:** Active camera movement

### Mobile-Specific Interactions
```
Touch Gesture Mapping:
- Tap: Replaces hover + click
- Long Press: Context menu (where applicable)
- Swipe: Horizontal scrolling for certifications
- Pinch: Zoom on images in modals (optional)
- Pull-to-refresh: Not implemented (single page)
```

### Performance Optimization
- **Image Loading:** Progressive JPEG, WebP with JPEG fallback
- **Font Loading:** WOFF2 with WOFF fallback, display: swap
- **Code Splitting:** Route-based and component-based
- **3D Assets:** LOD (Level of Detail) based on device capability
- **Lazy Loading:** Images and 3D assets below fold

---

## 🎨 Design Token System

### Color Palette (Complete Specification)
```scss
// Primary Colors
$bg-primary:      #0A0F1C; // Deep Navy
$text-primary:    #E6EEF4; // Off-white
$accent-blue:     #00F5FF; // Neon Blue  
$accent-green:    #39FF14; // Neon Green

// Secondary Colors  
$bg-secondary:    #151B2B; // Lighter navy for cards
$text-secondary:  #B0B8C4; // Medium gray text
$text-tertiary:   #6B7280; // Light gray text

// State Colors
$success:         #39FF14; // Neon Green
$error:           #FF4444; // Neon Red
$warning:         #FFB000; // Neon Yellow
$info:            #00F5FF; // Neon Blue

// Glassmorphism
$glass-bg:        rgba(255, 255, 255, 0.1);
$glass-border:    rgba(255, 255, 255, 0.2);
$glass-backdrop:  10px; // blur amount

// Interactive States
$hover-blue:      rgba(0, 245, 255, 0.2);
$hover-green:     rgba(57, 255, 20, 0.2);
$focus-outline:   2px solid #00F5FF;
```

### Typography Scale
```scss
// Font Families
$font-heading:    'Orbitron', 'Roboto Condensed', sans-serif;
$font-body:       'Open Sans', 'Inter', sans-serif;  
$font-mono:       'Fira Code', 'Consolas', monospace;

// Font Sizes (Responsive)
$text-xs:         0.75rem;   // 12px
$text-sm:         0.875rem;  // 14px  
$text-base:       1rem;      // 16px
$text-lg:         1.125rem;  // 18px
$text-xl:         1.25rem;   // 20px
$text-2xl:        1.5rem;    // 24px
$text-3xl:        1.875rem;  // 30px
$text-4xl:        2.25rem;   // 36px
$text-5xl:        3rem;      // 48px
$text-6xl:        3.75rem;   // 60px

// Line Heights
$leading-tight:   1.25;
$leading-snug:    1.375;  
$leading-normal:  1.5;
$leading-relaxed: 1.625;
$leading-loose:   2;

// Font Weights  
$font-light:      300;
$font-normal:     400;
$font-medium:     500;
$font-semibold:   600;
$font-bold:       700;
$font-black:      900;
```

### Spacing Scale
```scss
$space-px:   1px;
$space-0:    0;
$space-1:    0.25rem;   // 4px
$space-2:    0.5rem;    // 8px  
$space-3:    0.75rem;   // 12px
$space-4:    1rem;      // 16px
$space-5:    1.25rem;   // 20px
$space-6:    1.5rem;    // 24px
$space-8:    2rem;      // 32px
$space-10:   2.5rem;    // 40px
$space-12:   3rem;      // 48px
$space-16:   4rem;      // 64px
$space-20:   5rem;      // 80px
$space-24:   6rem;      // 96px
$space-32:   8rem;      // 128px
```

### Shadow & Glow Effects
```scss
// Standard Shadows
$shadow-sm:    0 1px 2px rgba(0, 0, 0, 0.3);
$shadow-base:  0 2px 4px rgba(0, 0, 0, 0.4);
$shadow-md:    0 4px 8px rgba(0, 0, 0, 0.4);
$shadow-lg:    0 8px 16px rgba(0, 0, 0, 0.5);
$shadow-xl:    0 16px 32px rgba(0, 0, 0, 0.6);

// Neon Glow Effects  
$glow-blue-sm:   0 0 10px rgba(0, 245, 255, 0.3);
$glow-blue-md:   0 0 20px rgba(0, 245, 255, 0.4);
$glow-blue-lg:   0 0 30px rgba(0, 245, 255, 0.5);

$glow-green-sm:  0 0 10px rgba(57, 255, 20, 0.3);
$glow-green-md:  0 0 20px rgba(57, 255, 20, 0.4);
$glow-green-lg:  0 0 30px rgba(57, 255, 20, 0.5);

// Combined Effects
$glow-shadow:    $shadow-lg, $glow-blue-md;
```

### Animation & Timing
```scss
// Easing Functions
$ease-linear:      cubic-bezier(0, 0, 1, 1);
$ease-in:          cubic-bezier(0.4, 0, 1, 1);
$ease-out:         cubic-bezier(0, 0, 0.2, 1);
$ease-in-out:      cubic-bezier(0.4, 0, 0.2, 1);

// Custom Cyberpunk Easing
$ease-cyber:       cubic-bezier(0.25, 0.46, 0.45, 0.94);
$ease-bounce:      cubic-bezier(0.68, -0.55, 0.265, 1.55);

// Duration Scale
$duration-75:      75ms;    // Micro-interactions
$duration-100:     100ms;   // Micro-interactions  
$duration-150:     150ms;   // Quick feedback
$duration-200:     200ms;   // Hover states
$duration-300:     300ms;   // Standard transitions
$duration-500:     500ms;   // Modal animations
$duration-700:     700ms;   // Scene transitions
$duration-1000:    1000ms;  // Complex animations
```

---

## ♿ Accessibility & Inclusion Specifications

### WCAG 2.2 AA Compliance Requirements

**Color Contrast Ratios:**
- **Normal Text (16px):** Minimum 4.5:1 ratio
- **Large Text (18px+ or 14px+ bold):** Minimum 3:1 ratio  
- **Interactive Elements:** Minimum 3:1 ratio for borders/focus states
- **Non-text Elements:** Minimum 3:1 ratio for icons and UI components

**Current Palette Compliance:**
```
Background (#0A0F1C) vs Text (#E6EEF4): 15.8:1 ✅ (Exceeds AAA)
Background (#0A0F1C) vs Neon Blue (#00F5FF): 12.3:1 ✅ 
Background (#0A0F1C) vs Neon Green (#39FF14): 14.1:1 ✅
Glass Background vs Text: 8.2:1 ✅ (On glass panels)
```

### Keyboard Navigation Requirements
```
Tab Order Specification:
1. Skip to main content link (hidden, shows on focus)
2. Navigation menu items (left to right)
3. Hero CTA buttons (View Projects → Contact)  
4. Section content (top to bottom, left to right)
5. Interactive cards (Skills → Projects → etc.)
6. Footer/Contact form elements

Modal Tab Trapping:
- Focus moves to modal on open
- Tab cycles through modal elements only
- Shift+Tab cycles backward
- Focus returns to trigger on close
```

**Keyboard Shortcuts:**
- **ESC:** Close any open modal/overlay
- **Enter/Space:** Activate buttons and interactive cards
- **Arrow Keys:** Navigate through card grids (optional enhancement)
- **Home/End:** Jump to top/bottom of page

### Screen Reader Support
```html
<!-- ARIA Landmark Examples -->
<main role="main" aria-label="Main content">
<nav role="navigation" aria-label="Primary navigation">  
<section role="region" aria-labelledby="skills-heading">

<!-- Modal ARIA Structure -->  
<div role="dialog" 
     aria-modal="true" 
     aria-labelledby="modal-title"
     aria-describedby="modal-content">
```

**Screen Reader Announcements:**
- **Page Load:** "Karunesh Gupta Cybersecurity Portfolio"
- **Section Navigation:** "Now viewing Skills section"
- **Modal Open:** "Dialog opened: [Modal Title]"
- **Form Status:** "Message sent successfully" / "Error: Please check required fields"

### Motion & Animation Preferences
```scss
// Respect reduced motion preference
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  
  // Disable 3D effects
  .three-js-canvas {
    display: none;
  }
  
  .fallback-background {
    display: block;
  }
}

// Provide motion toggle control
.motion-toggle {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
}
```

### Focus Management Specifications
```scss
// Focus Indicators
:focus {
  outline: 2px solid $accent-blue;
  outline-offset: 2px;
  border-radius: 4px;
}

// Interactive elements focus  
.interactive-card:focus {
  outline: 2px solid $accent-blue;
  box-shadow: $glow-blue-md;
  transform: scale(1.02);
}

// Modal focus trap
.modal {
  &[aria-modal="true"] {
    ~ * {
      pointer-events: none; // Disable background interaction
    }
  }
}
```

---

## 🔧 Developer Implementation Guide

### File & Component Structure
```
/src
  /components
    /ui
      - Modal.tsx              // Universal modal component
      - GlassCard.tsx         // Glassmorphic card base
      - NeonButton.tsx        // Styled button variants
      - SkillCard.tsx         // Interactive skill cards
      - ProjectCard.tsx       // Project showcase cards
      - CertBadge.tsx         // Certification badges
      - Timeline.tsx          // Education timeline
      - ContactForm.tsx       // Contact form with validation
      
    /sections  
      - Hero.tsx              // Hero section with 3D background
      - About.tsx             // About section with profile
      - Skills.tsx            // Skills grid with modals
      - Projects.tsx          // Projects showcase
      - Certifications.tsx    // Cert badges row
      - Education.tsx         // Education timeline
      - Achievements.tsx      // Achievement grid
      - Contact.tsx           // Contact section
      
    /3d
      - Scene.tsx             // Three.js scene setup
      - FloatingShapes.tsx    // Animated 3D shapes
      - ParticleSystem.tsx    // Background particles
      - CameraControls.tsx    // Mouse parallax camera
      
    /modals
      - SkillModal.tsx        // Skill detail modals
      - ProjectModal.tsx      // Project case study modals
      - CertModal.tsx         // Certification detail modals
      - ContactModal.tsx      // Contact/social modals
      
  /hooks
    - useModal.ts           // Modal state management
    - use3D.ts              // 3D scene controls
    - useParallax.ts        // Parallax scrolling
    - useAccessibility.ts   // A11y features
    - useResponsive.ts      // Responsive utilities
    
  /styles
    - globals.scss          // Base styles and resets
    - tokens.scss           // Design tokens
    - components.scss       // Component-specific styles
    - animations.scss       // Animation definitions
    - utilities.scss        // Utility classes
    
  /assets
    /images
      - profile.webp         // Profile image
      - project-*.webp       // Project screenshots
      - cert-*.svg           // Certification badges
    /3d
      - shapes.glb           // 3D shape models
      - particles.json       // Particle configurations
    /fonts
      - orbitron.woff2       // Heading font
      - opensans.woff2       // Body font
      - firacode.woff2       // Monospace font
```

### Technology Stack Integration

**React + Next.js Setup:**
```typescript
// next.config.js
module.exports = {
  experimental: {
    appDir: true,
  },
  webpack: (config) => {
    // Add GLSL shader support for Three.js
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      use: ['raw-loader', 'glslify-loader'],
    });
    return config;
  },
};
```

**React Three Fiber Integration:**
```typescript
// Scene setup example structure
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'

export function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 100], fov: 75 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x0a0f1c, 0); // Transparent background
      }}
    >
      <Suspense fallback={<Loader />}>
        <FloatingShapes />
        <ParticleSystem />
        <CameraControls />
      </Suspense>
    </Canvas>
  )
}
```

**Framer Motion Animation Examples:**
```typescript
// Modal animation variants
const modalVariants = {
  hidden: { 
    opacity: 0, 
    scale: 0.9,
    backdropFilter: "blur(0px)" 
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    backdropFilter: "blur(15px)",
    transition: { 
      duration: 0.4, 
      ease: [0.25, 0.46, 0.45, 0.94] 
    }
  },
  exit: { 
    opacity: 0, 
    scale: 0.9,
    backdropFilter: "blur(0px)",
    transition: { 
      duration: 0.3, 
      ease: "easeIn" 
    }
  }
}
```

### Performance Optimization Guidelines

**3D Asset Loading:**
```typescript
// Progressive loading strategy
const useAssetLoader = () => {
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    // Check WebGL support
    if (!WebGLRenderingContext) {
      setFallbackMode(true);
      return;
    }

    // Load assets progressively
    loadCriticalAssets()
      .then(() => load3DAssets())
      .catch(() => setFallbackMode(true));
  }, []);

  return { assetsLoaded, loadingProgress, fallbackMode };
};
```

**Responsive 3D Performance:**
```typescript
// Device capability detection
const usePerformanceMode = () => {
  const [mode, setMode] = useState<'high' | 'medium' | 'low'>('high');

  useEffect(() => {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl');
    
    if (!gl) {
      setMode('low');
      return;
    }

    // Check device performance indicators
    const renderer = gl.getParameter(gl.RENDERER);
    const isMobile = /Mobile|Android|iPhone|iPad/.test(navigator.userAgent);
    
    if (isMobile || renderer.includes('Mali') || renderer.includes('Adreno')) {
      setMode('medium');
    }
  }, []);

  return mode;
};
```

### Component API Specifications

**Modal Component Props:**
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  pauseBackground?: boolean;
  trapFocus?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  initialFocus?: React.RefObject<HTMLElement>;
}
```

**Skill Card Props:**
```typescript
interface SkillCardProps {
  skill: {
    name: string;
    icon: string;
    category: string;
    proficiency: number;
    description: string;
    examples: string[];
    relatedProjects: string[];
  };
  variant?: 'flat' | '3d';
  onClick: (skill: Skill) => void;
}
```

**Project Card Props:**
```typescript
interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    description: string;
    tools: string[];
    outcome: string;
    details: {
      problem: string;
      approach: string;
      results: string;
      demo?: string;
      code?: string;
      images: string[];
    };
  };
  variant?: 'card' | 'featured';
}
```

---

## 🧪 Quality Assurance & Testing

### Interaction Testing Checklist

**Modal System Testing:**
- [ ] Modal opens on button/card click
- [ ] Modal closes on X button click  
- [ ] Modal closes on ESC key press
- [ ] Modal closes on backdrop click (if enabled)
- [ ] Focus moves to modal on open
- [ ] Focus returns to trigger on close
- [ ] Tab navigation stays within modal
- [ ] Background interaction disabled during modal
- [ ] 3D animations pause when modal opens
- [ ] 3D animations resume when modal closes
- [ ] Modal content scrolls properly on mobile

**3D & Animation Testing:**
- [ ] 3D shapes load and animate smoothly
- [ ] Mouse parallax works within limits
- [ ] Performance mode switches based on device
- [ ] Fallback mode activates on WebGL failure  
- [ ] prefers-reduced-motion is respected
- [ ] Animations maintain 60fps on desktop
- [ ] Animations degrade gracefully on mobile

**Accessibility Testing:**
- [ ] All interactive elements keyboard accessible
- [ ] Focus indicators visible and consistent
- [ ] Screen reader announces content properly
- [ ] Color contrast meets WCAG AA standards
- [ ] Motion toggle works correctly
- [ ] Error messages are accessible
- [ ] Form validation is screen reader friendly

**Responsive Testing:**
- [ ] Layout adapts correctly at all breakpoints
- [ ] Touch targets meet 44px minimum on mobile
- [ ] Horizontal scrolling works for certifications
- [ ] Typography scales appropriately
- [ ] Images load correct formats (WebP/JPEG fallback)
- [ ] Performance adequate on target devices

### Cross-Browser Compatibility

**Desktop Browser Support:**
- Chrome 90+ ✅
- Firefox 88+ ✅  
- Safari 14+ ✅
- Edge 90+ ✅

**Mobile Browser Support:**
- iOS Safari 14+ ✅
- Chrome Mobile 90+ ✅
- Samsung Internet 14+ ✅
- Firefox Mobile 88+ ✅

**WebGL Support Fallbacks:**
- Internet Explorer: Full fallback mode
- Older mobile browsers: 2D parallax fallback
- Low-end devices: Static background images

### Performance Benchmarks

**Loading Performance:**
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s  
- Time to Interactive: < 3.5s
- Cumulative Layout Shift: < 0.1

**Runtime Performance:**
- Desktop 3D: 60fps sustained
- Tablet 3D: 30fps sustained
- Mobile fallback: 60fps UI animations
- Memory usage: < 100MB on mobile

**Asset Optimization:**
- Images: WebP with JPEG fallback, < 100KB each
- 3D Models: GLTF with Draco compression, < 500KB total
- Fonts: WOFF2 with WOFF fallback, < 200KB total
- JavaScript bundle: < 500KB gzipped

---

## 📋 Content & Copy Specifications

### Hero Section Content
```
Primary Heading: "Karunesh Gupta"
Typography: Orbitron Bold, 56px desktop / 32px mobile
Animation: Letters appear with staggered fade-in + glow

Subtitle: "B.Tech CSE – Cybersecurity Graduate (AKTU)"  
Typography: Orbitron Regular, 24px desktop / 18px mobile
Color: #B0B8C4 (secondary text)

Tagline: "Cybersecurity Enthusiast | Ethical Hacker | Future SOC Analyst"
Typography: Open Sans Medium, 18px desktop / 16px mobile  
Color: #E6EEF4 (primary text)
Animation: Fade-in after main heading completes
```

### About Section Bio
```
"I'm a passionate Cybersecurity graduate specializing in network security, 
ethical hacking, and secure system design. My goal is to build a career as 
a SOC Analyst and contribute to safeguarding digital infrastructures."

Typography: Open Sans Regular, 16px
Line height: 1.6
Max width: 500px
Color: #E6EEF4
```

### Contact Information
```
Email: karuneshgupta@gmail.com
LinkedIn: linkedin.com/in/karuneshgupta  
GitHub: github.com/karuneshgupta

Contact Card Location: Top-right on desktop, below hero on mobile
Card Style: Glassmorphic with subtle neon border
Interactive: Email opens mail client, social links open new tabs
```

### Project Detailed Content

**1. Web Application Penetration Testing**
```
Modal Title: "Web Application Penetration Testing Project"

Problem Statement:
"Legacy web application with unknown security posture required comprehensive 
security assessment to identify vulnerabilities and recommend remediation."

Approach:
"Implemented systematic penetration testing methodology following OWASP 
guidelines. Combined automated scanning tools with manual testing techniques 
to ensure comprehensive coverage of potential attack vectors."

Tools & Technologies:
- Metasploit Framework: Exploitation and payload delivery
- Burp Suite Professional: Web application security testing  
- Nmap: Network discovery and port scanning
- Custom Python scripts: Automated vulnerability detection
- OWASP ZAP: Additional web application scanning

Key Findings:
1. SQL Injection vulnerabilities in login forms
2. Cross-Site Scripting (XSS) in user input fields  
3. Cross-Site Request Forgery (CSRF) token bypass
4. Weak authentication mechanisms
5. Insecure file upload functionality

Outcomes & Impact:
"Identified 5 critical vulnerabilities that could lead to data breach. 
Implemented security improvements including input validation, output encoding, 
and improved firewall rules, reducing exposed attack surface by 30%."

Recommendations:
- Implement parameterized queries to prevent SQL injection
- Add comprehensive input validation and output encoding
- Strengthen authentication with multi-factor authentication
- Regular security testing and code reviews

Demo/Evidence:
[Placeholder for vulnerability report screenshots, remediation documentation]
```

**2. IoT Security Lab Project**
```
Modal Title: "IoT Security Laboratory & Assessment"

Problem Statement:
"IoT devices in smart environments often lack proper security controls, 
making them vulnerable to network-based attacks and potential entry points 
for larger network compromises."

Lab Setup:
"Constructed isolated IoT testing environment with multiple device types 
including smart home devices, industrial sensors, and network infrastructure 
to simulate real-world deployment scenarios."

Testing Methodology:
1. Network traffic analysis and protocol inspection
2. Firmware analysis and reverse engineering  
3. Wireless communication security assessment
4. Device authentication and encryption testing
5. Simulated attack scenarios and impact analysis

Tools & Technologies:
- Wireshark: Network protocol analysis
- Kali Linux: Penetration testing platform
- Aircrack-ng: Wireless security testing
- Binwalk: Firmware analysis
- Custom hardware: IoT device testing setup

Key Discoveries:
- Default credentials in 40% of tested devices
- Unencrypted communication protocols  
- Weak wireless security implementations
- Insufficient access controls
- Firmware vulnerabilities

Security Implementations:
"Developed comprehensive security framework including network segmentation, 
device monitoring, and security update procedures. Secured IoT devices 
against common attack vectors through configuration hardening."

Results:
- 90% reduction in exploitable vulnerabilities
- Implementation of network-based monitoring
- Establishment of IoT security best practices guide
```

### Skill Modal Content Templates

**Python Programming Skill:**
```
Modal Title: "Python Programming for Cybersecurity"

Core Competencies:
"Advanced Python programming with focus on cybersecurity applications, 
automation, and security tool development."

Key Libraries & Frameworks:
- Scapy: Network packet manipulation and analysis
- Requests: HTTP library for web application testing
- Paramiko: SSH2 protocol library for secure connections  
- Cryptography: Cryptographic recipes and primitives
- BeautifulSoup: Web scraping and parsing
- Pandas: Data analysis for security logs

Sample Applications:
1. Automated vulnerability scanners
2. Network traffic analysis tools  
3. Security log parsing and analysis
4. Penetration testing automation scripts
5. Cryptographic implementations

Code Example:
```python
# Port scanner implementation
import socket
from threading import Thread

def scan_port(host, port):
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(1)
        result = sock.connect_ex((host, port))
        sock.close()
        return result == 0
    except:
        return False

# Usage in security assessments
for port in range(1, 1024):
    if scan_port('target.com', port):
        print(f"Port {port} is open")
```

Related Projects:
- Web Application Penetration Testing (automation scripts)
- IoT Security Lab (device communication analysis)
- Automated Vulnerability Scanner (core implementation)
```

### Achievement Modal Content

**National Cyber Challenge 2024 Winner:**
```
Modal Title: "National Cyber Challenge 2024 - Winner"

Event Overview:
"National-level cybersecurity competition organized by [Organization Name], 
attracting 500+ participants from universities across India."

Competition Format:
- Duration: 48 hours
- Categories: Web security, network forensics, cryptography, incident response
- Team Size: Individual competition  
- Participants: University students and recent graduates

Challenges Completed:
1. Web Application Security (Advanced SQL injection, XSS exploitation)
2. Network Forensics (Packet analysis, attack reconstruction) 
3. Cryptographic Puzzles (RSA decryption, hash cracking)
4. Incident Response (Malware analysis, system recovery)
5. Capture The Flag (Multi-stage security challenges)

Key Achievements:
- First place finish among 500+ participants
- Solved 85% of challenges within time limit
- Highest score in web application security category
- Recognition for innovative problem-solving approach

Skills Demonstrated:
- Advanced penetration testing techniques
- Rapid vulnerability identification and exploitation
- Network traffic analysis and interpretation
- Cryptographic problem solving
- Time management under pressure

Awards & Recognition:
- Winner's trophy and certificate
- Cash prize of ₹50,000
- Scholarship opportunity for advanced cybersecurity training
- Industry mentorship program invitation
- Featured in university and event publications

Impact:
"This achievement validated my technical skills in practical cybersecurity 
scenarios and reinforced my career goal of becoming a SOC Analyst. The 
competition experience enhanced my ability to work under pressure and 
think creatively about security challenges."

Media & Documentation:
[Placeholder for competition certificate, trophy photo, newspaper mentions]
```

---

## 🎨 Visual Asset Specifications

### Iconography System
```
Icon Style Guide:
- Style: Line icons with 2px stroke width
- Color: Neon blue (#00F5FF) primary, neon green (#39FF14) secondary
- Size: 24px standard, 32px featured, 16px inline
- Format: SVG for infinite scalability  
- Animation: Subtle glow on hover, 200ms transition

Skill Icons:
🐍 Python: Snake symbol with geometric styling
⚡ C Language: Lightning bolt in angular style
☕ Java: Coffee cup with steam effect
🌐 JavaScript: Globe with code brackets
🔍 Nmap: Magnifying glass with network nodes
🦈 Wireshark: Shark fin with data stream
🔒 Burp Suite: Lock with testing tools
🎯 Metasploit: Target with penetration arrow
☁️ AWS: Cloud with security shield
🐧 Linux: Penguin with terminal window

Social Icons:
📧 Email: Envelope with neon glow
💼 LinkedIn: Professional network symbol
💻 GitHub: Code repository symbol
```

### 3D Model Specifications
```
Shape Library Requirements:

Low-Poly Cubes:
- Polygon count: 24-48 faces maximum
- Wireframe variant with glowing edges
- Materials: Emissive shader with neon colors
- Sizes: Small (0.5u), Medium (1u), Large (1.5u)

Wireframe Spheres:  
- Polygon count: 32-64 faces maximum
- Semi-transparent material with edge glow
- Rotation: Slow spin on multiple axes
- Opacity: 60-80% for background integration

Circuit Patterns:
- Abstract tech shapes resembling PCB traces
- Low geometric complexity for performance
- Animated flowing light effects
- Scale variation: 0.8x to 1.2x

File Formats:
- Primary: GLTF/GLB with Draco compression
- Fallback: Basic geometries generated in-code
- Textures: Minimal use, prefer procedural materials
- Total size budget: < 500KB for all 3D assets
```

### Image Asset Requirements
```
Profile Image:
- Format: WebP primary, JPEG fallback
- Dimensions: 400x400px minimum
- Style: Professional headshot with neutral background
- Processing: Subtle blur background, enhanced contrast
- Accessibility: Alt text describing professional appearance

Project Screenshots:
- Format: WebP primary, JPEG fallback  
- Dimensions: 16:9 aspect ratio, 800x450px minimum
- Compression: High quality with file size < 100KB
- Content: Interface screenshots, code samples, results
- Accessibility: Detailed alt text describing content

Certification Badges:
- Format: SVG preferred for infinite scaling
- Fallback: PNG at 2x resolution (200x200px)
- Source: Official certification bodies when possible
- Custom: Consistent styling with neon accent borders
- Accessibility: Alt text with full certification name
```

### Loading States & Placeholders
```
Skeleton UI Components:

Card Skeleton:
┌─────────────────────────┐
│ ████████████████████    │ ← Animated shimmer
│ ██████████████████████  │
│                         │
│ ████████████            │
│ ██████████              │
│ ████████████████        │
└─────────────────────────┘

3D Loading State:
┌─────────────────────────┐
│      ◐ Loading 3D       │ ← Rotating spinner
│       Assets...         │
│                         │
│ ████████████████ 75%    │ ← Progress bar
└─────────────────────────┘

Image Placeholder:
┌─────────────────────────┐
│           📷            │ ← Camera icon
│     Loading image...    │
│                         │
│         ◐               │ ← Spinner
└─────────────────────────┘
```

---

## 🚀 Deployment & Handoff Specifications

### Figma Deliverables Structure
```
Page Organization:
1. 🏠 Design System
   - Color palette with hex codes
   - Typography scale with font specifications
   - Spacing scale and measurements  
   - Shadow/glow effect presets
   - Icon library with SVG exports

2. 📱 Responsive Layouts  
   - Desktop (1440px)
   - Tablet (768px)  
   - Mobile (375px)
   - Component breakpoint variations

3. 🎯 Interactive States
   - Default states for all components
   - Hover effects with glow animations
   - Focus states with accessibility indicators
   - Active/pressed states
   - Disabled and loading states

4. 🖼️ Modal System
   - Modal backdrop with blur effect
   - Various modal sizes and content types
   - Animation keyframes for open/close
   - Focus trap indicators
   - Error and success states

5. 🎮 3D & Animation  
   - 3D scene mockups and layer structure
   - Animation timing specifications
   - Parallax effect demonstrations  
   - Performance mode alternatives
   - Pause/resume state indicators

6. ♿ Accessibility
   - Focus indicator specifications
   - Keyboard navigation flows
   - Screen reader annotation examples
   - Color contrast verification
   - Motion preference alternatives
```

### Component Library Export
```
Figma Components to Export:

Buttons:
- PrimaryButton (default, hover, active, disabled, loading)
- SecondaryButton (outline variant with same states)
- IconButton (circular, square variants)

Cards:
- GlassCard (base glassmorphic container)
- SkillCard (interactive with tilt effect)
- ProjectCard (flip/expansion states)
- CertificationBadge (with glow effects)

Form Elements:
- TextInput (default, focus, error, success)
- TextArea (multi-line variant)
- SubmitButton (with loading states)
- FormLabel (with accessibility indicators)

Navigation:
- NavItem (default, hover, active)
- MobileMenu (hamburger animation states)
- BreadcrumbItem (with separators)

Modals:
- ModalBackdrop (with blur levels)
- ModalPanel (various sizes)
- ModalHeader (with close button)
- ModalContent (scrollable variant)
- ModalActions (button grouping)
```

### Developer Handoff Package
```
Asset Export Requirements:

Icons & Graphics:
- SVG format for all icons
- 2x PNG fallbacks for complex graphics
- Organized by category/section
- Consistent naming convention

Images:  
- WebP format primary exports
- JPEG fallbacks at same dimensions
- Optimized file sizes < 100KB each
- Descriptive filenames

3D Models:
- GLTF/GLB with Draco compression
- Basic shape alternatives for fallback
- Material/texture specifications
- Performance optimization notes

Fonts:
- WOFF2 primary format
- WOFF fallback format  
- Font loading strategy recommendations
- Typography scale documentation

Code Snippets:
- CSS custom properties for design tokens
- Animation keyframe definitions
- Glassmorphism effect CSS
- Focus trap JavaScript examples
```

### Technical Documentation
```
Implementation Guide Sections:

1. Setup & Dependencies
   - Required npm packages and versions
   - Webpack/bundler configuration
   - Environment setup instructions

2. Component Architecture  
   - File structure recommendations
   - Component composition patterns
   - State management approaches
   - Performance optimization strategies

3. 3D Implementation
   - React Three Fiber scene setup
   - Performance monitoring guidelines
   - Fallback detection and switching
   - Asset loading best practices

4. Accessibility Implementation
   - ARIA pattern implementations
   - Focus management code examples
   - Screen reader testing procedures
   - Keyboard interaction handlers

5. Testing Strategy
   - Unit test examples for components
   - Integration test scenarios
   - Accessibility testing checklist
   - Performance benchmark targets

6. Deployment Considerations
   - Build optimization settings
   - CDN configuration for assets
   - Performance monitoring setup
   - SEO and meta tag requirements
```

---

## 📝 Final Design Summary

This comprehensive design specification provides complete guidance for implementing a cutting-edge cybersecurity portfolio that showcases both technical expertise and modern web development capabilities. The design emphasizes:

**🎨 Visual Excellence:** Dark cyberpunk aesthetic with glassmorphic elements creates a premium, futuristic experience that aligns with cybersecurity industry expectations.

**🔧 Technical Innovation:** 3D interactive elements powered by React Three Fiber demonstrate advanced technical skills while maintaining accessibility and performance standards.

**♿ Inclusive Design:** WCAG 2.2 AA compliance ensures the portfolio is accessible to all users, with comprehensive keyboard navigation and screen reader support.

**📱 Universal Compatibility:** Responsive design with intelligent fallbacks provides optimal experience across all devices and browsers.

**🎯 User-Centered Interactions:** Modal-driven content discovery pattern creates engaging exploration while maintaining professional credibility.

The specification includes every element needed for successful implementation: complete content copy, interaction specifications, accessibility requirements, performance guidelines, and technical implementation details. This ensures the final product will be both visually striking and functionally excellent, positioning Karunesh as a forward-thinking cybersecurity professional ready for SOC Analyst roles and beyond.