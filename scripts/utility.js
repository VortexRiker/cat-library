function addCheckBoxFocusListener()
{
    const body = document.querySelector("body");
    body.addEventListener("change", processCheckBoxFocusDrop);
}

function processCheckBoxFocusDrop(event)
{
    const checkBox = event.target.closest(".input-checkbox");
    if(checkBox)
    {
        checkBox.blur();
    }
}

function addInputPatternValidationListener()
{
    const dialog = document.querySelector("dialog");
    dialog.addEventListener("input", processInputEvents);
}

function processInputEvents(event)
{
    const target = event.target;

    if(target.closest(".input-author"))
    {
        processAuthorValidation(target);
    }
    else if(target.closest(".input-pages"))
    {
        processPagesValidation(target);
    }
}

function processPatternValidation(target, errorMessage)
{
    const validityState = target.validity;

    if(validityState.patternMismatch)
    {
        target.setCustomValidity(errorMessage);
    }
    else
    {
        target.setCustomValidity("");
    }
}

function processAuthorValidation(target)
{
    processPatternValidation(target, "This field only accepts letters");
}

function processPagesValidation(target)
{
    processPatternValidation(target, "This field only accepts digits");
}

function addInputReportValidationListener()
{
    const inputs = document.querySelectorAll(".form-input");
    inputs.forEach(input => input.addEventListener("focus", reportInputValidity));
}

function reportInputValidity(event)
{
    const target = event.target;
    if(target.matches(":user-invalid"))
    {
        target.reportValidity();
    }
}

// CURRENTLY DISABLED. SHOULD DISABLE DEFAULT FORM VALIDATION HINTS ON HOVER
// function addInputHoverListener()
// {
//     const inputs = document.querySelectorAll(".form-input");
//     inputs.forEach(input => input.addEventListener("mouseenter", removeInputHoverDefault));
// }

// function removeInputHoverDefault(event)
// {
//     event.preventDefault();
// }

export function initializeUtility()
{
    addCheckBoxFocusListener();
    addInputPatternValidationListener();
    addInputReportValidationListener();
    // addInputHoverListener();
}