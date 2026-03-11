// Admin Panel JavaScript
// Ohana Clinic Content Management System

// Default content values
const defaultContent = {
    hero: {
        title: 'Where Healthcare Meets',
        highlight: 'Ohana',
        description: 'Experience compassionate, professional healthcare at Ohana Clinic. We treat every patient like family, providing personalized care for all ages.',
        badge: 'Trusted Family Clinic'
    },
    doctors: [
        { name: 'Dr. Sarah Chen', role: 'General Practitioner', desc: 'MBBS, MD - 10+ years of experience in family medicine', image: 'doctor1.png' },
        { name: 'Dr. Fatimah Ahmad', role: 'Pediatrician', desc: 'MBBS, DCH - Specializing in child health and development', image: 'doctor2.png' },
        { name: 'Dr. Priya Sharma', role: 'Medical Officer', desc: 'MBBS - Dedicated to compassionate patient care', image: 'doctor3.png' }
    ],
    promos: [
        { title: 'Health Screening Package', desc: 'Comprehensive health screening at special rates with blood tests and consultation.', badge: 'New', image: 'promo1.png' },
        { title: 'Senior Citizen Discount', desc: 'Special rates for patients aged 60 and above. Bring your IC for verification.', badge: 'Hot', image: 'promo2.png' },
        { title: 'Child Vaccination Drive', desc: 'Vaccination program for children. Register early to secure your appointment.', badge: '', image: 'promo3.png' },
        { title: 'Family Health Package', desc: 'Bring the whole family for checkups with special family rates.', badge: 'Family', image: 'promo4.png' }
    ],
    services: [
        { name: 'General Consultation', desc: 'Complete health assessments and treatment for common conditions.' },
        { name: 'Pediatric Care', desc: 'Specialized healthcare for infants, children, and adolescents.' },
        { name: "Women's Health", desc: "Comprehensive women's health services and consultations." },
        { name: 'Health Screenings', desc: 'Preventive check-ups and diagnostic screenings.' },
        { name: 'Chronic Care', desc: 'Management for diabetes, hypertension, and more.' },
        { name: 'Minor Procedures', desc: 'Wound care, dressings, and minor surgical procedures.' }
    ],
    contact: {
        phone: '+60 XXX-XXX XXXX',
        whatsapp: '+60 XXX-XXX XXXX',
        address: 'Miri, Sarawak, Malaysia',
        hours: 'Open Daily',
        days: 'Monday - Sunday'
    }
};

// Undo history stack
let undoStack = [];
const MAX_UNDO = 20;

// Current content
let currentContent = {};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadContent();
    setupNavigation();
    setupEventListeners();
    lucide.createIcons();
});

// Load content from localStorage or defaults
function loadContent() {
    const saved = localStorage.getItem('ohanaContent');
    if (saved) {
        currentContent = JSON.parse(saved);
    } else {
        currentContent = JSON.parse(JSON.stringify(defaultContent));
    }
    populateFields();
}

// Populate form fields with current content
function populateFields() {
    // Hero
    document.getElementById('heroTitle').value = currentContent.hero.title;
    document.getElementById('heroHighlight').value = currentContent.hero.highlight;
    document.getElementById('heroDescription').value = currentContent.hero.description;
    document.getElementById('heroBadge').value = currentContent.hero.badge;

    // Doctors
    for (let i = 0; i < 3; i++) {
        const doc = currentContent.doctors[i];
        document.getElementById(`doctor${i + 1}Name`).value = doc.name;
        document.getElementById(`doctor${i + 1}Role`).value = doc.role;
        document.getElementById(`doctor${i + 1}Desc`).value = doc.desc;
        if (doc.image) {
            document.getElementById(`doctor${i + 1}Preview`).src = doc.image;
        }
    }

    // Promos
    for (let i = 0; i < 4; i++) {
        const promo = currentContent.promos[i];
        document.getElementById(`promo${i + 1}Title`).value = promo.title;
        document.getElementById(`promo${i + 1}Desc`).value = promo.desc;
        document.getElementById(`promo${i + 1}Badge`).value = promo.badge;
        if (promo.image) {
            document.getElementById(`promo${i + 1}Preview`).src = promo.image;
        }
    }

    // Services
    for (let i = 0; i < 6; i++) {
        const service = currentContent.services[i];
        document.getElementById(`service${i + 1}Name`).value = service.name;
        document.getElementById(`service${i + 1}Desc`).value = service.desc;
    }

    // Contact
    document.getElementById('contactPhone').value = currentContent.contact.phone;
    document.getElementById('contactWhatsapp').value = currentContent.contact.whatsapp;
    document.getElementById('contactAddress').value = currentContent.contact.address;
    document.getElementById('contactHours').value = currentContent.contact.hours;
    document.getElementById('contactDays').value = currentContent.contact.days;
}

