//your JS code here. If required.
const form = document.querySelector("form");
const fontSizeInput = document.getElementById("fontsize");
const fontColorInput = document.getElementById("fontcolor");

// Function to get a cookie
function getCookie(name) {
  const cookies = document.cookie.split("; ");

  for (let cookie of cookies) {
    const [key, value] = cookie.split("=");

    if (key === name) {
      return decodeURIComponent(value);
    }
  }

  return null;
}

// Get saved preferences
const savedFontSize = getCookie("fontsize");
const savedFontColor = getCookie("fontcolor");

// Apply saved font size
if (savedFontSize) {
  document.documentElement.style.setProperty(
    "--fontsize",
    savedFontSize + "px"
  );

  fontSizeInput.value = savedFontSize;
}

// Apply saved font color
if (savedFontColor) {
  document.documentElement.style.setProperty(
    "--fontcolor",
    savedFontColor
  );

  fontColorInput.value = savedFontColor;
}

// Save preferences
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const fontSize = fontSizeInput.value;
  const fontColor = fontColorInput.value;

  // Save in cookies
  document.cookie =
    "fontsize=" + encodeURIComponent(fontSize) + "; max-age=31536000; path=/";

  document.cookie =
    "fontcolor=" + encodeURIComponent(fontColor) + "; max-age=31536000; path=/";

  // Apply immediately
  document.documentElement.style.setProperty(
    "--fontsize",
    fontSize + "px"
  );

  document.documentElement.style.setProperty(
    "--fontcolor",
    fontColor
  );
});