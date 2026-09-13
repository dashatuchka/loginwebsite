# Login / Registration Interface

An interactive, glassmorphism-styled authentication popup interface featuring smooth sliding transitions between login and registration forms, keyboard arrow navigation, and floating label inputs.

## 🛠 Tech Stack
* **HTML5** - Semantic form structure, input validation attributes (`required`), and popup container wrappers.
* **CSS3** - Glassmorphism effects (`backdrop-filter`), flexbox alignment, animated navigation underlines, and form translation transforms.
* **JavaScript (Vanilla)** - Toggle state management (`active` / `active-popup` classes) and keyboard arrow navigation (`ArrowUp` / `ArrowDown` equivalents via keycode mapping).
* **Google Fonts** - Poppins typography scale.

## 🚀 How to Run Locally
1. Clone or download the project files into a single directory.
2. Ensure you have an `images/background.jpg` asset inside an `images/` subfolder (or update the background path in `style.css`).
3. Open `index.html` in your browser or run via a local development server (e.g., Live Server).

## 📂 Project Structure
* `index.html` - Main layout containing the navigation header, modal wrapper, login form, and registration form.
* `style.css` - Styling for glassmorphism card, floating labels, hover animations, and sliding form viewports.
* `script.js` - Event listeners for popup toggle, form switching, and vertical keyboard arrow input traversal.