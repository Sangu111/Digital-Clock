	// script.js

// Update the clock and date display
function updateClock() {
    // Get the current time
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? 'PM' : 'AM';

    // Convert to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // '0' should be '12'

    // Pad hours, minutes, and seconds with leading zeros if needed
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    // Format the time string
    const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;
    // Update the clock display
    document.getElementById('clock').innerText = timeString;

    // Format the date string (e.g., Thursday, September 4, 2025)
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString(undefined, dateOptions);
    // Update the date display
    document.getElementById('date').innerText = dateString;
}

// Get references to the mode toggle button and body
const modeToggle = document.getElementById('mode-toggle');
const body = document.body;

// Listen for clicks on the mode toggle button
modeToggle.addEventListener('click', function() {
    // Toggle the 'light-mode' class on the body
    body.classList.toggle('light-mode');
    // Update the button text based on the current mode
    if (body.classList.contains('light-mode')) {
        modeToggle.textContent = 'Switch to Dark Mode';
    } else {
        modeToggle.textContent = 'Switch to Light Mode';
    }
});

// Update the clock every second
setInterval(updateClock, 1000);

// Initialize the clock and date immediately on page load
updateClock();
