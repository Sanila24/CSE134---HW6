"use strict";

const repository = "Sanila24/CSE-134---HW5";
const sourceFile = "project-browser.js";
const preferenceKey = "hw6-show-commit-details";

class SourceUpdate extends HTMLElement {
    static get observedAttributes() {
        return ["show-details"];
    }

    connectedCallback() {
        if (this.loadButton) return;

        this.loadButton = this.querySelector("[data-load]");
        this.status = this.querySelector("[data-status]");
        this.result = this.querySelector("[data-result]");
        this.titleElement = this.querySelector("[data-title]");
        this.details = this.querySelector("[data-details]");
        this.commitLink = this.querySelector("[data-commit]");

        this.updateDetails();
        this.loadButton.addEventListener("click", () => this.loadUpdate());
        this.loadButton.hidden = false;
    }

    attributeChangedCallback() {
        this.updateDetails();
    }

    updateDetails() {
        if (this.details) {
            this.details.hidden = !this.hasAttribute("show-details");
        }
    }

    async loadUpdate() {
        if (this.loadButton.disabled) return;

        this.loadButton.disabled = true;
        this.status.textContent = "Checking the component’s source history…";

        try {
            const url = new URL(`https://api.github.com/repos/${repository}/commits`);
            url.searchParams.set("path", sourceFile);
            url.searchParams.set("per_page", "1");

            const response = await fetch(url, {
                headers: { Accept: "application/vnd.github+json" },
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error(`GitHub returned HTTP ${response.status}.`);
            }

            const entries = await response.json();
            const latest = Array.isArray(entries) ? entries[0] : null;
            const message = latest?.commit?.message;
            const dateText = latest?.commit?.committer?.date;
            const sha = latest?.sha;

            if (
                typeof message !== "string" || !message.trim() ||
                typeof dateText !== "string" ||
                typeof sha !== "string" || !/^[0-9a-f]{40}$/i.test(sha)
            ) {
                throw new Error("The response was missing commit information.");
            }

            const date = new Date(dateText);
            if (Number.isNaN(date.getTime())) {
                throw new Error("The commit date was invalid.");
            }

            this.titleElement.textContent = message.trim().split(/\r?\n/)[0];
            this.details.textContent =
                `Committed ${date.toLocaleDateString()} · ID ${sha.slice(0, 7)}`;

            this.commitLink.href = `https://github.com/${repository}/commit/${sha}`;
            this.result.hidden = false;
            this.status.textContent = "Latest source update loaded.";
            this.loadButton.textContent = "Check again";
        } catch {
            this.status.textContent =
                "Could not check GitHub. Try again or open the source history below.";
            this.loadButton.textContent = "Try again";
        } finally {
            this.loadButton.disabled = false;
        }
    }
}

customElements.define("source-update", SourceUpdate);

const component = document.querySelector("#cat-source-update");
const detailsToggle = document.querySelector("#commit-details-toggle");

function applyPreference(showDetails) {
    component.toggleAttribute("show-details", showDetails);
    detailsToggle.setAttribute("aria-pressed", String(showDetails));
}

let savedPreference = false;

try {
    savedPreference = localStorage.getItem(preferenceKey) === "true";
} catch {
    // Use the default when the browser blocks storage.
}

applyPreference(savedPreference);

detailsToggle.addEventListener("click", () => {
    const showDetails = !component.hasAttribute("show-details");
    applyPreference(showDetails);

    try {
        localStorage.setItem(preferenceKey, String(showDetails));
    } catch {
        // The selected preference still works for this visit.
    }
});

detailsToggle.hidden = false;