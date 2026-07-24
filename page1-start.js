// =========================================================
// Page: Start Page (How would you like to build the Course Plan?)
// =========================================================

document.addEventListener("DOMContentLoaded", function () {
  const programSelect = document.getElementById("programSelect");
  const autofillBtn = document.getElementById("autofillBtn");
  const manualEntryBtn = document.getElementById("manualEntryBtn");

  // ---------- Smart Auto-Fill button ----------
  autofillBtn.addEventListener("click", function () {
    const selectedValue = programSelect.value;

    // Client-specified validation: if nothing is selected, show native alert
    if (!selectedValue) {
      alert("Please select BCA or MCA first.");
      return;
    }

    // A program IS selected -> per client instructions "nothing happens" for now.
    // BACKEND: On autofill click (with a program selected), call API to fetch
    // pre-filled course details for the selected program (e.g. GET /api/programs/:id/autofill)
    // and redirect to the manual entry / course plan form page with the
    // returned data pre-populated.
  });

  // ---------- Manual Entry button ----------
  manualEntryBtn.addEventListener("click", function () {
    // Navigate to the next step (Manual course entry page).
    // File name is a placeholder until the next screenshot/page is built.
    window.location.href = "page2-manual-entry.html";

    // BACKEND: No data submission needed here — this is just page navigation.
    // If a session/draft course plan needs to be initialized on the server
    // when starting manual entry, call that API here before redirecting.
  });
});