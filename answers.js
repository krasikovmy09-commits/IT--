function checkQuiz() {
    let score = 0;
    const totalQuestions = 12;
    
    const answers = document.querySelectorAll('input[type="radio"]:checked');
    
    if (answers.length < totalQuestions) {
        alert("Пожалуйста, ответьте на все вопросы!");
        return;
    }

    answers.forEach(answer => {
        score += parseInt(answer.value);
    });

    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `Ваш результат: ${score} из ${totalQuestions}`;
    
    if (score === totalQuestions) {
        resultDiv.classList.add('success');
    } else {
        resultDiv.classList.remove('success');
    }
}