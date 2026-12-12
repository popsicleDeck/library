let container = document.querySelector(".display");
let submit = document.querySelector("button[type='submit']");
let lib = [];
function Book(title, author, read) {
  this.title = title;
  this.author = author;
  this.read = read;
  this.id = crypto.randomUUID();
}

function addBookToLib(title, author, read) {
  lib.push(new Book(title, author, read));
}
function createCard(b) {
  let title = document.createElement("p");
  let author = document.createElement("p");
  let card = document.createElement("div");
  title.classList.add("title");
  title.textContent = b.title;
  author.classList.add("author");
  author.textContent = b.author;
  card.classList.add("card");
  card.appendChild(title);
  card.appendChild(author);
  let remove = document.createElement("button");
  remove.textContent = "Remove";
  remove.classList.add("remove");
  // card.setAttribute("data-index-number", b.id);
  card.appendChild(remove);
  let readbtn = document.createElement("button");
  readbtn.textContent = b.read;
  readbtn.addEventListener("click", function () {
    if (this.textContent == "read") {
      this.textContent = "not read";
    } else {
      this.textContent = "read";
    }
  });
  card.appendChild(readbtn);

  container.appendChild(card);
  remove.addEventListener("click", function () {
    card.remove();
  });
}
function displayBooks() {
  for (const b of lib) {
    createCard(b);
  }
}
addBookToLib("Lolita", "pedo", "not read");
addBookToLib("Test", "test", "read");

displayBooks();

submit.addEventListener("click", function () {
  let authorV = document.querySelector("#author").value;
  let titleV = document.querySelector("#title").value;
  let readV = document.querySelector('input[name="radiobtn"]:checked').value;

  addBookToLib(titleV, authorV, readV);
  createCard(lib[lib.length - 1]);
});
console.log(lib);
