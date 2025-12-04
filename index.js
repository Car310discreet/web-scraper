import scrape from "./src/scraper.js";
import writeToFile from "./src/fileHandler.js";

writeToFile('booksData.json',await scrape());