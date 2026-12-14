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

addBook("Role of the Golden Spheres in Mayan rituals", "Boris Golden", 666, true);
addBook("Fast and furry. Or how to be everywhere at once", "Fefus", 67, false);
addBook("Outdoor blending techniques for efficient hunting", "Lady Gray", 721, true);
addBook("5 nouvelles recettes de pain à base de bouse de vache", "Madame Fumier", 11, false)
