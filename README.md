# 🕰️ Hybrid Clock

A futuristic, high-performance **Hybrid Clock** that combines the classic elegance of an Analog interface with the precision of a Digital display. Built using **Vanilla JavaScript** and **Modern CSS Logic**.

## Screenshots

![main](screenshots/clock.png)


## ✨ Key Features
* **💎 Glassmorphism Design:** A premium frosted-glass aesthetic using `backdrop-filter` and semi-transparent layers.
* **🌀 Smart Analog Movement:** Hour hand rotation is calculated based on minutes `hh + (mm/12)` for realistic movement.
* **📱 Integrated Digital Display:** Real-time digital clock and date stamps within the analog body.
* **⚙️ Efficient CSS Logic:** Used CSS Variables (`--i`) to mathematically position hour indicators, reducing redundant code.
* **🔋 Performance Optimized:** Minimal DOM manipulation for smooth 60fps hand transitions.

## 🛠️ Technical Implementation
* **Math Logic:** `360deg / 60 units` logic for Second and Minute hands.
* **CSS Properties:** Custom variables and `transform-origin` for precise rotation.
* **JavaScript:** `setInterval` function running every 1000ms to synchronize with the system clock.
