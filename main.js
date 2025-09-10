const min = document.getElementById("min");
const max = document.getElementById("max");
const generateBtn = document.getElementById("generate-num-btn");
const displayResult = document.getElementById("display-p");
const copyBtn = document.getElementById("copy-btn");
const saveBtn = document.getElementById("save-btn");
const history = document.getElementById("history");
const removeNumIcon = document.getElementById("removeNumIcon");
const clearAllBtn = document.getElementById("clear-all-btn");
const footNote = document.getElementById("footnote");

// generate random num function
function generateNum() {
  let minValue = Number(min.value);
  let maxValue = Number(max.value);
  let rando;

  // generate random num within the given range
  if (maxValue >= minValue) {
    rando = Math.floor(Math.random() * (maxValue + 1 - minValue)) + minValue;
    displayResult.textContent = rando;
  } else if (maxValue < minValue) {
    // flip min and max if max < min
    let switcher;
    switcher = maxValue;
    maxValue = minValue;
    minValue = switcher;
    rando = Math.floor(Math.random() * (maxValue + 1 - minValue)) + minValue;
    displayResult.textContent = rando;
  }
}

// copy num to clipboard funtion
let copyFeedbackTimer;
async function copyNum() {
  // copy generated num to clipboard
  const generatedNum = Number(displayResult.textContent);
  await navigator.clipboard.writeText(generatedNum);
  
  // change copy to copied for feedback
  copyBtn.textContent = "copied";
  clearTimeout(copyFeedbackTimer);
  copyFeedbackTimer = setTimeout(() => {
    copyBtn.textContent = "copy";
  }, 1500);
}

// save num to history function
let saveFeedbackTimer;
function saveNum() {
  // adding the new saved num to history div
  const newSavedId = Math.random();
  const newSavedNum = document.createElement("div");
  newSavedNum.textContent = displayResult.textContent;
  newSavedNum.id = newSavedId;
  // adding remove button
  const removeNumIcon = document.createElement("button");
  removeNumIcon.textContent = "✕";
  removeNumIcon.class = "removeNumIcon";
  removeNumIcon.title = "remove number";
  newSavedNum.appendChild(removeNumIcon);
  history.appendChild(newSavedNum);
  
  // save to saved for feedback
  saveBtn.textContent = "saved";
  clearTimeout(saveFeedbackTimer);
  saveFeedbackTimer = setTimeout(() => {
    saveBtn.textContent = "save";
  }, 1500);
  // toggle visible class
  clearAllBtn.style.visibility = "visible";

  // remove saved num event listener
  removeNumIcon.addEventListener("click", () => {
    newSavedNum.remove();
    // if last saved num to be removed then remove clear all button
    const historyChildren = history.childElementCount;
    if (historyChildren === 0) {
      clearAllBtn.style.visibility = "hidden";
    }
  });
}

// use spacebar and enter to generate a num
generateBtn.addEventListener("click", generateNum);
window.addEventListener("keydown", (e) => {
  if (e.key === " " || e.key === "Enter") {
    generateNum();
  }
});

copyBtn.addEventListener("click", copyNum);
saveBtn.addEventListener("click", saveNum);
clearAllBtn.addEventListener("click", () => {
  history.innerHTML = "";
  clearAllBtn.style.visibility = "hidden";
});

// footnote year
const thisYear = new Date().getFullYear();
footNote.innerText = `©${thisYear} Zakaria Guenifi`;