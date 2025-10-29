# Task: Update Portfolio to Match Provided Image

## Steps to Complete:

- [ ] Step 1: Update index.html
  - Update header: Brand to "My Portfolio", nav links to "About Me" (#about), "Skills" (#skills), "Projects" (#projects), "Contact" (#contact).
  - Update hero: Remove upload elements (label, input, hint). Change name to "John Doe", subtitle to "Web Developer". Update welcome text to "Hello, I'm John Doe, a web developer and this is my portfolio website." (move to About if needed, but adjust hero).
  - Rename and update About section to "About Me" with matching paragraph.
  - Reorder sections: Ensure order is Hero > About Me > Skills > Projects > Contact (move Skills HTML before Projects).
  - Update Skills table: Rows - HTML/CSS | Beginner | VS Code; JavaScript | Intermediate | VS Code; React | Advanced | VS Code.
  - Update Projects: Cards - "Project 1" / "A project 1"; "Project 2" / "Another project". Remove "View" links or keep simple.
  - Update Contact: Replace cards with form - inputs for Name, Email, Message; Submit button (id="contact-form").
  - Remove footer and back-to-top button.

- [ ] Step 2: Update style.css
  - Header: .site-header background to solid blue (var(--accent)), .brand and .nav-links a to white.
  - Hero profile: .profile-card minimal; .profile-photo-wrap background blue for silhouette, circular.
  - Sections: Adjust padding/spacing to match image.
  - Skills table: Simple borders, matching layout.
  - Projects: .card white bg, borders.
  - Contact form: Styles for inputs (full-width, bordered), submit button blue.
  - Mobile nav: Keep as is.
  - Remove #backToTop styles.

- [ ] Step 3: Update script.js
  - Remove photo upload event listener.
  - Remove back-to-top event listeners and display logic.
  - Keep nav toggle and smooth scroll (update for new section ids).
  - Remove year update (no footer).

- [ ] Step 4: Test the changes
  - Use execute_command to open index.html in browser (e.g., "start index.html").
  - Verify visual match to image.
