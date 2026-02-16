// Auth Logic for Online Examination System
// Handles Login, Registration and Session Management

class Auth {
    constructor() {
        this.usersKey = 'exam_system_users';
        this.sessionKey = 'exam_system_session';
        this.init(); // Initialize on construction
    }

    init() {
        // Ensure users array exists
        let users = localStorage.getItem(this.usersKey);
        if (!users) {
            const initialUsers = [
                {
                    username: 'admin',
                    password: 'admin123',
                    role: 'admin',
                    fullName: 'System Administrator'
                }
            ];
            localStorage.setItem(this.usersKey, JSON.stringify(initialUsers));
            console.log('Auth: Initialized default admin account.');
        }

        // Initialize Sample Exam Data
        const questionsKey = 'exam_system_all_questions';
        const examsKey = 'exam_system_exams';

        if (!localStorage.getItem(questionsKey)) {
            const sampleQs = [
                { id: 'Q1', text: 'Which language is used for Web Styling?', options: { A: 'Java', B: 'CSS', C: 'PHP', D: 'C++' }, correct: 'B', subject: 'Web' },
                { id: 'Q2', text: 'What is HTML?', options: { A: 'Markup Language', B: 'Programming Language', C: 'Database', D: 'OS' }, correct: 'A', subject: 'Web' }
            ];
            localStorage.setItem(questionsKey, JSON.stringify(sampleQs));
        }

        if (!localStorage.getItem(examsKey)) {
            const allQs = JSON.parse(localStorage.getItem(questionsKey));
            localStorage.setItem(examsKey, JSON.stringify([{
                id: 'E1', title: 'Basic Web Quiz', subject: 'Technology', duration: 10, questions: allQs
            }]));
        }
    }

    register(userData) {
        try {
            const users = JSON.parse(localStorage.getItem(this.usersKey)) || [];
            if (users.find(u => u.username === userData.username)) {
                return { success: false, message: 'Error: Username already exists!' };
            }
            userData.role = 'student';
            users.push(userData);
            localStorage.setItem(this.usersKey, JSON.stringify(users));
            console.log('Auth: User registered successfully', userData.username);
            return { success: true, message: 'Registration successful! You can now login.' };
        } catch (e) {
            return { success: false, message: 'Local storage error: ' + e.message };
        }
    }

    login(username, password) {
        try {
            const users = JSON.parse(localStorage.getItem(this.usersKey)) || [];
            const user = users.find(u => u.username === username && u.password === password);

            if (user) {
                const sessionData = {
                    username: user.username,
                    role: user.role,
                    fullName: user.fullName,
                    loginTime: new Date().getTime()
                };
                localStorage.setItem(this.sessionKey, JSON.stringify(sessionData));
                console.log('Auth: Login successful for', username);
                return { success: true, role: user.role };
            }
            return { success: false, message: 'Invalid username or password!' };
        } catch (e) {
            return { success: false, message: 'Login error: ' + e.message };
        }
    }

    logout() {
        localStorage.removeItem(this.sessionKey);
        window.location.href = 'index.html';
    }

    getSession() {
        const session = localStorage.getItem(this.sessionKey);
        return session ? JSON.parse(session) : null;
    }

    checkAccess(requiredRole) {
        const session = this.getSession();
        if (!session) {
            window.location.href = 'login.html';
            return;
        }
        if (requiredRole && session.role !== requiredRole) {
            window.location.href = session.role === 'admin' ? 'admin-dashboard.html' : 'student-dashboard.html';
        }
    }
}

// Global instance
const auth = new Auth();
