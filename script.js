const myLibrary = [];

function Book(title, author, discription) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.discription = discription;
}

function addBookToLibrary(title, author, discription) {
  myLibrary.push(new Book(title, author, discription));
}

function deleteBookByTitle(title) {
  const index = myLibrary.findIndex(book => book.title === title);
  if (index !== -1) {
    myLibrary.splice(index, 1); 
  }
}

function displayBookByTitle(title) {
  const index = myLibrary.findIndex(book => book.title === title);
  if (index !== -1) {
    const BOOKS = myLibrary[index];            

    descTitle.textContent = BOOKS.title;
    descAuthor.textContent = "Author: " + BOOKS.author;
    descText.textContent = BOOKS.discription || "No description available";

    bookDesc.style.display = "flex";
  }
}

function addToClass(className, tobeadded) {
  document.querySelectorAll("." + className).forEach(el => {
    el.innerHTML += tobeadded;
  });
}

const openPopupBtn = document.getElementById("openPopup");
const closePopupBtn = document.getElementById("closePopup");
const popup = document.getElementById("popup");
const submitBookBtn = document.getElementById("submitBook");

openPopupBtn.addEventListener("click", () => {
  popup.style.display = "flex";

  submitBookBtn.onclick = () => {
    addBookToLibrary(
      document.getElementById("bookName").value,
      document.getElementById("writerName").value,
      document.getElementById("description").value
    );

    document.getElementById("bookName").value = "";
    document.getElementById("writerName").value = "";
    document.getElementById("description").value = "";

    popup.style.display = "none";
    AvailableBooks.click();
  };
});

closePopupBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

const AvailableBooks = document.getElementById("availableBooks");
const booksList = document.getElementById("Bookslist");

const bookDesc = document.getElementById("bookDesc");
const closeBookDesc = document.getElementById("closeBookDesc");

const descTitle = document.getElementById("descTitle");
const descAuthor = document.getElementById("descAuthor");
const descText = document.getElementById("descText");

AvailableBooks.addEventListener("click", () => {
  booksList.querySelectorAll(".bookcontainer").forEach(el => el.remove());

  for (let BOOKS of myLibrary) {
    let newdiv = document.createElement("div");
    newdiv.className = "bookcontainer";
    newdiv.myData = BOOKS;
    newdiv.innerHTML = `<h1>${BOOKS.title}</h1>`;

    let icondiv = document.createElement("div");
    icondiv.className = "tiview";
    icondiv.innerHTML = `<i class="ri-timeline-view desc-icon"></i>`;

    icondiv.querySelector(".desc-icon").addEventListener("click", (e) => {
      e.stopPropagation();
      displayBookByTitle(BOOKS.title);          
    });

    newdiv.appendChild(icondiv);
    booksList.appendChild(newdiv);
  }
});

closeBookDesc.addEventListener("click", () => {
  bookDesc.style.display = "none";
});

const Remove = document.getElementById("remove");

Remove.addEventListener("click", () => {
  AvailableBooks.click();
  booksList.querySelectorAll(".tiview").forEach(el => {
    el.innerHTML = `<i class="ri-eraser-fill"></i>`;
    const icon = el.querySelector(".ri-eraser-fill");

    icon.addEventListener("click", () => {
      deleteBookByTitle(el.parentElement.myData.title);
      AvailableBooks.click();
    });
  });
});

const Edit = document.getElementById("editButton");

Edit.addEventListener("click", () => {
  AvailableBooks.click();

  booksList.querySelectorAll(".tiview").forEach(e1 => {
    e1.innerHTML = `<i class="ri-edit-2-line"></i>`;
    const icon = e1.querySelector(".ri-edit-2-line");

    icon.addEventListener("click", () => {
      const b = e1.parentElement.myData;

      popup.style.display = "flex";
      document.getElementById("write").textContent = "Edit The Book";

      document.getElementById("bookName").value = b.title;
      document.getElementById("writerName").value = b.author;
      document.getElementById("description").value = b.discription;

      submitBookBtn.onclick = () => {
        b.title = document.getElementById("bookName").value;
        b.author = document.getElementById("writerName").value;
        b.discription = document.getElementById("description").value;

        popup.style.display = "none";
        document.getElementById("bookName").value = "";
        document.getElementById("writerName").value = "";
        document.getElementById("description").value = "";
        AvailableBooks.click();
      };
    });
  });
});

const Search = document.getElementById("search");      
Search.addEventListener("click", () => {
  let title = document.getElementById("searchbook").value; 
  displayBookByTitle(title);
});
