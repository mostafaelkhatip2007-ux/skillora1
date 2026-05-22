// Carousel
const carousel = document.getElementById('carouselWrapper');
if (carousel) {
  let idx = 0;
  const total = document.querySelectorAll('.card').length;
  const update = () => carousel.style.transform = `translateX(-${idx * 100}%)`;
  document.getElementById('nextBtn').onclick = () => { idx = (idx + 1) % total; update(); };
  document.getElementById('prevBtn').onclick = () => { idx = (idx - 1 + total) % total; update(); };
  setInterval(() => { idx = (idx + 1) % total; update(); }, 5000);
}

// Dark Mode
const darkToggle = document.getElementById('darkModeToggle');
if (darkToggle) {
  darkToggle.onclick = () => {
    document.body.classList.toggle('dark');
    darkToggle.innerHTML = document.body.classList.contains('dark') ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  };
}

function getUserEmail() {
  return localStorage.getItem('userEmail') || '';
}

function getUserRole() {
  return localStorage.getItem('userRole') || localStorage.getItem('selectedRole') || 'student';
}

function getUserStorageKey(prefix) {
  const email = getUserEmail();
  return email ? `${prefix}:${email}` : prefix;
}

function logoutCurrentUser() {
  localStorage.removeItem('userRole');
  localStorage.removeItem('selectedRole');
  localStorage.removeItem('userName');
  localStorage.removeItem('userEmail');
  localStorage.removeItem('companyContactPerson');
  localStorage.removeItem('companyTeamSize');
  localStorage.removeItem('selectedPackage');
  location.href = 'index.html';
}

const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.onclick = logoutCurrentUser;
}

function hideMyCoursesForNonStudent() {
  const userRole = getUserRole();
  const myCoursesLink = document.querySelector('header nav.nav-links a[href="enrolled-courses.html"]');
  if (myCoursesLink && userRole !== 'student') {
    myCoursesLink.style.display = 'none';
  }
}

function addBackButton() {
  const controls = document.querySelector('.controls');
  if (!controls || document.getElementById('backBtn')) return;
  const backBtn = document.createElement('button');
  backBtn.id = 'backBtn';
  backBtn.className = 'icon-btn';
  backBtn.title = 'Back';
  backBtn.innerHTML = '<i class="fas fa-arrow-left"></i>';
  backBtn.onclick = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = 'index.html';
    }
  };
  controls.insertBefore(backBtn, controls.firstChild);
}

hideMyCoursesForNonStudent();
addBackButton();

// Registration Buttons
document.querySelectorAll('.register-btn[data-role]').forEach(btn => {
  btn.onclick = () => {
    const role = btn.getAttribute('data-role');
    localStorage.setItem('selectedRole', role);
    if (role === 'company') {
      location.href = 'company-register.html';
    } else {
      location.href = 'register.html';
    }
  };
});

// Package buttons on student dashboard
const packageButtons = document.querySelectorAll('.pricing-action[data-package]');
if (packageButtons.length) {
  packageButtons.forEach(btn => {
    btn.onclick = () => {
      const packageKey = btn.getAttribute('data-package');
      localStorage.setItem('selectedPackage', packageKey);
      location.href = `package-detail.html?package=${encodeURIComponent(packageKey)}`;
    };
  });
}

