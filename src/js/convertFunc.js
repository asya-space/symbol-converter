function convert(input, userAlphabet, targetAlphabet, hint) {
    if (userAlphabet.length === 0 || targetAlphabet.length === 0) {
        hint.textContent = 'Enter any text and choose convertion system below';
        throw new Error('Choose alphabet from the list, please');
    }

    if ((new Set([...targetAlphabet])).size !== [...targetAlphabet].length) {
        hint.textContent = 'Alphabet has repeating symbols';
        throw new Error('Alphabet has repeating symbols');
    }

    if (input.length === 0) return '';

    // transform length of alphabet into BigInt type for correct work of convertation
    const fromBase = BigInt([...userAlphabet].length),
            toBase = BigInt([...targetAlphabet].length);

    let decimal = 0n;
    const inputArray = [...input];
    inputArray.forEach(char => {

        // check that all symbols are correct according to choosing alphabet system
        if (!userAlphabet.includes(char)) {
            hint.textContent = 'ERROR: choose correct alphabet for your text, please';
            throw new Error(`No symbol ${char} in original alphabet`);
        };

        // transform input string to one big decimal number
        const digit = BigInt([...userAlphabet].indexOf(char));
        decimal = decimal * fromBase + digit;
    });

    if (decimal === 0n) return [...targetAlphabet][0];

    // transform my big number (look above) into string
    let result = '';
    const targetAlphabetArray = [...targetAlphabet];
    while (decimal > 0n) {
        const remOfNumber = Number(decimal % toBase);
        result = targetAlphabetArray[remOfNumber] + result;
        decimal = decimal / toBase;
    };

    return result;
};

function renderResult(output, hint, enterValue) {
    output.classList.remove('error');
    hint.textContent = '_';
    try {
        output.textContent = enterValue;
        hint.textContent = 'Cool!';
    } catch(e) {
        output.textContent = e.message || String(e);
        output.classList.add('error');
        hint.textContent = 'Error :(';
    }
};

export { convert, renderResult };