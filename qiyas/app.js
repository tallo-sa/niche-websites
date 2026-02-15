// حالة التطبيق
let currentQuiz = {
    category: '',
    questions: [],
    currentIndex: 0,
    score: 0,
    answers: []
};

// إحصائيات المستخدم (محفوظة في localStorage)
let userStats = JSON.parse(localStorage.getItem('quizStats')) || {
    totalQuestions: 0,
    correctAnswers: 0,
    testsCompleted: 0
};

// عرض قسم معين
function showSection(sectionId) {
    // إخفاء كل الأقسام
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    
    // إخفاء حاويات الاختبار
    document.getElementById('quizContainer').classList.remove('active');
    document.getElementById('resultsContainer').classList.remove('active');
    
    // إظهار القسم المطلوب
    document.getElementById(sectionId).classList.add('active');
    event.target.classList.add('active');
    
    // تحديث الإحصائيات
    if (sectionId === 'stats') {
        updateStats();
    }
}

// بدء الاختبار
function startQuiz(category) {
    const counts = {
        quantitative: 10,
        verbal: 10,
        spatial: 5,
        mixed: 25
    };
    
    currentQuiz = {
        category: category,
        questions: getQuestions(category, counts[category]),
        currentIndex: 0,
        score: 0,
        answers: []
    };
    
    // إخفاء كل شي
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    
    // إظهار حاوية الاختبار
    document.getElementById('quizContainer').classList.add('active');
    
    // عرض أول سؤال
    showQuestion();
}

// عرض السؤال
function showQuestion() {
    const question = currentQuiz.questions[currentQuiz.currentIndex];
    const total = currentQuiz.questions.length;
    
    // تحديث العداد وشريط التقدم
    document.getElementById('questionCounter').textContent = `السؤال ${currentQuiz.currentIndex + 1} من ${total}`;
    document.getElementById('progressFill').style.width = `${((currentQuiz.currentIndex + 1) / total) * 100}%`;
    
    // عرض السؤال
    document.getElementById('questionText').textContent = question.question;
    
    // عرض الخيارات
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    const letters = ['أ', 'ب', 'ج', 'د'];
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = `${letters[index]}) ${option}`;
        optionDiv.onclick = () => selectOption(index);
        optionDiv.dataset.index = index;
        optionsContainer.appendChild(optionDiv);
    });
    
    // إخفاء الشرح وزر التالي
    document.getElementById('explanation').classList.remove('show');
    document.getElementById('nextBtn').style.display = 'none';
}

// اختيار إجابة
function selectOption(index) {
    const question = currentQuiz.questions[currentQuiz.currentIndex];
    const options = document.querySelectorAll('.option');
    
    // تعطيل الاختيار
    options.forEach(opt => opt.onclick = null);
    
    // تحديد الإجابة المختارة
    options[index].classList.add('selected');
    
    // التحقق من الإجابة
    const isCorrect = index === question.correct;
    
    if (isCorrect) {
        options[index].classList.add('correct');
        currentQuiz.score++;
    } else {
        options[index].classList.add('wrong');
        options[question.correct].classList.add('correct');
    }
    
    // حفظ الإجابة
    currentQuiz.answers.push({
        questionId: question.id,
        selected: index,
        correct: question.correct,
        isCorrect: isCorrect
    });
    
    // عرض الشرح
    document.getElementById('explanationText').textContent = question.explanation;
    document.getElementById('explanation').classList.add('show');
    
    // إظهار زر التالي
    const nextBtn = document.getElementById('nextBtn');
    nextBtn.style.display = 'inline-block';
    
    if (currentQuiz.currentIndex === currentQuiz.questions.length - 1) {
        nextBtn.textContent = '📊 عرض النتائج';
    } else {
        nextBtn.textContent = 'التالي ➡️';
    }
}

// السؤال التالي
function nextQuestion() {
    currentQuiz.currentIndex++;
    
    if (currentQuiz.currentIndex >= currentQuiz.questions.length) {
        showResults();
    } else {
        showQuestion();
    }
}

// عرض النتائج
function showResults() {
    const total = currentQuiz.questions.length;
    const correct = currentQuiz.score;
    const wrong = total - correct;
    const percentage = Math.round((correct / total) * 100);
    
    // إخفاء حاوية الاختبار وإظهار النتائج
    document.getElementById('quizContainer').classList.remove('active');
    document.getElementById('resultsContainer').classList.add('active');
    
    // عرض النتائج
    document.getElementById('finalScore').textContent = `${percentage}%`;
    document.getElementById('resultCorrect').textContent = correct;
    document.getElementById('resultWrong').textContent = wrong;
    
    // رسالة حسب النتيجة
    let message = '';
    if (percentage >= 90) {
        message = '🌟 ممتاز! أنت مستعد للاختبار!';
    } else if (percentage >= 70) {
        message = '👏 جيد جداً! استمر في التدريب!';
    } else if (percentage >= 50) {
        message = '💪 جيد! تحتاج مزيد من التدريب';
    } else {
        message = '📚 لا تستسلم! راجع الأساسيات وحاول مجدداً';
    }
    document.getElementById('resultsMessage').textContent = message;
    
    // تحديث الإحصائيات
    userStats.totalQuestions += total;
    userStats.correctAnswers += correct;
    userStats.testsCompleted++;
    localStorage.setItem('quizStats', JSON.stringify(userStats));
}

// العودة للرئيسية
function returnHome() {
    document.getElementById('resultsContainer').classList.remove('active');
    document.getElementById('quizContainer').classList.remove('active');
    document.getElementById('home').classList.add('active');
    document.querySelector('.nav-btn').classList.add('active');
}

// إعادة الاختبار
function retakeQuiz() {
    startQuiz(currentQuiz.category);
}

// تحديث الإحصائيات
function updateStats() {
    document.getElementById('totalQuestions').textContent = userStats.totalQuestions;
    document.getElementById('correctAnswers').textContent = userStats.correctAnswers;
    document.getElementById('testsCompleted').textContent = userStats.testsCompleted;
    
    const accuracy = userStats.totalQuestions > 0 
        ? Math.round((userStats.correctAnswers / userStats.totalQuestions) * 100) 
        : 0;
    document.getElementById('accuracy').textContent = `${accuracy}%`;
}

// تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    updateStats();
});