const packageData = {
  basic: {
    title: 'Basic',
    price: '500 EGP / month',
    highlight: 'Start quickly with essential tools.',
    intro: 'A beginner package perfect for entering programming with clear, simple steps.',
    features: [
      'High-quality content',
      'Public discussion forum',
      'Short, easy-to-follow lessons'
    ]
  },
  plus: {
    title: 'Plus',
    price: '1,000 EGP / month',
    highlight: 'Full access with extra support and practical assignments.',
    intro: 'A complete subscription with full course access, technical support, and practice quizzes.',
    features: [
      'Full content access',
      'Offline mode',
      'Certificates after completion',
      'Quizzes and assignments',
      'Live technical support'
    ]
  },
  ultimate: {
    title: 'Ultimate',
    price: '1,200 EGP / month',
    highlight: 'Best experience with mentorship and progress tracking.',
    intro: 'The premium package with personal guidance, progress tracking, and professional learning paths.',
    features: [
      'Personal mentorship',
      'Advanced assignments and quizzes',
      'Continuous progress tracking',
      'Competitions and contests',
      'Professional certificates',
      'Full technical support'
    ]
  },
  custom: {
    title: 'Custom Plan',
    price: 'Contact for pricing',
    highlight: 'Tailored enterprise training for your team.',
    intro: 'A custom corporate package designed for company teams, with dedicated support, reporting, and flexible training schedules.',
    features: [
      'Custom onboarding and setup',
      'Dedicated account manager',
      'Team performance reports',
      'Priority enterprise support',
      'Custom content and training plans'
    ]
  }
};

const courseFields = [
  {
    id: 'web-development',
    name: 'Web Development',
    doctors: ['Dr. Ahmed Ali', 'Dr. Rania Mahmoud', 'Dr. Mohamed Said'],
    description: 'Learn how to build websites and web applications using HTML, CSS, and JavaScript.'
  },
  {
    id: 'mobile-apps',
    name: 'Mobile Apps',
    doctors: ['Dr. Hend Nabil', 'Dr. Ahmed Gamal'],
    description: 'Create Android and iOS applications using modern development tools.'
  },
  {
    id: 'data-science',
    name: 'Data Science',
    doctors: ['Dr. Marwa Sami', 'Dr. Tamer Fathy'],
    description: 'Analyze data, learn machine learning, and create professional reports.'
  },
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    doctors: ['Dr. Lian Ahmed', 'Dr. Nour Abdelrahman'],
    description: 'Design attractive and user-friendly interfaces with modern UX practices.'
  }
];

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function renderPackageDetail() {
  const packageKey = getQueryParam('package') || localStorage.getItem('selectedPackage');
  const data = packageData[packageKey];
  if (!data) {
    location.href = 'student-dashboard.html';
    return;
  }

  const titleEl = document.getElementById('packageTitle');
  const introEl = document.getElementById('packageIntro');
  const priceEl = document.getElementById('packagePrice');
  const highlightEl = document.getElementById('packageHighlight');
  const featuresEl = document.getElementById('packageFeatures');
  const subscribeBtn = document.getElementById('subscribeButton');
  const doctorList = document.getElementById('doctorList');

  if (titleEl && introEl && priceEl && highlightEl && featuresEl && subscribeBtn && doctorList) {
    titleEl.textContent = `${data.title} Package`;
    introEl.textContent = data.intro;
    priceEl.textContent = data.price;
    highlightEl.textContent = data.highlight;
    featuresEl.innerHTML = data.features.map(item => `<li>${item}</li>`).join('');
    subscribeBtn.onclick = () => {
      const role = localStorage.getItem('userRole') || localStorage.getItem('selectedRole');
      const targetPage = role === 'company' ? 'company-course-enroll.html' : 'course-enroll.html';
      location.href = `${targetPage}?package=${encodeURIComponent(packageKey)}`;
    };

    doctorList.innerHTML = courseFields.map(field => `
      <article class="doctor-card">
        <div class="doctor-card-icon"><i class="fas fa-user-graduate"></i></div>
        <h3>${field.name}</h3>
        <p>${field.description}</p>
        <ul>
          ${field.doctors.map(doc => `<li><i class="fas fa-check"></i> ${doc}</li>`).join('')}
        </ul>
      </article>
    `).join('');
  }
}

