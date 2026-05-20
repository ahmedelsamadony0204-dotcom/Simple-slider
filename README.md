# Image Gallery

A simple and responsive Image Gallery built using HTML, CSS, Bootstrap, and Vanilla JavaScript.  
The application allows users to preview images dynamically by clicking on thumbnails.

---

##  Features

- Dynamic image preview
- Clickable image thumbnails
- Responsive layout using Bootstrap
- Smooth and simple user experience
- Easy to customize with more images

---

##  Technologies Used

- HTML5
- CSS3
- Bootstrap 5
- JavaScript (ES6)

---

## 📂 Project Structure

```bash
Image-Gallery/
│
├── index.html
│
├── css/
│   ├── style.css
│   ├── bootstrap.min.css
│   └── all.min.css
│
├── js/
│   └── script.js
│
├── img/
│   ├── portfolio-1.jpg
│   ├── portfolio-2.jpg
│   ├── portfolio-3.jpg
│   ├── portfolio-4.jpg
│   └── portfolio-5.jpg
│
└── README.md
```

---

##  How It Works

- The main image is displayed at the top.
- Multiple thumbnail images are displayed below.
- When the user clicks on any thumbnail:
  - JavaScript captures the clicked image
  - Gets its `src` attribute
  - Updates the main image dynamically

---

##  UI Components

###  Main Image
- Displays the currently selected image

###  Thumbnail Images
- Clickable preview images
- Dynamically update the main image

---

##  Learning Outcomes

Through this project, I practiced:

- DOM Manipulation
- Event Listeners
- Working with Images in JavaScript
- `getAttribute()` & `setAttribute()`
- Loops in JavaScript
- Responsive Design
- Dynamic UI Updates

---

## 🐞 Possible Improvements

- Add image transition animations
- Add next & previous buttons
- Add lightbox effect
- Add active thumbnail styling
- Add keyboard navigation
- Add autoplay slideshow
- Add image captions

---

## 💡Core JavaScript Logic

```js
imageItem[i].addEventListener("click", function(e) {
  var clickItem = e.target
  var imgSrc = clickItem.getAttribute("src")
  mainImage.setAttribute("src", imgSrc)
})
```

This code:
1. Detects the clicked image
2. Gets its source path
3. Updates the main image dynamically

---

## ▶️ Run The Project

1. Clone the repository

```bash
git clone YOUR_REPOSITORY_LINK
```

2. Open `index.html` in your browser

---

##  Author

Ahmed Hany

- Front-End Developer
- Learning React & Modern Web Development