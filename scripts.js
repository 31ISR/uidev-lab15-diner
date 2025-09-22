document.addEventListener('DOMContentLoaded', function() {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.button');
    
    let currentInput = '0';
    let previousInput = '';
    let operation = null;
    let shouldResetDisplay = false;
    
    
    function updateDisplay() {
        display.textContent = currentInput;
    }
    
    
    function resetCalculator() {
        currentInput = '0';
        previousInput = '';
        operation = null;
        shouldResetDisplay = false;
        updateDisplay();
    }
    
        function calculate() {
        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (operation) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '×':
                result = prev * current;
                break;
            case '÷':
                result = prev / current;
                break;
            case '%':
                result = prev % current;
                break;
            default:
                return;
        }
        
        currentInput = result.toString();
        operation = null;
        previousInput = '';
        shouldResetDisplay = true;
    }
    
    
    function handleButtonClick(event) {
        const buttonValue = event.target.textContent;
        
    
        if (!isNaN(buttonValue) || buttonValue === '.') {
            if (currentInput === '0' || shouldResetDisplay) {
                currentInput = buttonValue === '.' ? '0.' : buttonValue;
                shouldResetDisplay = false;
            } else {
                if (buttonValue === '.' && currentInput.includes('.')) return;
                currentInput += buttonValue;
            }
        }
    
        else if (['+', '-', '×', '÷'].includes(buttonValue)) {
            if (operation !== null) calculate();
            previousInput = currentInput;
            operation = buttonValue;
            shouldResetDisplay = true;
        }
    
        else {
            switch (buttonValue) {
                case 'AC':
                    resetCalculator();
                    break;
                case '+/-':
                    currentInput = (parseFloat(currentInput) * -1).toString();
                    break;
                case '%':
                    if (previousInput && operation) {
                        currentInput = (parseFloat(previousInput) * parseFloat(currentInput) / 100).toString();
                        calculate();
                    } else {
                        currentInput = (parseFloat(currentInput) / 100).toString();
                    }
                    break;
                case '=':
                    if (operation) calculate();
                    break;
            }
        }
        
        updateDisplay();
    }
    
    
    buttons.forEach(button => {
        button.addEventListener('click', handleButtonClick);
    });
    
    
    updateDisplay();
    
    
    const scriptTag = document.querySelector('script');
    if (scriptTag && scriptTag.textContent.includes('alert')) {
        scriptTag.textContent = '';
    }
});