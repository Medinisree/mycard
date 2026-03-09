// 1. Select the elements from our new HTML structure
const btn = document.getElementById('actionBtn');
const card = document.querySelector('.glass-card');
const profileBorder = document.querySelector('.profile-container');
const subtitle = document.querySelector('.subtitle');

// 2. Define an aesthetic color palette (Pastel/Muted tones)
const aestheticColors = [
    'linear-gradient(90deg, #f3c6a5, #c8b6ff)', // Peach to Lavender
    'linear-gradient(90deg, #a1c4fd, #c2e9fb)', // Soft Blue
    'linear-gradient(90deg, #ff9a9e, #fecfef)', // Soft Pink
    'linear-gradient(90deg, #84fab0, #8fd3f4)'  // Mint to Sky
];

let colorIndex = 0;

// 3. Click Event: Change the button and border colors
btn.addEventListener('click', () => {
    colorIndex = (colorIndex + 1) % aestheticColors.length;
    const newGradient = aestheticColors[colorIndex];

    // Apply the new gradient to the button and profile border
    btn.style.background = newGradient;
    profileBorder.style.background = newGradient;
    
    // Add a small "pop" animation when clicked
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 100);
});

// 4. Advanced "Aesthetic" Feature: 3D Tilt Effect
// This makes the card tilt slightly toward your mouse cursor
document.addEventListener('mousemove', (e) => {
    // Calculate mouse position relative to center of the screen
    let xAxis = (window.innerWidth / 2 - e.pageX) / 30; 
    let yAxis = (window.innerHeight / 2 - e.pageY) / 30;

    // Apply the rotation to the card
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// Reset the card position when the mouse leaves the window
document.addEventListener('mouseleave', () => {
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
});