# 📚 English Janala Vocabulary App

An interactive and user-friendly vocabulary learning application where users can explore words by lessons, view detailed meanings, save important words, and listen to pronunciation using built-in voice features.

---

## 🔗 Live Demo

🌐 **Visit the App:**
👉 https://mahafujur80.github.io/English_Janala_Vocabulary/

---

## 🚀 Features

### 🔢 Levels & Lessons

* Dynamically load lesson buttons from API
* Display all lessons on page load
* Clean, center-aligned UI based on Figma design

---

### 🧠 Vocabulary Cards

* Default instructional message shown initially
* Load words based on selected lesson (API-02)
* Display vocabulary in structured card format:

  * Word
  * Meaning
  * Pronunciation
* Show **"No Word Found"** message when data is unavailable

---

### 🎯 Active Level Indicator

* Highlight selected lesson button
* Apply distinct styling to indicate active state

---

### 📖 Word Details Modal

* Open detailed modal on clicking info icon
* Load additional data from API-03
* Display:

  * Word with pronunciation
  * Example sentence
  * Synonyms
* Includes **"Complete Learning"** button to close modal

---

### ⚠️ Smart Data Handling

* Prevent display of `undefined` or `null` values
* Show meaningful fallback content when data is missing

---

### ⏳ Loading Experience

* Smooth loading spinner while fetching API data

---

### 🔍 Search Functionality

* Real-time search using input field
* Dynamically filter vocabulary results
* Reset active lesson selection during search

---

### 🔊 Voice Pronunciation

* Listen to correct pronunciation using Web Speech API
* Triggered via sound icon

```js id="p9x2kd"
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN";
  window.speechSynthesis.speak(utterance);
}
```

---

## 🛠️ Technology Stack

* **HTML**
* **CSS** (Tailwind CSS / DaisyUI)
* **JavaScript (Vanilla)**

---

## 📌 Project Overview

This project showcases modern frontend development practices including dynamic data rendering, API integration, UI state management, and enhanced user interaction features like search, saving data, and voice-based pronunciation.

It is designed to provide a smooth and engaging vocabulary learning experience.

---
