        const billAmount = document.getElementById('billAmount');
        const numPeople = document.getElementById('numPeople');
        const customTip = document.getElementById('customTip');
        const tipButtons = document.querySelectorAll('.tip-btn');
        const tipPerPersonEl = document.getElementById('tipPerPerson');
        const totalPerPersonEl = document.getElementById('totalPerPerson');
        const resetBtn = document.getElementById('resetBtn');
        const themeToggle = document.getElementById('themeToggle');
        const billError = document.getElementById('billError');
        const peopleError = document.getElementById('peopleError');

        let selectedTip = 0;

        // Calculate and display results
        function calculate() {
            const bill = parseFloat(billAmount.value) || 0;
            const people = parseInt(numPeople.value) || 1;
            const tipPercent = selectedTip || parseFloat(customTip.value) || 0;

            // Validation
            let valid = true;
            billError.textContent = '';
            peopleError.textContent = '';
            if (bill <= 0) {
                billError.textContent = 'Bill amount must be greater than 0.';
                valid = false;
            }
            if (people <= 0) {
                peopleError.textContent = 'Number of people must be at least 1.';
                valid = false;
            }

            if (valid) {
                const tipAmount = (bill * tipPercent) / 100;
                const tipPerPerson = tipAmount / people;
                const totalPerPerson = (bill / people) + tipPerPerson;

                tipPerPersonEl.textContent = `$${tipPerPerson.toFixed(2)}`;
                totalPerPersonEl.textContent = `$${totalPerPerson.toFixed(2)}`;
            } else {
                tipPerPersonEl.textContent = '$0.00';
                totalPerPersonEl.textContent = '$0.00';
            }
        }

        // Tip button selection
        tipButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                tipButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedTip = parseFloat(btn.dataset.tip);
                customTip.value = '';
                calculate();
            });
        });

        // Custom tip input
        customTip.addEventListener('input', () => {
            tipButtons.forEach(b => b.classList.remove('active'));
            selectedTip = 0;
            calculate();
        });

        // Input changes
        billAmount.addEventListener('input', calculate);
        numPeople.addEventListener('input', calculate);

        // Reset
        resetBtn.addEventListener('click', () => {
            billAmount.value = '';
            numPeople.value = '';
            customTip.value = '';
            selectedTip = 0;
            tipButtons.forEach(b => b.classList.remove('active'));
            billError.textContent = '';
            peopleError.textContent = '';
            calculate();
        });

        // Theme toggle
        themeToggle.addEventListener('click', () => {
            const body = document.body;
            if (body.dataset.theme === 'light') {
                body.dataset.theme = 'dark';
                themeToggle.textContent = '☀️';
            } else {
                body.dataset.theme = 'light';
                themeToggle.textContent = '🌙';
            }
        });

        // Initial calculation
        calculate();