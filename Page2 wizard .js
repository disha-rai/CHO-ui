// =========================================================
// Page: Manual Entry Wizard (13 steps)
// =========================================================

const TOTAL_STEPS = 13;
let currentStep = 1;

document.addEventListener("DOMContentLoaded", function () {
  initStepper();
  initTooltips();
  populateDateOfIssue();
  initScrollFabs();
  initNavButtons();
});

// ---------------------------------------------------------
// Stepper circles: click to jump to a step, active state,
// and show the label only next to the active circle.
// ---------------------------------------------------------
function initStepper() {
  const circles = document.querySelectorAll(".cp-step-circle-wrap");
  circles.forEach((circle) => {
    circle.addEventListener("click", function () {
      const stepNum = parseInt(circle.dataset.step, 10);
      goToStep(stepNum);
    });
  });
}

function goToStep(stepNum) {
  if (stepNum < 1 || stepNum > TOTAL_STEPS) return;

  currentStep = stepNum;

  // Update circle active states + labels
  document.querySelectorAll(".cp-step-circle-wrap").forEach((circle) => {
    const isActive = parseInt(circle.dataset.step, 10) === stepNum;
    circle.classList.toggle("active", isActive);
  });

  // Show only the matching step content panel
  document.querySelectorAll(".cp-step-panel").forEach((panel) => {
    panel.classList.toggle("d-none", parseInt(panel.dataset.step, 10) !== stepNum);
  });

  // Scroll step content back to top when switching steps
  const stepContent = document.querySelector(".cp-step-content");
  if (stepContent) stepContent.scrollTop = 0;

  // BACKEND: If each step's data should be validated or saved before
  // moving on, call the relevant save/validate API here (e.g.
  // POST /api/course-plan/draft/step/{n}) before allowing navigation.
}

// ---------------------------------------------------------
// Tooltips on hover for non-active circles (shows step name)
// ---------------------------------------------------------
function initTooltips() {
  const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipTriggerList.forEach((el) => new bootstrap.Tooltip(el));
}

// ---------------------------------------------------------
// DATE OF ISSUE dropdown: populate with today + next 6 days
// (matches the screenshot showing a run of consecutive dates)
// ---------------------------------------------------------
function populateDateOfIssue() {
  const select = document.getElementById("dateOfIssue");
  if (!select) return;

  select.innerHTML = "";
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const formatted = formatDate(d);

    const option = document.createElement("option");
    option.value = formatted;
    option.textContent = formatted;
    select.appendChild(option);
  }

  // BACKEND: Confirm whether "Date of Issue" should be limited to a fixed
  // range like this, or should allow full date selection via a date picker,
  // and whether the valid range should be validated/enforced server-side.
}

function formatDate(date) {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

// ---------------------------------------------------------
// Floating scroll-to-top / scroll-to-bottom buttons
// ---------------------------------------------------------
function initScrollFabs() {
  const upBtn = document.getElementById("scrollUpFab");
  const downBtn = document.getElementById("scrollDownFab");
  const stepContent = document.querySelector(".cp-step-content");
  if (!upBtn || !downBtn || !stepContent) return;

  upBtn.addEventListener("click", () => {
    stepContent.scrollTo({ top: 0, behavior: "smooth" });
  });

  downBtn.addEventListener("click", () => {
    stepContent.scrollTo({ top: stepContent.scrollHeight, behavior: "smooth" });
  });
}

// ---------------------------------------------------------
// Previous / Next buttons
// ---------------------------------------------------------
function initNavButtons() {
  const prevBtn = document.getElementById("wizardPrevBtn");
  const nextBtn = document.getElementById("wizardNextBtn");

  prevBtn.addEventListener("click", () => {
    if (currentStep === 1) {
      // Step 1's Previous goes back to the starting method page.
      window.location.href = "page1-start.html";
      return;
    }
    goToStep(currentStep - 1);
  });

  nextBtn.addEventListener("click", () => {
    // BACKEND: Validate required fields for the current step before
    // allowing the user to proceed (e.g. School, Dept, Program, Course
    // Title/Code, Credit Structure, etc.). Show inline errors as needed.
    goToStep(currentStep + 1);
  });
}