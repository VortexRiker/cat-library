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

export function initializeValidation()
{
    addInputPatternValidationListener();
}