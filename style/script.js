// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Получаем все кнопки навигации
    const navButtons = document.querySelectorAll('.buttons a');
    
    // Добавляем обработчик клика для каждой кнопки
    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Удаляем класс active у всех кнопок
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // Добавляем класс active к текущей кнопке
            this.classList.add('active');
        });
    });
    
    // Добавляем эффект при наведении на изображения
    const images = document.querySelectorAll('.image-item img');
    images.forEach(img => {
        img.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s';
        });
        
        img.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Дополнения к script.js

// Обработка формы обратной связи
const feedbackForm = document.getElementById('feedback-form');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Получаем данные формы
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // В реальном приложении здесь был бы код для отправки данных на сервер
        // Для демонстрации просто покажем сообщение
        alert(`Спасибо, ${name}! Ваше сообщение отправлено.`);
        
        // Очищаем форму
        this.reset();
    });
}