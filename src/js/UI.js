
function highlightButton(container, alphabetValue) {
    const buttons = container.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.value === alphabetValue)
    });
}

function renderPresetRow(container, onPick, arrayBtn) {
    arrayBtn.forEach(button => {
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

function detectAlphabet(text, presetsArray) {
    const chars = [...text];
    if (chars.length === 0) return null;

    const matchPreset = presetsArray.find(preset => {
        const alphabetChars = [...preset.value];
        return chars.every(char => alphabetChars.includes(char));
    });

    return matchPreset ? matchPreset.value : null;
}

export { highlightButton, renderPresetRow, detectAlphabet };