// Collect current form values
function collectFormData() {
    return {
        hero: {
            title: document.getElementById('heroTitle').value,
            highlight: document.getElementById('heroHighlight').value,
            description: document.getElementById('heroDescription').value,
            badge: document.getElementById('heroBadge').value
        },
        doctors: [
            {
                name: document.getElementById('doctor1Name').value,
                role: document.getElementById('doctor1Role').value,
                desc: document.getElementById('doctor1Desc').value,
                image: document.getElementById('doctor1Preview').src
            },
            {
                name: document.getElementById('doctor2Name').value,
                role: document.getElementById('doctor2Role').value,
                desc: document.getElementById('doctor2Desc').value,
                image: document.getElementById('doctor2Preview').src
            },
            {
                name: document.getElementById('doctor3Name').value,
                role: document.getElementById('doctor3Role').value,
                desc: document.getElementById('doctor3Desc').value,
                image: document.getElementById('doctor3Preview').src
            }
        ],
        promos: [
            { title: document.getElementById('promo1Title').value, desc: document.getElementById('promo1Desc').value, badge: document.getElementById('promo1Badge').value, image: document.getElementById('promo1Preview').src },
            { title: document.getElementById('promo2Title').value, desc: document.getElementById('promo2Desc').value, badge: document.getElementById('promo2Badge').value, image: document.getElementById('promo2Preview').src },
            { title: document.getElementById('promo3Title').value, desc: document.getElementById('promo3Desc').value, badge: document.getElementById('promo3Badge').value, image: document.getElementById('promo3Preview').src },
            { title: document.getElementById('promo4Title').value, desc: document.getElementById('promo4Desc').value, badge: document.getElementById('promo4Badge').value, image: document.getElementById('promo4Preview').src }
        ],
        services: [
            { name: document.getElementById('service1Name').value, desc: document.getElementById('service1Desc').value },
            { name: document.getElementById('service2Name').value, desc: document.getElementById('service2Desc').value },
            { name: document.getElementById('service3Name').value, desc: document.getElementById('service3Desc').value },
            { name: document.getElementById('service4Name').value, desc: document.getElementById('service4Desc').value },
            { name: document.getElementById('service5Name').value, desc: document.getElementById('service5Desc').value },
            { name: document.getElementById('service6Name').value, desc: document.getElementById('service6Desc').value }
        ],
        contact: {
            phone: document.getElementById('contactPhone').value,
            whatsapp: document.getElementById('contactWhatsapp').value,
            address: document.getElementById('contactAddress').value,
            hours: document.getElementById('contactHours').value,
            days: document.getElementById('contactDays').value
        }
    };
}

// Save content to localStorage
function saveContent() {
    // Push current state to undo stack before saving
    undoStack.push(JSON.stringify(currentContent));
    if (undoStack.length > MAX_UNDO) {
        undoStack.shift();
    }
    updateUndoButton();

    // Collect new data and save
    currentContent = collectFormData();
    localStorage.setItem('ohanaContent', JSON.stringify(currentContent));
    showToast('Changes saved successfully!');
}

// Undo last change
function undoChange() {
    if (undoStack.length > 0) {
        const previousState = undoStack.pop();
        currentContent = JSON.parse(previousState);
        localStorage.setItem('ohanaContent', JSON.stringify(currentContent));
        populateFields();
        updateUndoButton();
        showToast('Change undone!');
    }
}

// Update undo button state
function updateUndoButton() {
    const undoBtn = document.getElementById('undoBtn');
    undoBtn.disabled = undoStack.length === 0;
}

// Reset all content to defaults
function resetContent() {
    document.getElementById('resetModal').classList.add('show');
}

function confirmReset() {
    // Save current state for undo
    undoStack.push(JSON.stringify(currentContent));
    updateUndoButton();

    // Reset to defaults
    currentContent = JSON.parse(JSON.stringify(defaultContent));
    localStorage.setItem('ohanaContent', JSON.stringify(currentContent));
    populateFields();
    closeModal();
    showToast('All content reset to defaults!');
}

function closeModal() {
    document.getElementById('resetModal').classList.remove('show');
}

// Navigation
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.dataset.section;
            showSection(section);
        });
    });
}

function showSection(sectionId) {
    // Update nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.section === sectionId);
    });

    // Update sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.toggle('active', section.id === sectionId);
    });

    // Update title
    const titles = {
        dashboard: 'Dashboard',
        hero: 'Hero Section',
        doctors: 'Doctors',
        promos: 'News & Promotions',
        services: 'Services',
        contact: 'Contact Information'
    };
    document.getElementById('pageTitle').textContent = titles[sectionId] || 'Dashboard';

    // Re-init icons for new section
    lucide.createIcons();
}

// Event listeners
function setupEventListeners() {
    document.getElementById('saveBtn').addEventListener('click', saveContent);
    document.getElementById('undoBtn').addEventListener('click', undoChange);
    document.getElementById('resetBtn').addEventListener('click', resetContent);
}

// Image preview
function previewImage(input, previewId) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            document.getElementById(previewId).src = e.target.result;
        };
        reader.readAsDataURL(input.files[0]);
    }
}

// Toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMessage').textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Make functions available globally
window.showSection = showSection;
window.previewImage = previewImage;
window.confirmReset = confirmReset;
window.closeModal = closeModal;

// Logout function
function logout() {
    sessionStorage.removeItem('ohanaAdminAuth');
    sessionStorage.removeItem('ohanaAdminUser');
    window.location.href = 'login.html';
}
window.logout = logout;

