"use strict";

const form = document.querySelector("#project-search");
const field = document.querySelector("#project-keyword");
const submitButton = form.querySelector("button");
const statusMessage = document.querySelector("#search-status");
const resultsHeader = document.querySelector("#search-results-header");
const heading = document.querySelector("#results-heading");
const count = document.querySelector("#match-count");
const entries = document.querySelectorAll("#project-entries > li");
const editButton = document.querySelector("#edit-search");
let pendingRequest;

function validKeyword(value) {
    return typeof value === "string" && value.trim().length > 0 && value.length <= 80;
}

function renderView(moveFocus = false) {
    pendingRequest?.abort();
    pendingRequest = undefined;
    submitButton.disabled = false;
    submitButton.textContent = "Find projects";
    statusMessage.textContent = "";
    const keyword = new URL(location.href).searchParams.get("keyword");
    const showingResults = validKeyword(keyword);
    form.hidden = showingResults;
    resultsHeader.hidden = !showingResults;
    field.value = showingResults ? keyword : history.state?.draft || "";
    let matches = 0;

    for (const entry of entries) {
        const searchable = entry.textContent.replace(/\s+/g, " ").toLowerCase();
        entry.hidden = showingResults && !searchable.includes(keyword.trim().toLowerCase());
        if (!entry.hidden) matches++;
    }

    if (showingResults) {
        heading.textContent = "Search results for “" + keyword + "”";
        count.textContent = matches === 0
            ? "No matching projects. Try a different keyword."
            : matches + (matches === 1 ? " project found." : " projects found.");
        if (moveFocus) heading.focus();
    } else if (moveFocus) {
        field.focus();
    }
}

async function submitSearch(event) {
    event.preventDefault();
    if (pendingRequest) return;
    const keyword = new FormData(form).get("keyword").trim();
    if (!validKeyword(keyword)) {
        statusMessage.textContent = "Enter a keyword of up to 80 characters.";
        field.focus();
        return;
    }

    history.replaceState({ draft: keyword }, "", location.href);
    const controller = new AbortController();
    pendingRequest = controller;
    submitButton.disabled = true;
    statusMessage.textContent = "Searching projects…";

    try {
        const response = await fetch("https://api.oq-134b.site/validate-inputs", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ inputs: { keyword } }),
            signal: controller.signal
        });
        if (!response.ok) throw new Error("Validation request failed.");
        const data = await response.json();
        const validated = data?.inputs?.keyword;
        if (!validKeyword(validated)) throw new Error("Invalid keyword in response.");
        if (controller.signal.aborted) return;

        const url = new URL(location.href);
        url.searchParams.set("keyword", validated.trim());
        history.pushState(null, "", url);
        renderView(true);
    } catch {
        if (controller.signal.aborted) return;
        statusMessage.textContent = "Could not validate this search. Try again or browse the projects below.";
        submitButton.textContent = "Try again";
    } finally {
        if (pendingRequest === controller) {
            pendingRequest = undefined;
            submitButton.disabled = false;
        }
    }
}

form.addEventListener("submit", submitSearch);
editButton.addEventListener("click", () => {
    const url = new URL(location.href);
    const draft = url.searchParams.get("keyword");
    url.searchParams.delete("keyword");
    history.pushState({ draft }, "", url);
    renderView(true);
});
window.addEventListener("popstate", () => renderView(true));
renderView();
