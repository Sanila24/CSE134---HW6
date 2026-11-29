## Portfolio Walkthrough

### Q1. Visior task and design decisions

My site is mainily aimed for recruiters as I want to showcase my projects and experience in software engineering. However, I also include my personal interests that my peers may want to see as well. One task that a visitor can do is to click on my personal projects section and see what the project is about and test it out for themselves.

Starting at the home page, visitors can click the link to my personal projects, in addition to the cat facts web component. Additonally, there are links to my personal life/interests, professional life/internship experience, and contact forms as well.

I placed Latest source update on the Cat Facts project detail page (/professional/cat-facts.html). After reading how the widget works, a recruiter can select Check latest update and then View this change on GitHub to inspect the code behind it. The component looks up the latest commit affecting project-browser.js in my public HW5 repository, where I built the original widget. This saves the recruiter from having to find the right repository, file, and commit themselves.

The source files are under ssg-exercise/src/. _includes/base.njk defines the shared page layout and includes nav.njk and footer.njk. projects.njk generates the project index. projects/cat-facts.njk supplies the Cat Facts page content and component markup, and _includes/project-detail.njk wraps it with the project summary and a link back to the index. source-update.js defines the <source-update> custom element.

At build time, Eleventy combines the project entries and layouts into HTML files in ssg-exercise/_site/ and copies the JavaScript and stylesheet into that output. The project description and navigation are already in the HTML when the browser receives it. When the visitor selects Check latest update, the browser requests the newest commit affecting project-browser.js in Sanila24/CSE-134---HW5. The component checks the HTTP response and required fields, displays the commit title using textContent, and builds the GitHub link from the validated commit ID. This updates the result without reloading the page.

### Q2. Testing and Failure Recovery

In my local HW6 build, the Latest source update component appears on /professional/cat-facts.html. Selecting Check latest update shows “Checking the component’s source history…” while the request is pending. During the Part 3 check, GitHub returned the commit HW5 Complete, with the short ID b24cd1e. With that response, the component displayed the commit title, a View this change on GitHub link, and the status “Latest source update loaded.”

When the request was blocked in a simulated offline test, the status changed to “Could not check GitHub. Try again or open the source history below.” The button changed to Try again. When the retry received a successful response, the component displayed the commit and cleared the error without reloading the page. The loadUpdate() method in ssg-exercise/src/source-update.js handles these cases. It checks the HTTP response and commit data, displays the retry message in its catch block, and re-enables the button in its finally block.

With JavaScript disabled, visitors can still read the project description, use the main navigation, and follow Back to all projects. The noscript message in ssg-exercise/src/projects/cat-facts.njk explains that the live check requires JavaScript. The Browse the component’s source history on GitHub link is part of the generated HTML, so visitors can still inspect the history directly.



## Extra Credit — Project Explorer

Open **Projects** and enter a keyword such as **dining** to find matching project titles and summaries. Submit the form to open the results in the same page. **Change search** restores the keyword. The results URL can be shared or refreshed, and Back and Forward restore the corresponding view. With JavaScript disabled, the project list and ordinary detail links are available.

The form and list come from ssg-exercise/src/projects.njk. In ssg-exercise/src/project-explorer.js, the submitSearch handler calls event.preventDefault(), reads the keyword with FormData, and displays a loading message. It sends a POST to https://api.oq-134b.site/validate-inputs using the Content-Type: application/json header and JSON.stringify({ inputs: { keyword } }) as the body. It checks response.ok, parses the JSON, and checks the returned inputs.keyword before putting that returned value in the results URL.

The renderView function reads the keyword from the URL, filters the generated list, and displays a match count or an empty-state message. Only the submit handler sends a POST. Opening a shared link, refreshing, or navigating through history reconstructs the results locally. If validation fails, the visitor can retry with the same input or use the ordinary project links. Without preventDefault(), the browser would perform the form’s default GET navigation and load a new document, interrupting the in-page request and result update.

To check the deployed app, submit **dining**, open the results URL in another tab, refresh, and try Back and Forward. Search for **zzzzzz** to check the empty state. After loading the form, go offline and submit, restore the connection, and choose **Try again**.
