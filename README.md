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

### Q3. Technical Exploration - Option A: Static Rendering

My DineRoute page is generated when Netlify runs npm run build during deployment. Eleventy takes the content from ssg-exercise/src/projects/dineroute.njk, combines it with the shared layouts, and writes the finished HTML to ssg-exercise/_site/professional/project1.html. When a visitor opens the page, their browser receives that HTML directly.

Before JavaScript runs, visitors can read why I built DineRoute, how it helps UCSD students choose meals across seven dining halls, and an example of a high-protein dinner request. They can also follow the Back to all projects link. I verified this by checking the HTML returned by the deployed page. It already contained the Why I Built It heading, the dinner example, and the link back to the project index. 

### Q4. Respond to Changed Enviornmet - Option B

I would let a teammate add a project by creating one Markdown file in ssg-exercise/src/projects/. They would enter a title, summary, and permalink, then write the project description in Markdown. I would enable Markdown in eleventy.config.js and use projects.json to apply the shared layout and collection tag automatically.

I would document the required fields in README.md and add a build check that names any missing field. The tradeoff is that a missing summary would stop the build, but the error would tell my teammate exactly what to fix. I would test this by adding a Markdown entry, checking its index link and detail page, then removing its summary to confirm the build reports the error.

### Q5. Evaluate a Code Review

Excerpt:
 ---
layout: base.njk
title: Projects | Sanila Silva
heading: Projects
description: Browse Sanila Silva’s software projects and learn how each one works.
permalink: /professional/projects.html
---

<section aria-labelledby="project-list-heading">
    <h2 id="project-list-heading">Explore My Projects</h2>

    <p>
        Browse the tools I’ve built, see what each one does,
        and open a project to learn more.
    </p>

    <ul>
        {% for project in collections.portfolioProjects | sort(false, false, "data.title") %}
        <li>
            <article>
                <h3>
                    <a href="{{ project.url | escape }}">
                        {{ project.data.title | escape }}
                    </a>
                </h3>
                <p>{{ project.data.summary | escape }}</p>
            </article>
        </li>
        {% endfor %}
    </ul>
</section>

<img width="842" height="520" alt="Screenshot 2026-11-29 at 2 57 38 PM" src="https://github.com/user-attachments/assets/10a58885-1dab-45c6-9bf3-74af04eed5f5" />


