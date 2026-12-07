YASA'S DARK-THEME ANIMATED BIRTHDAY WEBSITE
================================

FILES
-----
index.html       Home / welcome page
birthday.html    Birthday cake and wish interaction
memories.html    Memory scrapbook page
letter.html      Personal birthday letter
surprise.html    Click-to-open gift page
style.css        All shared design, responsive layout and animations
script.js        Menu, confetti and gift interactions

HOW TO RUN IN VISUAL STUDIO CODE
--------------------------------
1. Download and extract the ZIP file.
2. Open Visual Studio Code.
3. Click File > Open Folder and select the extracted "yasa_birthday_website" folder.
4. Open index.html.
5. Right-click inside the code and choose "Open with Live Server".
   (If Live Server is not installed, install the Live Server extension first.)
6. Click the links in the top navigation to move between pages.

HOW TO PERSONALIZE
------------------
- Search for "Yasa" in the HTML files to change the birthday person's name.
- Edit the letter inside letter.html to add your own heartfelt message.
- The memories page currently has decorative placeholders. To add photos:
  1. Create a folder named "images" inside this project.
  2. Put your photos inside it, for example photo1.jpg.
  3. Replace a memory-art div in memories.html with:
     <img class="memory-photo" src="images/photo1.jpg" alt="A special memory">
  4. Add this CSS rule to style.css:
     .memory-photo { width:100%; height:185px; object-fit:cover; border-radius:12px; }

NOTES
-----
- All five pages are linked using normal HTML links.
- Animations and interactions use CSS and JavaScript.
- The midnight navy, electric blue and gold theme is built into the CSS. Google Fonts need an internet connection; the website still works without them
  using the browser's fallback fonts.
- This project does not need a database or a server. Live Server is only a
  convenient way to preview it while you work.
