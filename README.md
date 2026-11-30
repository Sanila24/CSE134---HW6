## Build and preview
A clean build was tested with Node.js v24.22.3. From the repository root run:

```sh
cd ssg-exercise
npm ci
npm run build
npm start
```

Eleventy writes the generated site to ssg-exercise/_site/. Open the local URL printed by the preview server.

## Reproduce the rebuild checks

1. Edit the footer text in ssg-exercise/src/_includes/footer.njk and rebuild. In the local preview, check the paths corresponding to the [homepage](https://sweet-centaur-c544dc.netlify.app/), [DineRoute](https://sweet-centaur-c544dc.netlify.app/professional/project1.html), and [SubSight](https://sweet-centaur-c544dc.netlify.app/professional/project2.html). Each uses the shared footer through base.njk. Restore the footer after testing.
2. The collection entries are in ssg-exercise/src/projects/. In a temporary copy of the source, set cat-facts.njk aside, build, then return it to that folder and rebuild. Adding that entry restores its title, summary and link on the [project index](https://sweet-centaur-c544dc.netlify.app/professional/projects.html) and generates the [Cat Facts detail page](https://sweet-centaur-c544dc.netlify.app/professional/cat-facts.html). The index and detail links work with JavaScript disabled.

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

A browser check on the [deployed Cat Facts page](https://sweet-centaur-c544dc.netlify.app/professional/cat-facts.html) returned “Add HW6 Eleventy portfolio, project collection, and source update component” and displayed “Latest source update loaded.” Blocking the GitHub request displayed “Could not check GitHub. Try again or open the source history below.” After the request was unblocked, Try again loaded the update on the same page. With JavaScript disabled, the project description, Back to all projects link, and source-history fallback were available.

### Q3. Technical Exploration - Option A: Static Rendering

My DineRoute page is generated when Netlify runs npm run build during deployment. Eleventy takes the content from ssg-exercise/src/projects/dineroute.njk, combines it with the shared layouts, and writes the finished HTML to ssg-exercise/_site/professional/project1.html. When a visitor opens the page, their browser receives that HTML directly.

Before JavaScript runs, visitors can read why I built DineRoute, how it helps UCSD students choose meals across seven dining halls, and an example of a high-protein dinner request. They can also follow the Back to all projects link. I verified this by checking the HTML returned by the deployed page. It already contained the Why I Built It heading, the dinner example, and the link back to the project index.

### Q4. Respond to Changed Enviornmet - Option B

I would let a teammate add a project by creating one Markdown file in ssg-exercise/src/projects/. They would enter a title, summary, and permalink, then write the project description in Markdown. I would enable Markdown in eleventy.config.js and use projects.json to apply the shared layout and collection tag automatically.

I would document the required fields in README.md and add a build check that names any missing field. The tradeoff is that a missing summary would stop the build, but the error would tell my teammate exactly what to fix. I would test this by adding a Markdown entry, checking its index link and detail page, then removing its summary to confirm the build reports the error.

### Q5. Evaluate a Code Review

Excerpt: <img width="1269" height="636" alt="Screenshot 2026-11-29 at 3 00 24 PM" src="https://github.com/user-attachments/assets/c3a17a12-f9f6-48b2-bad5-a835c4e17cfb" />


AI Answer: <img width="1836" height="1064" alt="image" src="https://github.com/user-attachments/assets/52ed6413-7c4a-46ed-bff4-512b5540f39f" />

The AI recommended naming the sorted collection projectsByTitle before looping over it. In my template, the loop currently sorts collections.portfolioProjects by data.title and then displays each project’s title, summary, and link. The suggested name would make the alphabetical ordering easier to spot. Projects index template

I would keep the current loop because the sort is short and the list is used only once. Before adopting the change, I would build both versions and compare the generated Projects pages. Both should list Cat Facts Web Component, DineRoute, and SubSight in that order, with the same summaries and working detail links.



## Extra Credit — Project Explorer

[Open the deployed Project Explorer](https://sweet-centaur-c544dc.netlify.app/professional/projects.html)

Open **Projects** and enter a keyword such as **dining** to find matching project titles and summaries. Submit the form to open the results in the same page. **Change search** restores the keyword. The results URL can be shared or refreshed, and Back and Forward restore the corresponding view. With JavaScript disabled, the project list and ordinary detail links are available.

The form and list come from ssg-exercise/src/projects.njk. In ssg-exercise/src/project-explorer.js, the submitSearch handler calls event.preventDefault(), reads the keyword with FormData, and displays a loading message. It sends a POST to https://api.oq-134b.site/validate-inputs using the Content-Type: application/json header and JSON.stringify({ inputs: { keyword } }) as the body. It checks response.ok, parses the JSON, and checks the returned inputs.keyword before putting that returned value in the results URL.

The renderView function reads the keyword from the URL, filters the generated list, and displays a match count or an empty-state message. Only the submit handler sends a POST. Opening a shared link, refreshing, or navigating through history reconstructs the results locally. If validation fails, the visitor can retry with the same input or use the ordinary project links. Without preventDefault(), the browser would perform the form’s default GET navigation and load a new document, interrupting the in-page request and result update.

To check the deployed app, submit **dining**, open the results URL in another tab, refresh, and try Back and Forward. Search for **zzzzzz** to check the empty state. After loading the form, go offline and submit, restore the connection, and choose **Try again**.
