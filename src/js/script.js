'use strict'
import { initStarsBackground } from './canvas.js';
import { 
        input, 
        targetAlphabetEl,
        output,
        statusHint,
        state,
        presets,
        targetAlphabetPresets,
        presetButtons,
        convertBtn,
        swapBtn,
        copyBtn
    } from './variablesData.js';

import { convert, renderResult } from './convertFunc.js';
import { highlightButton, renderPresetRow, detectAlphabet } from './UI.js';

initStarsBackground();
function handleConvert() {
    const enterValue = convert(input.value, state.sourceAlphabet, state.targetAlphabet, statusHint);
    renderResult(output, statusHint, enterValue);
}

renderPresetRow(
    presets, 
    value => {
        state.sourceAlphabet = value;
        handleConvert();
    }, 
    presetButtons);

renderPresetRow(
    targetAlphabetPresets, 
    value => {
        state.targetAlphabet = value;
        targetAlphabetEl.value = value;
        handleConvert();
    }, 
    presetButtons);
    
highlightButton(presets, state.sourceAlphabet);
highlightButton(targetAlphabetPresets, state.targetAlphabet);

detectAlphabet(input.value, presetButtons);

convertBtn.addEventListener('click', () => {
    console.log('Clicked');
    handleConvert();
});

input.addEventListener('input', () => {
    const detectedValue = detectAlphabet(input.value, presetButtons);

    if (detectedValue) {
        state.sourceAlphabet = detectedValue;
        highlightButton(presets, detectedValue);
    } else {
        highlightButton(presets, '');
    }
    handleConvert();
});

swapBtn.addEventListener('click', () => {
    const acc = state.sourceAlphabet;                 // safe current value
    state.sourceAlphabet = state.targetAlphabet;      // where to provide value
    state.targetAlphabet = acc;                       // write acc into second field (destination)    
    
    highlightButton(presets, state.sourceAlphabet);
    highlightButton(targetAlphabetPresets, state.targetAlphabet);

    handleConvert();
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
        handleConvert();
    }

    if (input.value === '' && e.code === 'Backspace') {
        input.classList.add('error-placeholder');
        input.placeholder = 'PLEASE FILL THIS FIELD!';
    } else {
        input.placeholder = 'e.g. hello or 101010 or 😍😊';
        input.classList.remove('error-placeholder');
    }
});

handleConvert();