function renderCourseEnroll() {
  const pkg = getQueryParam('package') || localStorage.getItem('selectedPackage');
  const selectedPackageInput = document.getElementById('selectedPackage');
  const courseField = document.getElementById('courseField');
  const fieldDoctor = document.getElementById('fieldDoctor');
  const studentNameInput = document.getElementById('studentName');
  const studentEmailInput = document.getElementById('studentEmail');
  const enrollForm = document.getElementById('enrollForm');

  if (!courseField || !fieldDoctor || !enrollForm) return;

  const packageInfo = packageData[pkg] || packageData.basic;
  if (selectedPackageInput) {
    selectedPackageInput.value = packageInfo.title;
  }

  if (studentNameInput) {
    studentNameInput.value = localStorage.getItem('userName') || '';
  }
  if (studentEmailInput) {
    studentEmailInput.value = localStorage.getItem('userEmail') || '';
  }

  courseField.innerHTML = `<option value="">Choose field</option>` + courseFields.map(field => `<option value="${field.id}">${field.name}</option>`).join('');
  fieldDoctor.innerHTML = `<option value="">Choose instructor</option>`;

  courseField.onchange = () => {
    const selected = courseFields.find(field => field.id === courseField.value);
    fieldDoctor.innerHTML = `<option value="">Choose instructor</option>` + (selected ? selected.doctors.map(doc => `<option value="${doc}">${doc}</option>`).join('') : '');
  };

  enrollForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const field = courseField.value;
    const doctor = fieldDoctor.value;
    const name = studentNameInput.value.trim();
    const email = studentEmailInput.value.trim();

    if (!field || !doctor) {
      alert('Please choose a field and instructor to complete enrollment.');
      return;
    }

    const enrollment = {
      package: packageInfo.title,
      fieldId: field,
      fieldName: courseFields.find(item => item.id === field).name,
      instructor: doctor,
      studentName: name,
      studentEmail: email,
      enrolledAt: new Date().toISOString()
    };

    const enrolledKey = getUserStorageKey('enrolledCourses');
    const storedCourses = JSON.parse(localStorage.getItem(enrolledKey) || '[]');
    storedCourses.push(enrollment);
    localStorage.setItem(enrolledKey, JSON.stringify(storedCourses));
    localStorage.setItem('lastEnrollment', JSON.stringify(enrollment));

    location.href = 'enrolled-courses.html';
  });
}

function renderCompanyEnroll() {
  const pkg = getQueryParam('package') || localStorage.getItem('selectedPackage');
  const selectedPackageInput = document.getElementById('selectedPackage');
  const courseField = document.getElementById('courseField');
  const fieldDoctor = document.getElementById('fieldDoctor');
  const companyNameInput = document.getElementById('companyName');
  const companyEmailInput = document.getElementById('companyEmail');
  const teamSizeInput = document.getElementById('teamSize');
  const trainingGoalInput = document.getElementById('trainingGoal');
  const enrollForm = document.getElementById('companyEnrollForm');

  if (!courseField || !fieldDoctor || !enrollForm) return;

  const packageInfo = packageData[pkg] || packageData.custom;
  if (selectedPackageInput) {
    selectedPackageInput.value = packageInfo.title;
  }
  if (companyNameInput) {
    companyNameInput.value = localStorage.getItem('userName') || '';
  }
  if (companyEmailInput) {
    companyEmailInput.value = localStorage.getItem('userEmail') || '';
  }
  if (teamSizeInput) {
    teamSizeInput.value = localStorage.getItem('companyTeamSize') || '';
  }

  courseField.innerHTML = `<option value="">Choose track</option>` + courseFields.map(field => `<option value="${field.id}">${field.name}</option>`).join('');
  fieldDoctor.innerHTML = `<option value="">Choose instructor</option>`;

  courseField.onchange = () => {
    const selected = courseFields.find(field => field.id === courseField.value);
    fieldDoctor.innerHTML = `<option value="">Choose instructor</option>` + (selected ? selected.doctors.map(doc => `<option value="${doc}">${doc}</option>`).join('') : '');
  };

  enrollForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const field = courseField.value;
    const doctor = fieldDoctor.value;
    const companyName = companyNameInput.value.trim();
    const companyEmail = companyEmailInput.value.trim();
    const teamSize = teamSizeInput.value.trim();
    const trainingGoal = trainingGoalInput.value.trim();

    if (!field || !doctor || !trainingGoal) {
      alert('Please choose a training track, instructor, and describe your training goal.');
      return;
    }

    const enrollment = {
      package: packageInfo.title,
      fieldId: field,
      fieldName: courseFields.find(item => item.id === field).name,
      instructor: doctor,
      companyName,
      companyEmail,
      teamSize,
      trainingGoal,
      enrolledAt: new Date().toISOString()
    };

    const enrolledKey = getUserStorageKey('companyEnrolledCourses');
    const storedCourses = JSON.parse(localStorage.getItem(enrolledKey) || '[]');
    storedCourses.push(enrollment);
    localStorage.setItem(enrolledKey, JSON.stringify(storedCourses));
    localStorage.setItem('lastCompanyEnrollment', JSON.stringify(enrollment));

    location.href = 'company-enrolled-courses.html';
  });
}

