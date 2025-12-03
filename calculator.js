let string = "";
let buttons = document.querySelectorAll('.buttons');

Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {
        const btnValue = e.target.innerHTML;

        if (btnValue === '=') {
            try {
                string = eval(string).toString(); // Safely evaluate
            } catch {
                string = "Error";
            }
        } else if (btnValue === 'AC') {
            string = "";
        } else if (btnValue === 'Del') {
            string = string.slice(0, -1); // Removes last character
        } else if (btnValue === '%') {
            try {
                string = (eval(string) / 100).toString(); // Convert to percentage
            } catch {
                string = "Error";
            }
        } else {
            string += btnValue;
        }

        document.querySelector('input').value = string;
    });
});
