document.getElementById('calculate').addEventListener('click', function() {
    const num1 = parseInt(document.getElementById('number1').value);
    const num2 = parseInt(document.getElementById('number2').value);
    const sum = num1 + num2;
    const binarySum = sum.toString(2);
    document.getElementById('binary-sum').textContent = binarySum;
    document.title = `Sum: ${binarySum}`;
    hljs.highlightAll();
});