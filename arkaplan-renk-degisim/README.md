# 📍 Persistent Background Color Changer

This is a simple frontend project that allows a user to change the background color of the page by clicking one of the three buttons (Red, Blue, Black).

The key feature of this project is the use of **`localStorage`**. The user's color choice is saved in the browser, so the background color preference persists even after the page is refreshed or closed.

![Project Demo GIF](demo1.gif)
*(Demo GIF shows selecting a color, and then **reloading the page** to prove the color is saved)*

---

### 🛠️ Technologies Used

* **HTML5:** For the basic structure and the buttons.
* **CSS3:** For basic styling and layout (flexbox).
* **JavaScript (ES6+):**
    * `getElementById` to select the buttons.
    * `addEventListener` to handle click events.
    * `document.body.style` to change the background color.
    * `localStorage.setItem()` to save the user's choice.
    * `localStorage.getItem()` to retrieve the saved choice on page load.

---

### 📖 What I Learned from this Project

This project was a great exercise in:

* Handling basic DOM manipulation.
* Understanding and implementing **browser storage** with `localStorage`.
* Creating a function that runs on page load (`storageBackground`) to check for saved user preferences.