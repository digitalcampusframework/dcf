// Print handler JavaScript for native disclosure elements

// Store disclosure elements that are closed before printing
// so their original state can be restored afterward.
let closedDetails = [];

// Expand closed disclosure elements before printing.
window.addEventListener('beforeprint', () => {

    // Prevent subsequent beforeprint events from overwriting
    // the original state of the disclosure elements.
    if (closedDetails.length) {
        return;
    }

    // Collect all currently closed disclosure elements.
    closedDetails = Array.from(
        document.querySelectorAll('details:not([open])'),
    );

    // Open each closed disclosure element to expose
    // its contents in the printed document.
    closedDetails.forEach((details) => {
        details.open = true;
    });

});

// Restore disclosure elements after printing or
// dismissing the print preview.
window.addEventListener('afterprint', () => {

    // Close only the disclosure elements that were
    // programmatically opened before printing.
    closedDetails.forEach((details) => {
        details.open = false;
    });

    // Clear the stored elements for subsequent print requests.
    closedDetails = [];

});
