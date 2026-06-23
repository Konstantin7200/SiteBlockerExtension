
const container = document.getElementById("Cont")!;
const possibleHelpfulPhrases = ["just close your laptop", "get up and take a stretch", "look out of the window and admire the beauty of the world", "remember why you got into this career", "drink some water"] as const
const helpfulPhrase=document.createElement('p')
helpfulPhrase.classList.add("Block", "LeftBlock");
helpfulPhrase.innerText ="...";
helpfulPhrase.innerText+=possibleHelpfulPhrases[Math.floor(Math.random() * possibleHelpfulPhrases.length)];
container?.appendChild(helpfulPhrase);