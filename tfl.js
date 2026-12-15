/**
 * @fileoverview This program is a simple example of how to use the TfL API
 * to get the current status of the Tube, Overground, DLR, and TfL Rail (Elizabeth Line)
 */

// API endpoint for current status of Tube, Overground, DLR, and TfL Rail (Elizabeth Line)
var url =
  "https://api.tfl.gov.uk/line/mode/tube,overground,dlr,elizabeth-line/status";

// Reference to the table body where the data will be inserted
var tableBody = document.getElementById("line-status-body");

// Helper function to determine CSS class based on status
function getStatusClass(statusDescription) {
  const status = statusDescription.toLowerCase();
  if (
    status.includes("good service") ||
    status.includes("service is operating")
  ) {
    return "status-good";
  } else if (status.includes("delay") || status.includes("minor")) {
    return "status-delay";
  } else if (
    status.includes("closure") ||
    status.includes("suspended") ||
    status.includes("severe")
  ) {
    return "status-severe";
  }
  return ""; // Default
}

async function getTfLStatus() {
  // Clear the loading message
  tableBody.innerHTML = "";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      // Handle HTTP errors (e.g., 404 or rate limit exceeded)
      throw new Error("HTTP error! Status: " + response.status);
    }

    const data = await response.json();

    // Loop through each line in the returned array
    data.forEach((line) => {
      // Get the name of the line
      const lineName = line.name;

      // The status is in an array called lineStatuses, usually the
      // first element is the most important summary.
      // If the array is empty, we'll use a default message.
      const statusObject = line.lineStatuses[0];

      var statusDescription = "No status information available";
      var statusClass = "";

      if (statusObject) {
        statusDescription = statusObject.statusSeverityDescription;
        statusClass = getStatusClass(statusDescription);
      }

      // Create a new table row element
      const newRow = document.createElement("tr");

      // Populate the row with line name and status
      newRow.innerHTML =
        "<td>" +
        lineName +
        "</td>" +
        '<td class="' +
        statusClass +
        '">' +
        statusDescription +
        "</td>";

      // Append the new row to the table body
      tableBody.appendChild(newRow);
    });
  } catch (error) {
    console.error("TfL Fetch Error:", error);
    tableBody.innerHTML =
      '<tr><td colspan="2" style="color: red;">Error retrieving data: ' +
      error.message +
      ".</td></tr>";
  }
}

// Run the asynchronous function to display the data
getTfLStatus();
