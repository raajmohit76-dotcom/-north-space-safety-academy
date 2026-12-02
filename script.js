// ================================================================
// NORTH SPACE SAFETY ACADEMY — FINAL WORKING SCRIPT
// iPhone + Android + Desktop Compatible
// ================================================================
window.onerror = function(msg, url, line) {
  alert('❌ ERROR: ' + msg + '\nLine: ' + line);
};
// ---------- MOBILE NAV ----------
var hamburger = document.getElementById('hamburger');
var navMenu = document.querySelector('.nav-menu');
var navLinks = document.querySelectorAll('.nav-link');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', function () {
    navMenu.classList.toggle('active');
  });
}

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    if (navMenu) navMenu.classList.remove('active');
  });
});

// ---------- COURSE BUTTONS ----------
var courseButtons = document.querySelectorAll('.course-btn');
var courseSelect = document.getElementById('courseSelect');

courseButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    var courseName = btn.getAttribute('data-course');
    if (courseSelect) courseSelect.value = courseName;
    var adm = document.getElementById('admission');
    if (adm) adm.scrollIntoView({ behavior: 'smooth' });
  });
});

// ================================================================
// ADMISSION FORM SUBMIT → WHATSAPP (iPhone Safe)
// ================================================================
document.addEventListener('DOMContentLoaded', function () {

  var form = document.getElementById('admissionForm');
  if (!form) {
    alert('ERROR: Form not found in index.html');
    return;
  }

  form.addEventListener('submit', function (e) {
    // Step 1: Page reload STOP
    e.preventDefault();
    e.stopPropagation();

    // Step 2: Values collect karo
    var fullName      = (document.getElementById('fullName') || {}).value || '';
    var fatherName    = (document.getElementById('fatherName') || {}).value || '';
    var mobile        = (document.getElementById('mobile') || {}).value || '';
    var whatsapp      = (document.getElementById('whatsapp') || {}).value || '';
    var email         = (document.getElementById('email') || {}).value || '';
    var qualification = (document.getElementById('qualification') || {}).value || '';
    var address       = (document.getElementById('address') || {}).value || '';
    var course        = (document.getElementById('courseSelect') || {}).value || '';
    var classModeEl   = document.querySelector('input[name="classMode"]:checked');

    fullName      = fullName.trim();
    fatherName    = fatherName.trim();
    mobile        = mobile.trim();
    whatsapp      = whatsapp.trim();
    email         = email.trim();
    qualification = qualification.trim();
    address       = address.trim();

    // Step 3: Validation
    if (!fullName || !fatherName || !mobile || !whatsapp || !email || !qualification || !address || !course) {
      alert('⚠️ Please fill ALL required fields.');
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      alert('⚠️ Mobile number must be exactly 10 digits.');
      return;
    }

    if (!classModeEl) {
      alert('⚠️ Please select Class Mode (Online / Offline).');
      return;
    }

    var classMode = classModeEl.value;

    // Step 4: WhatsApp message banao
    var message = '*NEW ADMISSION APPLICATION*\n';
    message += '━━━━━━━━━━━━━━━━━━━━\n';
    message += '*NORTH SPACE SAFETY PROFESSIONAL ACADEMY PVT. LTD.*\n\n';
    message += '👤 *Student Name:* ' + fullName + '\n';
    message += '👨 *Father Name:* ' + fatherName + '\n';
    message += '📱 *Mobile:* ' + mobile + '\n';
    message += '💬 *WhatsApp:* ' + whatsapp + '\n';
    message += '✉️ *Email:* ' + email + '\n';
    message += '🎓 *Qualification:* ' + qualification + '\n';
    message += '🏠 *Address:* ' + address + '\n';
    message += '📚 *Course:* ' + course + '\n';
    message += '💻 *Class Mode:* ' + classMode + '\n';
    message += '━━━━━━━━━━━━━━━━━━━━\n';
    message += '_Please process this admission application._\n';
    message += '*Safety Today… A Better Tomorrow…*';

    // Step 5: WhatsApp URL
    var phone = '919142376039';
    var waURL = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);

    // Step 6: Button feedback
    var submitBtn = form.querySelector('.btn-submit');
    if (submitBtn) {
      submitBtn.innerHTML = '⏳ Opening WhatsApp...';
      submitBtn.disabled = true;
    }

    // Step 7: iPhone Safari SAFE redirect (same tab)
    window.location.href = waURL;

    // Step 8: 5 sec baad button reset
    setTimeout(function () {
      if (submitBtn) {
        submitBtn.innerHTML = 'Submit Application <i class="fab fa-whatsapp"></i>';
        submitBtn.disabled = false;
      }
    }, 5000);
  });

  console.log('✅ Form listener attached — ready to submit');
});
