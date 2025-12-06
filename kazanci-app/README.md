# 📍 Wavy Text Hover Effect

A visually engaging text animation project built entirely with **HTML and pure CSS**. This project showcases CSS animations, transitions, and text styling to create a dynamic "wavy" effect when the user hovers over each letter.

The design is also **responsive**, adapting font size and letter spacing for mobile devices using `@media` queries.

![Project Demo GIF](demo3.gif)
*(Demo GIF shows the mouse hovering over each letter of "KAZANCI")*

---

### 🛠️ Technologies Used

* **HTML5:** For the semantic structure, with each letter wrapped in a `<span>` tag.
* **CSS3:**
    * `display: flex` for centering the content.
    * `transform: scale() rotate()` to create the hover animation.
    * `transition` for the smooth animation effect.
    * `text-shadow` for the glowing hover effect.
    * `cursor: pointer` to indicate interactivity.
    * `@media` queries to ensure responsiveness on smaller screens.

---

### 📖 What I Learned from this Project

* How to create complex and visually appealing animations using only CSS transitions and pseudo-classes (`:hover`).
* How to structure HTML (`<span>` tags) to allow for individual element styling and animation.
* Implementing `vw` (viewport width) units for fluid typography that scales with the screen size.