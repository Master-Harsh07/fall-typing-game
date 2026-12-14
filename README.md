<div align="center">

# 😊 Emotion Detector

**Your facial expression, read in real time through your webcam!**

🟨 **JavaScript** &nbsp;•&nbsp; 🧠 **face-api.js** &nbsp;•&nbsp; 🌐 **GitHub Pages**

### [▶️ Try It Live](https://master-harsh07.github.io/emotion-detector/)

</div>

---

## 🎮 How to Use

1. Open the live site.
2. Allow camera access when your browser asks.
3. Face the camera in good light.
4. Watch your emotion appear on screen.

## ⚙️ How It Works

The site uses **face-api.js**. A small neural network looks at your face and gives a probability for 7 emotions. The highest one is shown.

| 😐 | 😄 | 😢 | 😠 | 😨 | 🤢 | 😲 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Neutral | Happy | Sad | Angry | Fearful | Disgusted | Surprised |

## 🔒 Privacy

Everything runs in your browser. Video is **never uploaded or stored**.

## 🛠️ Built With

- 🧱 HTML, CSS and JavaScript
- 🧠 face-api.js
- 🌐 GitHub Pages

## 🚀 Run It Locally

```bash
git clone https://github.com/Master-Harsh07/emotion-detector.git
cd emotion-detector
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser and allow camera access.

## 📁 Project Structure

```
emotion-detector/
├── index.html   # page, styles and detection code
└── README.md
```

## ⚠️ Limitations

Results depend on lighting, camera angle and how clearly your face is visible. It is a fun estimate, not a real measure of feelings.

## 🤖 Use of AI for Learning

I used an AI assistant (Claude) as a learning helper to write and format this README.

---

<div align="center">

Made by **Harsh** · ⭐ Star this repo if you enjoyed it!

</div>
