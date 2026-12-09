let container = document.querySelector(".display");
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

function displayBooks() {
  for (const b of lib) {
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

    container.appendChild(card);
  }
}

addBookToLib("Lolita", "pedo", "not read");
addBookToLib("Test", "test", "read");
displayBooks();
console.log(lib);
