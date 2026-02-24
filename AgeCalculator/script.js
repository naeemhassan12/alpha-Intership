document.addEventListener('DOMContentLoaded', () => {
    const ageForm = document.getElementById('age-form');
    const calculateBtn = document.getElementById('calculate-btn');
    const dayInput = document.getElementById('day');
    const monthInput = document.getElementById('month');
    const yearInput = document.getElementById('year');

    const resYears = document.getElementById('res-years');
    const resMonths = document.getElementById('res-months');
    const resDays = document.getElementById('res-days');
    const errorMsg = document.getElementById('error-message');

    // Current Date (Source of truth from metadata)
    const today = new Date('2026-02-06T14:20:44+05:00');

    ageForm.addEventListener('submit', (e) => {
        e.preventDefault();
        calculateAge();
    });

    function showError(message) {
        errorMsg.textContent = message;
        errorMsg.classList.add('visible');
        setTimeout(() => {
            errorMsg.classList.remove('visible');
        }, 3000);
    }

    function animateResult(element, target) {
        let current = 0;
        const duration = 1000;
        const start = performance.now();

        function update(currentTime) {
            const progress = Math.min((currentTime - start) / duration, 1);
            const value = Math.floor(progress * target);
            element.textContent = value;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        }
        requestAnimationFrame(update);
    }

    function isValidDate(d, m, y) {
        const date = new Date(y, m - 1, d);
        return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
    }

    function calculateAge() {
        const day = parseInt(dayInput.value);
        const month = parseInt(monthInput.value);
        const year = parseInt(yearInput.value);

        if (!day || !month || !year) {
            showError('Please fill in all fields');
            return;
        }

        if (!isValidDate(day, month, year)) {
            showError('Please enter a valid date');
            return;
        }

        const birthDate = new Date(year, month - 1, day);

        if (birthDate > today) {
            showError('Date of birth cannot be in the future');
            return;
        }

        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        if (days < 0) {
            months--;
            // Get last day of previous month
            const prevMonthLastDay = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
            days += prevMonthLastDay;
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        animateResult(resYears, years);
        animateResult(resMonths, months);
        animateResult(resDays, days);
    }
});
