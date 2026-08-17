const form = document.getElementById("signup_form");

// Input fields
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const date = document.getElementById("date");
const terms = document.getElementById("terms");

// Message holders (the <span class="error"> tags and the form-level <p>)
const nameError = document.getElementById("nameerror");
const emailError = document.getElementById("emailerror");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const formMessage = document.getElementById("formMessage");


function clearValidation(input, errorElement) {
    input.classList.remove("valid");
    input.classList.remove("invalid");
    errorElement.textContent = "";
}

// Mark a field as valid: green underline, no message
function setValid(input, errorElement) {
    input.classList.remove("invalid");
    input.classList.add("valid");
    errorElement.textContent = "";
}

// Mark a field as invalid: red underline plus the reason
function setInvalid(input, errorElement, message) {
    input.classList.remove("valid");
    input.classList.add("invalid");
    errorElement.textContent = message;
}


// Full name: required, at least 2 characters after trimming whitespace
function validateName() {
    const name = fullName.value.trim();

    if (name === "") {
        setInvalid(fullName, nameError, "Please enter your full name.");
        return false;
    }

    if (name.length < 2) {
        setInvalid(fullName, nameError, "Name must contain at least 2 characters.");
        return false;
    }

    setValid(fullName, nameError);
    return true;
}

// Email: required, must look like text@text.text
function validateEmail() {
    const emailValue = email.value.trim();

    if (emailValue === "") {
        setInvalid(email, emailError, "Please enter your email address.");
        return false;
    }

    // Simple pattern: no spaces or @ in the local part, domain, or extension
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {
        setInvalid(email, emailError, "Please enter a valid email address.");
        return false;
    }

    setValid(email, emailError);
    return true;
}

function validatePassword() {
    const passwordValue = password.value;

    if (passwordValue === "") {
        setInvalid(password, passwordError, "Please enter a password.");
        return false;
    }

    if (passwordValue.length < 8) {
        setInvalid(
            password,
            passwordError,
            "Password must contain at least 8 characters."
        );
        return false;
    }

    if (!/[A-Z]/.test(passwordValue)) {
        setInvalid(
            password,
            passwordError,
            "Password must contain at least one uppercase letter."
        );
        return false;
    }

    if (!/[a-z]/.test(passwordValue)) {
        setInvalid(
            password,
            passwordError,
            "Password must contain at least one lowercase letter."
        );
        return false;
    }

    if (!/[0-9]/.test(passwordValue)) {
        setInvalid(
            password,
            passwordError,
            "Password must contain at least one number."
        );
        return false;
    }

    setValid(password, passwordError);
    return true;
}

// Confirm password: required and must match the password field exactly
function validateConfirmPassword() {
    const confirmPasswordValue = confirmPassword.value;

    if (confirmPasswordValue === "") {
        setInvalid(
            confirmPassword,
            confirmPasswordError,
            "Please confirm your password."
        );
        return false;
    }

    if (confirmPasswordValue !== password.value) {
        setInvalid(
            confirmPassword,
            confirmPasswordError,
            "Passwords do not match."
        );
        return false;
    }

    setValid(confirmPassword, confirmPasswordError);
    return true;
}

// Date: required only. It has no error <span> in the markup, so the classes are
// toggled directly instead of going through setValid / setInvalid.
function validateDate() {
    if (date.value === "") {
        date.classList.remove("valid");
        date.classList.add("invalid");
        return false;
    }

    date.classList.remove("invalid");
    date.classList.add("valid");
    return true;
}

// Role: one of the two radios must be selected.
// Feedback is shown on the shared #formMessage line by the submit handler.
function validateRole() {
    const selectedRole = document.querySelector(
        'input[name="role"]:checked'
    );

    return selectedRole !== null;
}


// Terms: the checkbox must be ticked (also reported via #formMessage)
function validateTerms() {
    return terms.checked;
}


/* ----- Live validation -----------------------------------------------------
   Give feedback while the user types rather than only on submit.
   -------------------------------------------------------------------------- */

fullName.addEventListener("input", validateName);

email.addEventListener("input", validateEmail);

password.addEventListener("input", () => {
    validatePassword();

    // Re-check the confirmation too, so an already-typed match does not stay
    // marked as valid after the password changes.
    if (confirmPassword.value !== "") {
        validateConfirmPassword();
    }
});

confirmPassword.addEventListener("input", validateConfirmPassword);

// "change" instead of "input" - the date picker commits a value in one step
date.addEventListener("change", validateDate);


form.addEventListener("submit", function (event) {
    // Stop the browser from reloading the page; there is no backend to post to
    event.preventDefault();

    // Clear any message left over from a previous attempt
    formMessage.textContent = "";
    formMessage.style.color = "";

    // Run every validator (no short-circuiting) so all errors appear at once
    const nameValid = validateName();
    const emailValid = validateEmail();
    const passwordValid = validatePassword();
    const confirmPasswordValid = validateConfirmPassword();
    const dateValid = validateDate();
    const roleValid = validateRole();
    const termsValid = validateTerms();

    let formIsValid =
        nameValid &&
        emailValid &&
        passwordValid &&
        confirmPasswordValid &&
        dateValid &&
        roleValid &&
        termsValid;


    // Role and terms have no error <span>, so they report through #formMessage.
    // The terms message wins if both are missing, since it is checked last.
    if (!roleValid) {
        formMessage.textContent = "Please select a role.";
        formMessage.style.color = "#ff4d4d";
    }

    if (!termsValid) {
        formMessage.textContent = "Please accept the Terms and Conditions.";
        formMessage.style.color = "#ff4d4d";
    }

    if (formIsValid) {
        formMessage.textContent = "Signup successful!";
        formMessage.style.color = "#00cc66";

        // Empty every field, including the radios and checkbox
        form.reset();

        // form.reset() clears the values but not the styling, so drop the green
        // underlines manually to return the form to its neutral look
        fullName.classList.remove("valid");
        email.classList.remove("valid");
        password.classList.remove("valid");
        confirmPassword.classList.remove("valid");
        date.classList.remove("valid");
    }
});
