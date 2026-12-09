const form = document.querySelector("#roomRequestForm");
const message = document.querySelector("#formMessage");
const confirmation = document.querySelector("#confirmation");
const editButton = document.querySelector("#editRequest");
const dateInput = document.querySelector("#requestDate");

// Prevent choosing a date before today.
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
dateInput.min = localToday;

function showError(text) {
  message.textContent = text;
  message.className = "form-message error";
  message.hidden = false;
  confirmation.hidden = true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.hidden = true;
  message.textContent = "";

  if (!form.reportValidity()) {
    showError("Please complete all required fields using valid information.");
    return;
  }

  const data = new FormData(form);
  const groupSize = Number(data.get("groupSize"));
  const selectedDate = data.get("requestDate");

  // Project-specific rule: a request can include no more than 6 students.
  if (groupSize < 1 || groupSize > 6) {
    showError("Group size must be between 1 and 6 students. Please change the number of students.");
    document.querySelector("#groupSize").focus();
    return;
  }

  if (selectedDate < localToday) {
    showError("Please choose today or a future date for your study session.");
    dateInput.focus();
    return;
  }

  const formattedDate = new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
    undefined, { year: "numeric", month: "long", day: "numeric" }
  );

  document.querySelector("#confirmName").textContent = data.get("fullName");
  document.querySelector("#confirmEmail").textContent = data.get("studentEmail");
  document.querySelector("#confirmRoom").textContent = data.get("room");
  document.querySelector("#confirmSchedule").textContent =
    `${formattedDate} · ${data.get("timeSlot")}`;
  document.querySelector("#confirmGroup").textContent =
    `${groupSize} ${groupSize === 1 ? "student" : "students"}`;
  document.querySelector("#confirmId").textContent = data.get("studentId");

  confirmation.hidden = false;
  confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

editButton.addEventListener("click", () => {
  confirmation.hidden = true;
  document.querySelector("#fullName").focus();
});
