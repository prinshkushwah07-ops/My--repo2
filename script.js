const wordInput = document.querySelector("#wordInput");
const searchBtn = document.querySelector("#searchBtn");
const resultBox = document.querySelector("#resultBox");
const wordTitle = document.querySelector("#wordTitle");

const wordMeaning = document.querySelector("#wordMeaning");
const wordExample = document.querySelector("#wordExample");
const saveBtn = document.querySelector("#saveBtn");
// const saveWords = document.querySelector("#saveWords");
const wordList = document.querySelector("#wordList");

function getWordDetails(word) {
  const dummyData = {
    meaning: "The act of creating something new or introducing change.",
    example: "Innovation drives the success of modern technology.",
  };
  return dummyData;
}

searchBtn.addEventListener("click", () => {
  const word = wordInput.value.trim();

  if (word === "") {
    alert("Please Enter a Word");
    return;
  }
  const details = getWordDetails(word);

  wordTitle.textContent = word.charAt(0).toUpperCase() + word.slice(1);
  wordMeaning.textContent = `Meaning: ${details.meaning}`;
  wordExample.textContent = `Example: ${details.example}`;
  resultBox.classList.remove("hidden");
});

let savedWords = JSON.parse(localStorage.getItem("wordBank")) || [];
displaySavedWords();

saveBtn.addEventListener("click", () => {
  const word = wordTitle.innerHTML;
  console.log(word);

  if (!savedWords.includes(word)) {
    savedWords.push(word);
    localStorage.setItem("wordBank", JSON.stringify(savedWords));
    displaySavedWords();
    alert("Word Saved Successfully");
  } else {
    alert("This word is already Saved");
  }
});

function displaySavedWords() {
  wordList.innerHTML = "";
  savedWords.forEach((word) => {
    const li = document.createElement("li");
    li.textContent = word;
    wordList.appendChild(li);
  });
}

// localStorage.setItem("key1" , {name:"ajhddh"})
// localStorage.setItem("key1" , JSON.Stringify{name:"ajhddh"})
// console.log(localStorage.getItem("key1"));
// console.log(JSON.parse(localStorage.getItem("key1")));

//JSON.parse() -> Converts JSON String into Objects.
//JSON.Stringify() -> Converts Object to JSON String.
