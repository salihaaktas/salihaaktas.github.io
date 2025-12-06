# 📍 JavaScript Calculator

A fully functional calculator built with plain HTML, CSS, and JavaScript. This project demonstrates complex state management, handling of user input (both mouse and keyboard), and robust error checking.

The calculator features a clean, modern UI with CSS variables, flexbox, and subtle hover/active effects.

![Project Demo GIF](demo2.gif)
*(Demo GIF shows various calculations, use of the 'DE' key, and a keyboard input demo)*

---

### ✨ Key Features

* **Full CRUD Operations:** Handles all basic arithmetic operations (Add, Subtract, Multiply, Divide).
* **Keyboard Support:** Users can type numbers and operators directly from their keyboard, including 'Enter' for equals and 'Backspace' for 'DE'.
* **Error Handling:** Invalid operations (e.g., "5 * / 3") are caught using a `try...catch` block and display a "Hata" (Error) message instead of crashing the app.
* **Input Logic:** Prevents users from entering multiple operators consecutively.
* **Clean UI:** Modern design using CSS variables and flexbox for layout.

---

### 🛠️ Technologies Used

* **HTML5:** For the calculator's grid structure.
* **CSS3:** For styling, variables (`:root`), flexbox layout, and button effects (`:active`).
* **JavaScript (ES6+):**
    * `addEventListener` for all mouse clicks and `window.addEventListener('keydown')` for keyboard input.
    * `keyToButtonMap` object to map keyboard keys to DOM elements.
    * `new Function()` (similar to `eval()`) to safely evaluate the mathematical string.
    * `try...catch` block for robust error handling.
    * String manipulation (`slice`, `replace`) to manage the display text.