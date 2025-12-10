// A simple function to alert the user when they submit the placeholder form
document.addEventListener('DOMContentLoaded', () => {
    const joinForm = document.getElementById('join-form');

    if (joinForm) {
        joinForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Stop the default form submission

            // In a real application, you would send this data to a server
            const emailInput = this.querySelector('input[type="email"]').value;
            console.log("Attempted sign up with:", emailInput);

            alert(`Thank you for your interest, ${emailInput}! For a live site, your information would now be stored and verified.`);
            
            // Clear the form after a successful fake submission
            this.reset();
        });
    }
});