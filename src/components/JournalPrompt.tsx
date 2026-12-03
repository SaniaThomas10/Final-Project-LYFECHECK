
import { useState } from "react";
import Papa from "papaparse";
import promptData from "../data/evidence-en.csv?raw";
import "./JournalPrompt.css";

// defines the column used from the dataset
type PromptRow = {
  step_1_write: string;
};

// reads the journal prompts from the csv file
const parsedData = Papa.parse<PromptRow>(promptData, {
  header: true,
  skipEmptyLines: true,
});

// gets the writing prompts and removes empty or duplicate prompts
const prompts = [
  ...new Set(
    parsedData.data
      .map((row) => row.step_1_write?.trim())
      .filter((prompt): prompt is string => Boolean(prompt))
  ),
];

// randomly selects a prompt from the dataset
function getRandomPrompt(currentPrompt = "") {

  // removes the current prompt so it is not selected again
  const availablePrompts = prompts.filter(
    (prompt) => prompt !== currentPrompt
  );

  // checks if there are any other prompts available
  if (availablePrompts.length === 0) {
    return currentPrompt || "No journal prompts available.";
  }

  // selects a random prompt
  const randomIndex = Math.floor(
    Math.random() * availablePrompts.length
  );

  return availablePrompts[randomIndex];
}

function JournalPrompt() {

  // stores the current journal prompt
  const [prompt, setPrompt] = useState(
    () => getRandomPrompt()
  );

  // changes the current prompt to a new random prompt
  function changePrompt() {
    setPrompt((currentPrompt) =>
      getRandomPrompt(currentPrompt)
    );
  }

  return (
    <section className="journal-prompt-card">

      {/* journal inspiration heading */}
      <div className="journal-prompt-header">

        <span
          className="journal-prompt-icon"
          aria-hidden="true"
        >
          ✦
        </span>

        <h2>Journal Inspiration</h2>

      </div>

      {/* explains what the journal prompt is for */}
      <p className="journal-prompt-description">
        Not sure what to write about? Find a little
        inspiration to get your thoughts flowing.
      </p>

      {/* displays the randomly selected journal prompt */}
      <div
        className="journal-prompt-content"
        aria-live="polite"
      >
        <p>{prompt}</p>
      </div>

      {/* dataset source and new prompt button */}
      <div className="journal-prompt-footer">

        <a
          className="journal-prompt-source"
          href="https://getsintera.com/resources/prompts/mental-health-journal-prompts"
          target="_blank"
          rel="noopener noreferrer"
        >
          Prompts by Sintera
        </a>

        {/* selects another random prompt */}
        <button
          type="button"
          className="journal-prompt-button"
          onClick={changePrompt}
          disabled={prompts.length < 2}
        >
          <span aria-hidden="true">↻</span>
          New Prompt
        </button>

      </div>

    </section>
  );
}

export default JournalPrompt;
