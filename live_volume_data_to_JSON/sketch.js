let bridge; // Connection to SerialBridge app
let currentData = ""; // Box to store Arduino data
let saveHundredMillis = 1; // How often to save (starts at 1 minute)
let timeSlider; // Variable to store our slider
let savedData = []; // Empty list to store all our saved data
let intervalId;

function setup() {
    createCanvas(600, 400); // Make a canvas 400 wide, 300 tall
    
    bridge = new SerialBridge(); // Start connection to SerialBridge
    bridge.onData('arduino_1', function(data) { // When data comes from device_1
        currentData = data.trim(); // Put it in our box and remove extra spaces
    });
    
    
    let startBtn = createButton("Start Saving"); // Create start button
    startBtn.position(20, 180); // Position the button
    startBtn.mousePressed(startSaving); // When clicked, run startSaving function

    let stopBtn = createButton("Stop Saving");
    stopBtn.position(245, 180);
    stopBtn.mousePressed(stopSaving);
    
    let downloadBtn = createButton("Download JSON"); // Create download button
    downloadBtn.position(120, 180); // Position next to start button
    downloadBtn.mousePressed(downloadData); // When clicked, run downloadData function
}

function startSaving() {
    let milliseconds = saveHundredMillis * 100; // Convert minutes to milliseconds
    intervalId ??= setInterval(saveCurrentData, milliseconds); // Run saveCurrentData every X milliseconds
    console.log("Started saving"); // Tell us it started
}

function stopSaving() {
    savedData.length = 0;
    clearInterval(intervalId);
    intervalId = null;
    console.log("Stopped saving");
}

function saveCurrentData() {
    if (currentData) { // Only save if we have data
        let dataEntry = { // Create a JSON object with our data
            timestamp: new Date().toISOString(), // Current time
            value: currentData, // The Arduino data
            reading: savedData.length + 1 // Reading number
        };
        
        savedData.push(dataEntry); // Add this data to our list
        console.log("Saved:", dataEntry); // Show what we saved
    }
}

function downloadData() {
    if (savedData.length > 0) { // Only download if we have data
        saveJSON(savedData, 'sensor-data.json'); // Save as JSON file
        console.log("Downloaded " + savedData.length + " readings!"); // Tell us it worked
    }
}

function volumeDisplay() {
    fill(currentData*2,255-currentData*2,0);
    rect(450,350,50,-currentData*2);
}

function draw() {


    background(0); // Green background
    volumeDisplay();
    fill(255);
    textSize(15); // Change font size
    text("Current Volume: " + currentData, 20, 50); // Show live data
    text("Total saved: " + savedData.length, 20, 110); // Show how many we saved
}