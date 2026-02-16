// Exam Logic for student taking an assessment

class ExamEngine {
    constructor(examId) {
        this.examId = examId;
        this.currentQuestionIndex = 0;
        this.answers = {}; // { questionId: selectedOption }
        this.timerInterval = null;
        this.examData = this.loadExam();
        this.timeLeft = this.examData.duration * 60; // seconds
    }

    loadExam() {
        const exams = JSON.parse(localStorage.getItem('exam_system_exams')) || [];
        return exams.find(e => e.id === this.examId);
    }

    getCurrentQuestion() {
        return this.examData.questions[this.currentQuestionIndex];
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.examData.questions.length - 1) {
            this.currentQuestionIndex++;
            return true;
        }
        return false;
    }

    prevQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            return true;
        }
        return false;
    }

    saveAnswer(option) {
        const q = this.getCurrentQuestion();
        this.answers[q.id] = option;
    }

    formatTime(seconds) {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${m < 10 ? '0' + m : m}:${s < 10 ? '0' + s : s}`;
    }

    calculateResult() {
        let score = 0;
        const total = this.examData.questions.length;

        this.examData.questions.forEach(q => {
            if (this.answers[q.id] === q.correct) {
                score++;
            }
        });

        const percentage = Math.round((score / total) * 100);
        const session = JSON.parse(localStorage.getItem('exam_system_session'));

        const resultRecord = {
            id: 'R' + Date.now(),
            examId: this.examId,
            examTitle: this.examData.title,
            username: session.username,
            fullName: session.fullName,
            score: score,
            total: total,
            percentage: percentage,
            date: new Date().toISOString()
        };

        const results = JSON.parse(localStorage.getItem('exam_system_results')) || [];
        results.push(resultRecord);
        localStorage.setItem('exam_system_results', JSON.stringify(results));

        return resultRecord.id;
    }
}
