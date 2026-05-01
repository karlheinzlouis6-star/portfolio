document.addEventListener("DOMContentLoaded", () => {

  const words = [
    "Web Developer",
    "Frontend Builder",
    "Future AI Engineer",
    "Problem Solver"
  ];

  let wordIndex = 0;
  let letterIndex = 0;
  let currentText = "";

  const typingText = document.getElementById("typing-text");

  function type() {
    if (letterIndex < words[wordIndex].length) {
      currentText += words[wordIndex][letterIndex];
      typingText.textContent = currentText;
      letterIndex++;
      setTimeout(type, 100);
    } else {
      setTimeout(erase, 1200);
    }
  }

  function erase() {
    if (letterIndex > 0) {
      currentText = words[wordIndex].substring(0, letterIndex - 1);
      typingText.textContent = currentText;
      letterIndex--;
      setTimeout(erase, 50);
    } else {
      wordIndex = (wordIndex + 1) % words.length;
      currentText = "";
      setTimeout(type, 200);
    }
  }

  type();
});

.hero-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 60px 8%;
}

/* LEFT SIDE */
.hero-left {
  max-width: 600px;
}

.hero-left h1 {
  font-size: 55px;
}

.hero-left span {
  color: #a855f7; /* purple */
}

.buttons {
  margin-top: 20px;
  display: flex;
  gap: 15px;
}

.primary {
  background: #a855f7;
  color: white;
}

.secondary {
  background: transparent;
  border: 1px solid #a855f7;
  color: #a855f7;
}

/* RIGHT SIDE IMAGE */
.hero-right {
  position: relative;
}

.image-wrapper {
  position: relative;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  overflow: hidden;
}

/* IMAGE */
.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* GLOW EFFECT */
.image-wrapper::before {
  content: "";
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  background: radial-gradient(circle, #a855f7, transparent);
  z-index: -1;
  filter: blur(25px);
}