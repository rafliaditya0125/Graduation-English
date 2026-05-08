// Modal Functions
function openRSVPForm() {
    document.getElementById('rsvpModal').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeRSVPForm() {
    document.getElementById('rsvpModal').classList.remove('show');
    document.getElementById('successMessage').classList.remove('show');
    document.getElementById('rsvpForm').reset();
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('rsvpModal');
    if (event.target == modal) {
        closeRSVPForm();
    }
}

// Handle Form Submission
function handleSubmit(event) {
    event.preventDefault();

    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        attendance: document.getElementById('attendance').value,
        guests: document.getElementById('guests').value,
        dietaryRequirements: document.getElementById('dietaryRequirements').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString()
    };

    // Simulate storing data (in real scenario, send to backend)
    console.log('RSVP Data:', formData);
    localStorage.setItem('latestRSVP', JSON.stringify(formData));

    // Show success message
    const successMessage = document.getElementById('successMessage');
    successMessage.classList.add('show');

    // Reset form
    document.getElementById('rsvpForm').reset();

    // Close modal after 2 seconds
    setTimeout(() => {
        closeRSVPForm();
    }, 2000);
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});