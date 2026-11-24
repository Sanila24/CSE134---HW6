"use strict";

class ProjectBrowser extends HTMLElement {
    static get observedAttributes() {
        return ["compact"];
    }

    connectedCallback() {
        if (this.status) return;

        const heading = document.createElement("h2");
        heading.textContent = "Cat Facts";

        this.factText = document.createElement("p");
        this.details = document.createElement("p");

        this.loadButton = document.createElement("button");
        this.loadButton.type = "button";
        this.loadButton.textContent = "Get a live cat fact";
        this.loadButton.addEventListener("click", () => this.loadFact());

        this.status = document.createElement("p");
        this.status.setAttribute("role", "status");

        this.replaceChildren(
            heading,
            this.factText,
            this.details,
            this.loadButton,
            this.status
        );

        this.showFact("Cats use their whiskers to sense nearby objects.");
        this.details.hidden = this.hasAttribute("compact");
        this.status.textContent = "Showing a sample fact.";
    }

    showFact(fact) {
        this.factText.textContent = fact;
        this.details.textContent = `Fact length: ${fact.length} characters.`;
    }

    attributeChangedCallback() {
        if (this.details) {
            this.details.hidden = this.hasAttribute("compact");
        }
    }

    async loadFact() {
        if (this.loadButton.disabled) return;

        this.loadButton.disabled = true;
        this.status.textContent = "Loading a cat fact…";

        try {
            const response = await fetch("https://catfact.ninja/fact", {
                headers: { Accept: "application/json" },
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const data = await response.json();

            if (typeof data?.fact !== "string" || data.fact.trim() === "") {
                throw new Error("The response did not contain a cat fact.");
            }

            this.showFact(data.fact.trim());
            this.status.textContent = "Live cat fact loaded.";
            this.loadButton.textContent = "Get another cat fact";
        } catch (error) {
            this.status.textContent =
                "Could not load a cat fact. Check your connection and try again.";
            this.loadButton.textContent = "Try again";
            console.error("Cat fact request failed.", error);
        } finally {
            this.loadButton.disabled = false;
        }
    }
}

customElements.define("project-browser", ProjectBrowser);

const factPanel = document.querySelector("#featured-projects");
const detailsButton = document.querySelector("#project-details");
const modeKey = "hw5-cat-facts-mode";

function applyMode(mode) {
    const compact = mode === "compact";

    factPanel.toggleAttribute("compact", compact);
    detailsButton.textContent = compact ? "Show fact details" : "Hide fact details";
    detailsButton.setAttribute("aria-expanded", String(!compact));
}

function readMode() {
    try {
        const savedMode = localStorage.getItem(modeKey);

        if (savedMode === "compact" || savedMode === "expanded") {
            return savedMode;
        }
    } catch (error) {
        console.warn("Could not read the cat facts preference.", error);
    }

    return "expanded";
}

applyMode(readMode());

detailsButton.addEventListener("click", () => {
    const nextMode = factPanel.hasAttribute("compact") ? "expanded" : "compact";

    applyMode(nextMode);

    try {
        localStorage.setItem(modeKey, nextMode);
    } catch (error) {
        console.warn("Could not save the cat facts preference.", error);
    }
});

detailsButton.hidden = false;