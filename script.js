const prevDateInput = document.getElementById('prev-date');
const presentDateInput = document.getElementById('present-date');
const resultText = document.getElementById('result-text');

// Set default dates for demonstration
const today = new Date();
const lastYear = new Date();
lastYear.setFullYear(today.getFullYear() - 1);

presentDateInput.valueAsDate = today;
prevDateInput.valueAsDate = lastYear;

// Function to calculate the difference
function calculateDifference() {
    const date1 = new Date(prevDateInput.value);
    const date2 = new Date(presentDateInput.value);

    // Check if both dates are valid
    if (isNaN(date1.getTime()) || isNaN(date2.getTime())) {
        resultText.innerHTML = "Please select both dates";
        return;
    }

    // Ensure Date 1 is earlier than Date 2
    let startDate = date1 < date2 ? date1 : date2;
    let endDate = date1 < date2 ? date2 : date1;

    // --- Calculate Time Differences ---
    const diffTime = Math.abs(endDate - startDate);
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMinutes = Math.floor(diffTime / (1000 * 60));
    
    // --- Calculate Years, Months, Days precisely ---
    let years = endDate.getFullYear() - startDate.getFullYear();
    let months = endDate.getMonth() - startDate.getMonth();
    let days = endDate.getDate() - startDate.getDate();

    // Adjust days if negative
    if (days < 0) {
        months--;
        // Get the number of days in the previous month of the end date
        const prevMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 0);
        days += prevMonth.getDate();
    }

    // Adjust months if negative
    if (months < 0) {
        years--;
        months += 12;
    }

    // Format the output
    resultText.innerHTML = `
        <div class="result-title">Result</div>
        <div style="font-size: 1.2rem; font-weight: 700;">
            ${years} Years, ${months} Months, ${days} Days<br>
            <span style="font-size: 1rem; font-weight: 400; color: #ccc;">
                ${totalWeeks.toLocaleString()} Weeks | ${totalDays.toLocaleString()} Days<br>
                ${totalMinutes.toLocaleString()} Minutes
            </span>
        </div>
    `;
}

// Add event listeners to inputs
prevDateInput.addEventListener('change', calculateDifference);
presentDateInput.addEventListener('change', calculateDifference);

// Initial calculation on load
calculateDifference();
