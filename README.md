## Portfolio Walkthrough

### Q1. Visior task and design decisions

My site is mainily aimed for recruiters as I want to showcase my projects and experience in software engineering. However, I also include my personal interests that my peers may want to see as well. One task that a visitor can do is to click on my personal projects section and see what the project is about and test it out for themselves.

Starting at the home page, visitors can click the link to my personal projects, in addition to the cat facts web component. Additonally, there are links to my personal life/interests, professional life/internship experience, and contact forms as well.

I placed Latest source update on the Cat Facts project detail page (/professional/cat-facts.html). After reading how the widget works, a recruiter can select Check latest update and then View this change on GitHub to inspect the code behind it. The component looks up the latest commit affecting project-browser.js in my public HW5 repository, where I built the original widget. This saves the recruiter from having to find the right repository, file, and commit themselves.

The source files are under ssg-exercise/src/. _includes/base.njk defines the shared page layout and includes nav.njk and footer.njk. projects.njk generates the project index. projects/cat-facts.njk supplies the Cat Facts page content and component markup, and _includes/project-detail.njk wraps it with the project summary and a link back to the index. source-update.js defines the <source-update> custom element.

At build time, Eleventy combines the project entries and layouts into HTML files in ssg-exercise/_site/ and copies the JavaScript and stylesheet into that output. The project description and navigation are already in the HTML when the browser receives it. When the visitor selects Check latest update, the browser requests the newest commit affecting project-browser.js in Sanila24/CSE-134---HW5. The component checks the HTTP response and required fields, displays the commit title using textContent, and builds the GitHub link from the validated commit ID. This updates the result without reloading the page.

# CSE134---HW6
