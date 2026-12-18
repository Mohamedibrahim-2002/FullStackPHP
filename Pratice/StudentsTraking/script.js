const users = [
    { username: 'admin', password: 'admin@123', role: 'Admin' },
    { username: 'staff', password: 'staff@456', role: 'Staff' },
    { username: 'student', password: 'student@789', role: 'Student' }
];

const loginForm = document.getElementById('loginForm');
const messageEl = document.getElementById('message');

loginForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    const matchedUser = users.find(
        (user) => user.username === username && user.password === password
    );

    if (matchedUser) {
        messageEl.textContent = `Welcome, ${matchedUser.role}! Redirecting...`;
        messageEl.className = 'mb-3 text-center text-success fw-semibold';

        if (matchedUser.role === 'Admin') {
            window.location.href = 'admin-dashboard.html';
        } else if (matchedUser.role === 'Staff') {
            window.location.href = 'staff-dashboard.html';
        } else if (matchedUser.role === 'Student') {
            window.location.href = 'student-dashboard.html';
        }
    } else {
        messageEl.textContent = 'Invalid username or password.';
        messageEl.className = 'mb-3 text-center text-danger fw-semibold';
    }
});
