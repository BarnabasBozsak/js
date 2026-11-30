import express from "express";

const PORT = 3000;
const app = express();
app.use(express.json());

const books = [
  {
    id: 1,
    title: "Harry Potter 1.",
  },
  {
    id: 2,
    title: "Harry Potter 2.",
  },
  {
    id: 3,
    title: "Harry Potter 3.",
  },
  {
    id: 4,
    title: "Harry Potter 4.",
  },
  {
    id: 5,
    title: "Harry Potter 5.",
  },
  {
    id: 6,
    title: "Harry Potter 6.",
  },
  {
    id: 7,
    title: "Harry Potter 7.",
  },
];
app.get("/books", (req, res) => {
  res.json(books);
});
app.get("/books/:id", (req, res) => {
  const ID = +req.params.id;
  const book = books.find((b) => b.id === ID);
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  console.log(typeof ID);
  res.json(book);
});
app.get("/", (req, res) => {
  res.send("<h1>Üdvözöllek az oldalamon</h1>");
  //res.json({message: "<h1>Üdvözöllek az oldalamon</h1>"})
});
app.post("/books", (req, res) => {
  //const title = req.body.title
  console.log(req.body)
  const { title, } = req.body
  if(!title)
  {
    return res.status(400).json({message: "Title is required"})
  }
  const id = Math.max(...books.map(b => b.id),0) + 1
  const book = {id,title}
  books.push(book)
  res.json(book)
});
app.put("/books/:id",(req,res) =>{
  const ID = +req.params.id;
  const book = books.find((b) => b.id === ID);
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
   const { title, } = req.body
  if(!title)
  {
    return res.status(400).json({message: "Title is required"})
  }
  book.title = title
  res.json(book);
})
app.listen(PORT, () => {
  console.log(`Fut a szerver a porton: ${PORT}`);
});
