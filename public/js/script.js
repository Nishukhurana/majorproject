(() => {
  "use strict";

  // Select all forms which need validation
  const forms = document.querySelectorAll(".needs-validation");

  // Loop over each form
  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        // Check validity
        if (!form.checkValidity()) {
          event.preventDefault();   // stop form submit
          event.stopPropagation();  // stop bubbling
        }

        // Add bootstrap validation class
        form.classList.add("was-validated");
      },
      false
    );
  });
})();
