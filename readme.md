# Glassdoor Unlocker (Learning Project)

🚀 A small **learning project** where I built a Chrome extension that modifies the Glassdoor website.  
The extension runs a script on every page load that removes the login popup/overlay and restores scrolling, so the page becomes usable without logging in.

⚠️ **Note:** This project is created **only for educational purposes** to learn how to build browser extensions.  
It is **not intended for production use** or to bypass site restrictions.



## ✨ Features
- Automatically removes the Glassdoor "Hardsell" login overlay
- Unlocks scrolling on the page
- Runs automatically on every page load
- Lightweight content script



## 📂 Project Structure

```
my-extension/
├── manifest.json
├── content-script.js
```



## 📖 Learning Goals
This project was created to learn:
- How to set up a browser extension
- How to inject content scripts into webpages
- How to manipulate the DOM using JavaScript
- How to run scripts on page load



## 🚀 Setup (for local testing)
1. Clone this repository.
2. Open your browser’s Extensions page:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
3. Enable **Developer mode**.
4. Click **Load unpacked** and select this project folder.
5. Visit any Glassdoor page → after 5 seconds, the login popup will be removed and the page will be scrollable.



## 📜 Disclaimer
This project is strictly for **educational purposes only**.  
Respect the terms of service of any website you visit.  
Do **not** use this for commercial purposes.

