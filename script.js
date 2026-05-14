// Function to handle the Emergency SOS button click
function triggerSOS() {
    // In a real application, this would capture the user's GPS location 
    // and send a ping to the backend server / nearby NCC units.
    
    const userConfirmation = confirm("🚨 EMERGENCY SOS 🚨\n\nAre you sure you want to broadcast an emergency alert to nearby NCC volunteers and authorities?");
    
    if (userConfirmation) {
        // Simulating the action
        alert("Action Confirmed: Your approximate location has been routed to the nearest Battalion Level admin. Volunteers are being notified.");
    } else {
        alert("Emergency SOS cancelled.");
    }
}

// Log to console to ensure script is loaded
console.log("NCC Rakshak system initialized.");