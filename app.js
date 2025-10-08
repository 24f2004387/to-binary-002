document.getElementById('convert-btn').addEventListener('click', function() {
    const numberInput = document.getElementById('number-input').value;
    const binaryOutput = document.getElementById('binary-output');
    const processOutput = document.getElementById('process-output');
    
    if (numberInput === '' || numberInput < 0) {
        binaryOutput.textContent = 'Please enter a valid natural number.';
        processOutput.textContent = '';
        return;
    }

    const number = parseInt(numberInput);
    const binary = number.toString(2);
    binaryOutput.textContent = binary;

    let processSteps = `Step 1: Start with the number ${number}.\n`;
    processSteps += `Step 2: Divide the number by 2 and record the remainder.\n`;
    processSteps += `Step 3: Repeat until the number is 0.\n`;
    processSteps += `Step 4: Read the remainders in reverse order to get the binary representation: ${binary}.`;

    processOutput.textContent = processSteps;
    hljs.highlightElement(processOutput);
});