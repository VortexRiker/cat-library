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


export function initializeUtility()
{
    addCheckBoxFocusListener();
}