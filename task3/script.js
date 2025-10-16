let fieldCount = 0;
let darkMode = false;

// ✅ Function to Add Fields Dynamically
function addField(type) {
  const formArea = document.getElementById("formArea");
  const wrapper = document.createElement("div");
  wrapper.classList.add("field-group");

  switch (type) {
    case "text":
      wrapper.innerHTML = `
        <input type="text" placeholder="Enter your text" id="field${++fieldCount}" data-type="text">
      `;
      break;

    case "email":
      wrapper.innerHTML = `
        <input type="email" placeholder="Enter your email" id="field${++fieldCount}" data-type="email">
      `;
      break;

    case "dropdown":
      wrapper.innerHTML = `
        <select id="field${++fieldCount}" data-type="dropdown">
          <option value="">Select an option</option>
          <option value="Option 1">Option 1</option>
          <option value="Option 2">Option 2</option>
          <option value="Option 3">Option 3</option>
        </select>
      `;
      break;

    default:
      console.error("Invalid field type");
  }

  formArea.appendChild(wrapper);
}

// ✅ Validation with try...catch
function validateForm(event) {
  event.preventDefault();
  const fields = document.querySelectorAll("#formArea input, #formArea select");
  let isValid = true;

  try {
    fields.forEach(field => {
      field.classList.remove("invalid");
      const nextError = field.nextElementSibling;
      if (nextError && nextError.classList.contains("error-msg")) {
        nextError.remove();
      }

      const type = field.getAttribute("data-type");
      const value = field.value.trim();

      switch (type) {
        case "text":
          if (value === "") throw { field, message: "Text field cannot be empty." };
          break;

        case "email":
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(value)) throw { field, message: "Invalid email format." };
          break;

        case "dropdown":
          if (value === "") throw { field, message: "Please select a dropdown option." };
          break;
      }
    });

    alert("🎉 Form submitted successfully!");
  } catch (error) {
    isValid = false;
    error.field.classList.add("invalid");

    const errorMsg = document.createElement("div");
    errorMsg.classList.add("error-msg");
    errorMsg.textContent = error.message;

    error.field.insertAdjacentElement("afterend", errorMsg);
  }

  return isValid;
}

// ✅ Dark/Light Mode Toggle
function toggleMode() {
  const container = document.getElementById("container");
  darkMode = !darkMode;

  if (darkMode) {
    container.style.background = "rgba(0,0,0,0.4)";
    container.style.color = "#fff";
  } else {
    container.style.background = "rgba(255,255,255,0.15)";
    container.style.color = "#fff";
  }
}
