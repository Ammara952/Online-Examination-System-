// Admin Logic for managing questions and exams

class AdminManager {
    constructor() {
        this.questionsKey = 'exam_system_all_questions';
        this.examsKey = 'exam_system_exams';
        this.resultsKey = 'exam_system_results';
        this.usersKey = 'exam_system_users';
        this.initSampleData();
    }

    initSampleData() {
        if (!localStorage.getItem(this.questionsKey)) {
            const sampleQs = [
                {
                    id: 'Q1',
                    text: 'Which programming language is known as the "Mother of all languages"?',
                    options: { A: 'Java', B: 'C Language', C: 'Python', D: 'C++' },
                    correct: 'B',
                    subject: 'Computer Science'
                },
                {
                    id: 'Q2',
                    text: 'What does HTML stand for?',
                    options: { A: 'Hyper Text Markup Language', B: 'High Tech Modern Language', C: 'Hyper Tool Multi Language', D: 'None of these' },
                    correct: 'A',
                    subject: 'Web Development'
                }
            ];
            localStorage.setItem(this.questionsKey, JSON.stringify(sampleQs));
        }

        if (!localStorage.getItem(this.examsKey)) {
            const allQs = JSON.parse(localStorage.getItem(this.questionsKey));
            const sampleExam = {
                id: 'E1',
                title: 'General Knowledge Quiz',
                subject: 'Technology',
                duration: 10,
                questions: allQs
            };
            localStorage.setItem(this.examsKey, JSON.stringify([sampleExam]));
        }
    }

    // Questions Management
    getQuestions() {
        return JSON.parse(localStorage.getItem(this.questionsKey)) || [];
    }

    addQuestion(questionData) {
        const questions = this.getQuestions();
        questionData.id = 'Q' + Date.now();
        questions.push(questionData);
        localStorage.setItem(this.questionsKey, JSON.stringify(questions));
        return { success: true, message: 'Question added successfully!' };
    }

    deleteQuestion(id) {
        const questions = this.getQuestions();
        const filtered = questions.filter(q => q.id !== id);
        localStorage.setItem(this.questionsKey, JSON.stringify(filtered));
        return { success: true };
    }

    // Exams Management
    getExams() {
        return JSON.parse(localStorage.getItem(this.examsKey)) || [];
    }

    addExam(examData) {
        const exams = this.getExams();
        examData.id = 'E' + Date.now();
        exams.push(examData);
        localStorage.setItem(this.examsKey, JSON.stringify(exams));
        return { success: true, message: 'Exam created successfully!' };
    }

    deleteExam(id) {
        const exams = this.getExams();
        const filtered = exams.filter(e => e.id !== id);
        localStorage.setItem(this.examsKey, JSON.stringify(filtered));
        return { success: true };
    }

    // Data Summary
    getStats() {
        const questions = this.getQuestions();
        const exams = this.getExams();
        const results = JSON.parse(localStorage.getItem(this.resultsKey)) || [];
        const users = JSON.parse(localStorage.getItem(this.usersKey)) || [];
        const students = users.filter(u => u.role === 'student');

        return {
            totalQuestions: questions.length,
            totalExams: exams.length,
            totalStudents: students.length,
            totalResults: results.length
        };
    }
}

const adminManager = new AdminManager();
