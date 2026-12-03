'use strict'
import { initStarsBackground } from "./canvas.js";
initStarsBackground();

window.addEventListener('DOMContentLoaded', () => {
    const alphabet = {
        BINARY: '01',
        OCTAL: '01234567',
        DECIMAL: '0123456789',
        HEX: '0123456789abcdef',
        ALPHA: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
        ALPHA_NUM: '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
        TEXT: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,!?;:-()[]{}"\'',
        EMOJI: '🙂🙃😊😇😉😍😘😎😭😡'
    };

    function convert(input, userAlphabet, targetAlphabetAlphabet) {
        if (userAlphabet.length === 0 || targetAlphabetAlphabet.length === 0) {
            throw new Error('Choose alphabet from the list, please');
        }

        // new Set([...anyAlphabet]) was sent from targetAlphabet alphabet (convert button) and 
        // looks like this
        /* Set(10) {'🙂', '🙃', '😊', '😇', '😉', …}
        [[Entries]]
        0: "🙂"
        1: "🙃"
        2: "😊"
        3: "😇"
        4: "😉"
        5: "😍"
        6: "😘"
        7: "😎"
        8: "😭"
        9: "😡"
        size: 10 // <=
        */ 

        // new Set checks unique of symbols

        if ((new Set([...userAlphabet])).size !== [...userAlphabet].length) {
            throw new Error('Initial alphabet cannot have repeating symbols');
        }

        if ((new Set([...targetAlphabetAlphabet])).size !== [...targetAlphabetAlphabet].length) {
            throw new Error('targetAlphabet alphabet has repeating symbols');
        }

        if (input.length === 0) return '';

        // transform length of alphabet into BigInt type for correct work of convertation
        const fromBase = BigInt([...userAlphabet].length),
              toBase = BigInt([...targetAlphabetAlphabet].length);

        let decimal = 0n;
        const inputArray = [...input];
        inputArray.forEach(char => {
            // check that all symbols are correct according to choosing alphabet system
            if (!userAlphabet.includes(char)) {
                throw new Error(`No symbol ${char} in original alphabet`);
            };
            // transform input string to one big decimal number
            const digit = BigInt([...userAlphabet].indexOf(char));
            decimal = decimal * fromBase + digit;
        });

        if (decimal === 0n) return [...targetAlphabetAlphabet][0];

        // transform my big number (look above) into string
        let result = '';
        const targetAlphabetArray = [...targetAlphabetAlphabet];
        while (decimal > 0n) {
            const remOfNumber = Number(decimal % toBase);
            result = targetAlphabetArray[remOfNumber] + result;
            decimal = decimal / toBase;
        };

        return result;
    };

    // UI
    const $ = selector => document.querySelector(selector),
          input = $('#input'),
          targetAlphabetEl = $('#targetAlphabet'),
          output = $('#output'),
          statusHint = $('#status');
    
    let sourceAlphabet = alphabet.ALPHA; // from alphabet
    let targetAlphabet = alphabet.HEX; // to alphabet

    const presets = $('#presets'),
      targetAlphabetPresets = $('#targetPresets'),
      presetButtons = [
                        { 
                            label: 'Binary',
                            value: alphabet.BINARY
                        },
                        { 
                            label: 'Octal',
                            value: alphabet.OCTAL
                        },
                        { 
                            label: 'Decimal',
                            value: alphabet.DECIMAL
                        },
                        {
                            label: 'Hex',
                            value: alphabet.HEX 
                        },
                        {
                            label: 'Alphabet (just letters, upper and lower)',
                            value: alphabet.ALPHA
                        },
                        {
                            label: 'Alphanumeric',
                            value: alphabet.ALPHA_NUM
                        },
                        {
                            label: 'Convert any normal text',
                            value: alphabet.TEXT
                        },
                        {
                            label: 'Emoji (10)',
                            value: alphabet.EMOJI
                        },
                    ];
    
    function highlightButton(container, alphabetValue) {
        const buttons = container.querySelectorAll('.btn');
        buttons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.value === alphabetValue)
        })
    }

    function renderPresetRow(container, onPick) {
        presetButtons.forEach(button => {
            const btn = document.createElement('button');
            btn.className = 'btn';
            btn.textContent = button.label;
            btn.dataset.value = button.value;

            btn.addEventListener('click', () => {
                onPick(button.value);
                highlightButton(container, button.value);
            });
            container.appendChild(btn);
        })
    };

    renderPresetRow(presets, value => {
        sourceAlphabet = value;
        startConvert();
    });

    renderPresetRow(targetAlphabetPresets, value => {
        targetAlphabet = value;
        targetAlphabetEl.value = value;
        startConvert();
    });

    // Preview
    
    highlightButton(presets, sourceAlphabet);
    highlightButton(targetAlphabetPresets, targetAlphabet);

    // Activity
    // $ instead of document.querySelector, was initiated above
    const convertBtn = $('#convertBtn'),
          swapBtn = $('#swapBtn'),
          copyBtn = $('#copyBtn');

    function detectAlphabet(text) {
        const chars = [...text];
        if (chars.length === 0) return null;

        const matchPreset = presetButtons.find(preset => {
            const alphabetChars = [...preset.value];
            return chars.every(char => alphabetChars.includes(char));
        });

        return matchPreset ? matchPreset.value : null;
    }

    function startConvert() {
        output.classList.remove('error');
        statusHint.textContent = '_';
        try {
            const enterValue = convert(input.value, sourceAlphabet, targetAlphabet);
            output.textContent = enterValue;
            statusHint.textContent = 'Cool!';
        } catch(e) {
            output.textContent = e.message || String(e);
            output.classList.add('error');
            statusHint.textContent = 'Error :(';
        }
    };

    convertBtn.addEventListener('click', startConvert);

    input.addEventListener('input', () => {
        const detectedValue = detectAlphabet(input.value);

        if (detectedValue) {
            sourceAlphabet = detectedValue;
            highlightButton(presets, detectedValue);
        } else {
            highlightButton(presets, '');
        }
        startConvert();
    })

    swapBtn.addEventListener('click', () => {
        const acc = sourceAlphabet;                 // safe current value
        sourceAlphabet = targetAlphabet;            // where to provide value
        targetAlphabet = acc;                       // write acc into second field (destination)    
        
        highlightButton(presets, sourceAlphabet);
        highlightButton(targetAlphabetPresets, targetAlphabet);

        startConvert();
    });

    copyBtn.addEventListener('click', async () => {
        try {
            // browser API
            await navigator.clipboard.writeText(output.textContent || '');
            statusHint.textContent = 'Copied';
        } catch {
            statusHint.textContent = 'Copy failed';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.code === 'Enter' && !e.shiftKey) {
            startConvert();
        }

        if (input.value === '' && e.code === 'Backspace') {
            input.classList.add('error-placeholder');
            input.placeholder = 'PLEASE FILL THIS FIELD!';
        } else {
            input.placeholder = 'e.g. hello or 101010 or 😍😊';
            input.classList.remove('error-placeholder');
        }
    });

    startConvert();
})