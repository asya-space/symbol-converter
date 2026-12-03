# 🌐 
Universal Alphabet Converter

<p>A web-based converter that transforms values between different alphabet systems, including binary, octal, decimal, hexadecimal, text, alphanumeric sets, and even emoji alphabets.</p>
<p>I spent a long time solving a Codewars kata about base conversion, got curious about the idea, and ended up turning that algorithm into a full web application.</p>
<img width="100%" height="886" alt="image" src="https://github.com/user-attachments/assets/3c1c36c6-9b7f-43f9-80da-01aaaf609031" />



## ✨ Features

- 🔢 Convert between multiple predefined alphabets
- ⚡ Automatic source alphabet detection
- 📋 Support for very large values using JavaScript BigInt
- 👍 Copy results directly to clipboard
- 🤳🏼 Responsive and interactive UI
- 🙂‍↔️ Emoji alphabet conversion
- 🎨 Animated star background built with HTML Canvas

  <br>
  
## ⚙️ Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES Modules)
- Canvas API
- BigInt

<br>

## How it works

<p>The converter treats each alphabet as a unique numeral system. Input data is first converted into an internal decimal representation using BigInt and then transformed into the target alphabet.</p>

<p>Because the conversion logic is based on custom alphabets, the application can work with traditional numeral systems as well as arbitrary character sets such as text-based alphabets and emojis.</p>

---
Deploy: [Click me!](https://asya-space.github.io/symbol-converter/)

Example:
```
hello
↓
316027a
↓
hello
```

The original value can be restored by converting back to the original alphabet.

## Future Improvements

- Custom user-defined alphabets
- Conversion history
- Saved presets
- Additional visual themes
