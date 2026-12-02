// ==================== MOBILE NAVIGATION TOGGLE ====================
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// ==================== ACTIVE NAV LINK ON SCROLL ====================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ==================== COURSE ENROLL BUTTONS → SCROLL + PRE-SELECT COURSE ====================
const courseButtons = document.querySelectorAll('.course-btn');
const courseSelect = document.getElementById('courseSelect');

courseButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const courseName = btn.getAttribute('data-course');
    if (courseSelect) {
      courseSelect.value = courseName;
    }
    document.getElementById('admission').scrollIntoView({ behavior: 'smooth' });
  });
});

// ==================== ADMISSION FORM → WHATSAPP ====================
const admissionForm = document.getElementById('admissionForm');

admissionForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // ---- Collect all form values ----
  const fullName = document.getElementById('fullName').value.trim();
  const fatherName = document.getElementById('fatherName').value.trim();
  const mobile = document.getElementById('mobile').value.trim();
  const whatsapp = document.getElementById('whatsapp').value.trim();
  const email = document.getElementById('email').value.trim();
  const qualification = document.getElementById('qualification').value.trim();
  const address = document.getElementById('address').value.trim();
  const course = document.getElementById('courseSelect').value;
  const classModeInput = document.querySelector('input[name="classMode"]:checked');

  // ---- Validation ----
  if (!fullName || !fatherName || !mobile || !whatsapp || !email || !qualification || !address || !course) {
    alert('Please fill in all required fields.');
    return;
  }

  if (!/^[0-9]{10}$/.test(mobile)) {
    alert('Please enter a valid 10-digit mobile number.');
    return;
  }

  if (!classModeInput) {
    alert('Please select a Class Mode (Online / Offline).');
    return;
  }

  const classMode = classModeInput.value;

  // ---- Build professional WhatsApp message ----
  const message = 
`*NEW ADMISSION APPLICATION*
━━━━━━━━━━━━━━━━━━━━
*North Space Safety Professional Academy Pvt. Ltd.*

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
*Please process this admission application.*
Safety Today… A Better Tomorrow…`;

  // ---- Encode and open WhatsApp ----
  const phoneNumber = '919142376039'; // +91-9142376039 without + and spaces
  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  window.open(whatsappURL, '_blank');
  // Success feedback
  const submitBtn = document.querySelector('.btn-submit');
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Opening WhatsApp...';
  submitBtn.disabled = true;
  
  setTimeout(() => {
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    admissionForm.reset();
  }, 3000);

  // Optional: reset form after sending
  // admissionForm.reset();
});
