import { initializeAddBookDialog } from "./dialog.js";
import { initializeTable, addBook } from "./table.js";
import { initializeCatLogo } from "./logo.js";
import { initializeUtility } from "./utility.js";
import { initializeValidation } from "./validation.js";

initializeAddBookDialog();
initializeTable();
initializeCatLogo();
initializeValidation();
initializeUtility();

addBook("How to scratch balls", "Boris Golden", 666, true);
addBook("How to be fast", "Fefus", 67, true);
addBook("How to groom your fur", "Lady Gray", 2002, true);
addBook("How to eat poop", "Roof", 1, false);
addBook("How to eat poop", "Roof", 1, false);
addBook("How to eat poop", "Roof", 1, false);
addBook("How to eat poop", "Roof", 1, false);
addBook("How to eat poop", "Roof", 1, false);
addBook("How to eat poop", "Roof", 1, false);
addBook("How to eat poop", "Roof", 1, false);
addBook("How to eat poop", "Roof", 1, false);
