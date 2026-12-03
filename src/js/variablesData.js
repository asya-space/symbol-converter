const alphabet = {
        BINARY: '01',
        OCTAL: '01234567',
        DECIMAL: '0123456789',
        HEX: '0123456789abcdef',
        ALPHA: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
        ALPHA_NUM: '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
        TEXT: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,!?;:^_*-()[]{}"\'',
        EMOJI: '🙂🙃😊😇😉😍😘😎😭😡'
    };

// $ instead of document.querySelector, was initiated bellow
const $ = (selector) => document.querySelector(selector);
const input = $('#input'), 
      targetAlphabetEl = $('#targetAlphabet'), 
      output = $('#output'), 
      statusHint = $('#status');

const state = {
    sourceAlphabet: alphabet.ALPHA, // from alphabet
    targetAlphabet: alphabet.HEX    // to alphabet
}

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

// activity buttons
const convertBtn = $('#convertBtn'),
      swapBtn = $('#swapBtn'),
      copyBtn = $('#copyBtn');

export {
        input, 
        targetAlphabetEl,
        output,
        statusHint,
        state, // instead of let variables
        presets,
        targetAlphabetPresets,
        presetButtons,
        convertBtn,
        swapBtn,
        copyBtn
    };