document.addEventListener('DOMContentLoaded', () => {
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach((item) => {
        const trigger = item.querySelector('.accordion-trigger');

        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('accordion-item--open');

            // Закриваємо всі інші елементи для акуратного вигляду
            accordionItems.forEach((otherItem) => {
                otherItem.classList.remove('accordion-item--open');
                otherItem.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
            });

            // Якщо натиснутий елемент був закритий — відкриваємо його
            if (!isOpen) {
                item.classList.add('accordion-item--open');
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });
});