let books = [
  { title: "1984", author: "George Orwell", category: "Fiction", image: "https://picsum.photos/200/300?random=1", progress: 30 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", category: "Classic", image: "https://picsum.photos/200/300?random=2", progress: 20 },
  { title: "Atomic Habits", author: "James Clear", category: "Self-help", image: "https://picsum.photos/200/300?random=3", progress: 50 },
  { title: "Sapiens", author: "Yuval Noah Harari", category: "History", image: "https://picsum.photos/200/300?random=4", progress: 60 },
  { title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", image: "https://picsum.photos/200/300?random=5", progress: 40 },
  { title: "Educated", author: "Tara Westover", category: "Education", image: "https://picsum.photos/200/300?random=6", progress: 10 },
  { title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", image: "https://picsum.photos/200/300?random=7", progress: 70 },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Classic", image: "https://picsum.photos/200/300?random=8", progress: 25 },
  { title: "Becoming", author: "Michelle Obama", category: "Education", image: "https://picsum.photos/200/300?random=9", progress: 90 },
  { title: "The Hobbit", author: "J.R.R. Tolkien", category: "Fiction", image: "https://picsum.photos/200/300?random=10", progress: 15 },
];

function renderBooks() {
  const allBooks = document.getElementById("allBooks");
  allBooks.innerHTML = "";
  books.forEach((book, index) => {
    allBooks.innerHTML += `
      <div class="book-card" data-index="${index}">
        <img src="${book.image}" alt="Book Cover">
        <h3>${book.title}</h3>
        <p>${book.author}</p>
        <small>Category: ${book.category}</small>
        <button onclick="borrowBook(${index}, this)">Borrow</button>
        
        <div class="progress">
          <div class="progress-bar" style="width: ${book.progress}%; transition: width 0.5s;"></div>
        </div>
        
        <div class="update-progress">
          <input type="range" id="progress-${index}" min="0" max="100" value="${book.progress}" 
            oninput="showProgress(${index}, this.value)">
          <span id="progress-value-${index}">${book.progress}%</span>
          <button onclick="updateProgress(${index})">Save</button>
        </div>
      </div>
    `;
  });
}

function showProgress(index, value) {
  document.getElementById(`progress-value-${index}`).innerText = value + "%";
}

function updateProgress(index) {
  const newVal = document.getElementById(`progress-${index}`).value;
  books[index].progress = parseInt(newVal);
  renderBooks();
}


function borrowBook(index, button) {
  const borrowedList = document.getElementById("borrowedList");
  if (button.innerText === "Borrow") {
    button.innerText = "Borrowed ✅";
    button.style.background = "#06d6a0";

    const borrowedCard = document.createElement("div");
    borrowedCard.classList.add("book-card");
    borrowedCard.setAttribute("data-title", books[index].title);
    borrowedCard.innerHTML = `
      <h3>${books[index].title}</h3>
      <p>${books[index].author}</p>
      <button onclick="returnBook('${books[index].title}')">Return</button>
    `;
    borrowedList.appendChild(borrowedCard);

    const emptyMsg = borrowedList.querySelector(".empty-msg");
    if (emptyMsg) emptyMsg.style.display = "none";
  }
}

function returnBook(title) {
  const borrowedList = document.getElementById("borrowedList");
  const borrowedCard = borrowedList.querySelector(`[data-title="${title}"]`);
  if (borrowedCard) borrowedList.removeChild(borrowedCard);

  const allButtons = document.querySelectorAll(".book-card button");
  allButtons.forEach(btn => {
    if (btn.parentElement.querySelector("h3").innerText === title) {
      btn.innerText = "Borrow";
      btn.style.background = "#f72585";
    }
  });

  if (borrowedList.children.length === 0) {
    borrowedList.innerHTML = `<p class="empty-msg">No books borrowed yet.</p>`;
  }
}
document.getElementById("searchBar").addEventListener("keyup", function () {
  const query = this.value.toLowerCase();
  const cards = document.querySelectorAll("#allBooks .book-card");
  cards.forEach(card => {
    const title = card.querySelector("h3").innerText.toLowerCase();
    const author = card.querySelector("p").innerText.toLowerCase();
    if (title.includes(query) || author.includes(query)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

document.getElementById("categoryFilter").addEventListener("change", function () {
  const category = this.value.toLowerCase();
  const cards = document.querySelectorAll("#allBooks .book-card");
  cards.forEach(card => {
    const cat = card.querySelector("small").innerText.toLowerCase();
    if (category === "all" || cat.includes(category)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

const modal = document.getElementById("bookModal");
const addBookBtn = document.getElementById("addBookBtn");
const closeBtn = document.querySelector(".close");
const bookForm = document.getElementById("bookForm");

addBookBtn.onclick = () => modal.style.display = "flex";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; }

bookForm.onsubmit = (e) => {
  e.preventDefault();
  const newBook = {
    title: document.getElementById("title").value,
    author: document.getElementById("author").value,
    category: document.getElementById("category").value,
    image: document.getElementById("image").value || "https://picsum.photos/200/300?random=" + Math.floor(Math.random()*1000),
    progress: parseInt(document.getElementById("progress").value) || 0,
  };
  books.push(newBook);
  renderBooks();
  modal.style.display = "none";
  bookForm.reset();
};

renderBooks();
