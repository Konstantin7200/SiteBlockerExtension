
const container = document.getElementById("Cont")!;
const possibleHelpfulPhrases = [
  "just close your laptop",
  "get up and take a stretch",
  "look out of the window",
  "remember why you got into this career",
  "admire the beauty of the world",
  "drink some water",
  "take five deep breaths",
  "step outside for fresh air",
  "do one push-up right now",
  "write down one thing you're grateful for",
  "stretch your neck and shoulders",
  "close your eyes for 30 seconds",
  "breathe in slowly, breathe out slowly",
] as const
const helpfulPhrase = document.createElement('p')
let helpfulPhraseIndex = Math.floor(Math.random() * possibleHelpfulPhrases.length);
let phrase = ""
let direction: "up" | "down" = "up"
let currentIndex = 0;
function increaseIndex(index: number, arrLength: number) {
    return (helpfulPhraseIndex + 1) % arrLength
}
function setNewPhrase() {
    helpfulPhraseIndex = increaseIndex(helpfulPhraseIndex, possibleHelpfulPhrases.length)
    phrase = "..." + possibleHelpfulPhrases[helpfulPhraseIndex];
}
function removeLastCharacter() {
    helpfulPhrase.innerText = helpfulPhrase.innerText.substring(0, currentIndex - 1);
    currentIndex--;
}
function addNewCharacter() {
    helpfulPhrase.innerText = phrase.substring(0, currentIndex + 1);
    currentIndex++;
}
helpfulPhrase.classList.add("Block", "LeftBlock");
setNewPhrase();
helpfulPhrase.style.width = `${phrase.length / 2 + 7}rem`
async function timeoutFunction() {
    if (direction === 'down') {
        removeLastCharacter();
        if (helpfulPhrase.innerText.length === 3) {
            direction = 'up';
            setNewPhrase();
            helpfulPhrase.style.width = `${phrase.length / 2 + 7}rem`
        }
    }
    else {
        if (helpfulPhrase.innerText.length % 4 === 2) {
            helpfulPhrase.innerText = helpfulPhrase.innerText = phrase.substring(0, currentIndex + 1) + "|";
        }
        else {
            addNewCharacter();
            if (helpfulPhrase.innerText.length === phrase.length) {
                direction = 'down';
                await new Promise((res) => setTimeout(res, 500))
            }
        }
    }
    setTimeout(timeoutFunction, 50);
}

setTimeout(timeoutFunction, 50)

container?.appendChild(helpfulPhrase);