function getCompanyEnrolledCourses() {
  const enrolledKey = getUserStorageKey('companyEnrolledCourses');
  return JSON.parse(localStorage.getItem(enrolledKey) || '[]');
}

function renderCompanyEnrolledCourses() {
  const enrolledList = document.getElementById('companyEnrolledList');
  if (!enrolledList) return;

  const courses = getCompanyEnrolledCourses();
  if (!courses.length) {
    enrolledList.innerHTML = `
      <div class="empty-state">
        <h2>No company enrollments yet</h2>
        <p>Use the company enrollment form to register your team for a course.</p>
        <a href="company-dashboard.html" class="register-btn">Back to Dashboard</a>
      </div>
    `;
    return;
  }

  enrolledList.innerHTML = courses.map(course => `
    <article class="detail-card">
      <h2>${course.fieldName}</h2>
      <p><strong>Package:</strong> ${course.package}</p>
      <p><strong>Company:</strong> ${course.companyName}</p>
      <p><strong>Contact:</strong> ${course.companyEmail}</p>
      <p><strong>Team Size:</strong> ${course.teamSize}</p>
      <p><strong>Instructor:</strong> ${course.instructor}</p>
      <p><strong>Goal:</strong> ${course.trainingGoal}</p>
    </article>
  `).join('');
}

function getEnrolledCourses() {
  const enrolledKey = getUserStorageKey('enrolledCourses');
  return JSON.parse(localStorage.getItem(enrolledKey) || '[]');
}

function renderEnrolledCourses() {
  const enrolledList = document.getElementById('enrolledList');
  if (!enrolledList) return;

  const courses = getEnrolledCourses();
  if (!courses.length) {
    enrolledList.innerHTML = `
      <div class="empty-state">
        <h2>No courses enrolled yet</h2>
        <p>Complete the enrollment form to add courses here.</p>
        <a href="course-enroll.html" class="register-btn">Enroll in a Course</a>
      </div>
    `;
    return;
  }

  enrolledList.innerHTML = courses.map(course => `
    <article class="course-card">
      <div class="course-card-icon"><i class="fas fa-book-reader"></i></div>
      <h3>${course.fieldName}</h3>
      <p>${course.package} package registered with ${course.instructor}.</p>
      <div class="course-details">
        <span><strong>Student:</strong> ${course.studentName}</span>
        <span><strong>Email:</strong> ${course.studentEmail}</span>
        <span><strong>Instructor:</strong> ${course.instructor}</span>
        <span><strong>Package:</strong> ${course.package}</span>
      </div>
    </article>
  `).join('');
}

if (window.location.pathname.endsWith('package-detail.html')) {
  renderPackageDetail();
}
if (window.location.pathname.endsWith('course-enroll.html')) {
  renderCourseEnroll();
}
if (window.location.pathname.endsWith('company-course-enroll.html')) {
  renderCompanyEnroll();
}
if (window.location.pathname.endsWith('enrolled-courses.html')) {
  renderEnrolledCourses();
}
if (window.location.pathname.endsWith('company-enrolled-courses.html')) {
  renderCompanyEnrolledCourses();
}
