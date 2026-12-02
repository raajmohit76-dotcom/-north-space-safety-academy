// ================================================================
// NORTH SPACE SAFETY ACADEMY — MAIN SCRIPT
// ================================================================

// ---------- MOBILE NAV MENU ----------
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu) navMenu.classList.remove('active');
  });
});

// ---------- ACTIVE NAV ON SCROLL ----------
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

// ---------- COURSE ENROLL BUTTONS ----------
const courseButtons = document.querySelectorAll('.course-btn');
const courseSelect = document.getElementById('courseSelect');

courseButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const courseName = btn.getAttribute('data-course');
    if (courseSelect) courseSelect.value = courseName;
    document.getElementById('admission').scrollIntoView({ behavior: 'smooth' });
  });
});

// ================================================================
// ADMISSION FORM → WHATSAPP
// ================================================================
const admissionForm = document.getElementById('admissionForm');

if (admissionForm) {
  admissionForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get submit button
    const submitBtn = admissionForm.querySelector('.btn-submit');
    const originalBtnHTML = submitBtn.innerHTML;

    // Collect values
    const fullName     = document.getElementById('fullName').value.trim();
    const fatherName   = document.getElementById('fatherName').value.trim();
    const mobile       = document.getElementById('mobile').value.trim();
    const whatsapp     = document.getElementById('whatsapp').value.trim();
    const email        = document.getElementById('email').value.trim();
    const qualification= document.getElementById('qualification').value.trim();
    const address      = document.getElementById('address').value.trim();
    const course       = document.getElementById('courseSelect').value;
    const classModeEl  = document.querySelector('input[name="classMode"]:checked');

    // ---- VALIDATION ----
    if (!fullName || !fatherName || !mobile || !whatsapp || !email ||
        !qualification || !address || !course || !classModeEl) {
      alert('⚠️ Please fill all required fields and select Class Mode.');
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      alert('⚠️ Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('⚠️ Please enter a valid email address.');
      return;
    }

    const classMode = classModeEl.value;

    // ---- BUILD WHATSAPP MESSAGE ----
    const message =
`*NEW ADMISSION APPLICATION*
━━━━━━━━━━━━━━━━━━━━
*NORTH SPACE SAFETY PROFESSIONAL ACADEMY PVT. LTD.*

👤 *Student Name:* ${fullName}
👨 *Father's Name:* ${fatherName}
📱 *Mobile:* ${mobile}
💬 *WhatsApp:* ${whatsapp}
✉️ *Email:* ${email}
🎓 *Qualification:* ${qualification}
🏠 *Address:* ${address}
📚 *Course Selected:* ${course}
💻 *Class Mode:* ${classMode}
━━━━━━━━━━━━━━━━━━━━
_Please process this admission application._
*Safety Today… A Better Tomorrow…*`;

    // ---- WHATSAPP URL ----
    const phoneNumber = '919142376039';
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = 'https://wa.me/' + phoneNumber + '?text=' + encodedMessage;

    // ---- SHOW FEEDBACK ON BUTTON ----
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening WhatsApp...';
    submitBtn.disabled = true;

    // ---- OPEN WHATSAPP ----
    // Try window.open first; if blocked, fallback to location
 // ---- OPEN WHATSAPP (iPhone + Android + Desktop compatible) ----
    // iPhone Safari window.open block karta hai — direct location use karo
    
    // Detect iPhone / iPad / iPod
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || 
                  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    
    if (isIOS) {
      // iPhone/iPad: same tab me redirect (Safari WhatsApp app khol dega)
      window.location.href = whatsappURL;
    } else {
      // Android / Desktop: new tab try karo, block ho toh same tab
      const newWindow = window.open(whatsappURL, '_blank');
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        window.location.href = whatsappURL;
      }
    

    // ---- RESET BUTTON + FORM AFTER 3 SEC ----
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Application Sent!';
      setTimeout(() => {
        submitBtn.innerHTML = originalBtnHTML;
        submitBtn.disabled = false;
        admissionForm.reset();
      }, 2000);
    }, 1500);
  });
}

// ---------- GOOGLE DRIVE LINK CHECK ----------
const studyBtn = document.querySelector('.btn-study');
if (studyBtn) {
  studyBtn.addEventListener('click', function (e) {
    if (this.getAttribute('href') === 'GOOGLE_DRIVE_LINK_HERE') {
      e.preventDefault();
      alert('📚 Study material link will be updated soon.\n\nPlease contact the academy directly:\nWhatsApp: +91-9142376039');
    }
  });
}
