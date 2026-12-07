const books = [
    {
        id:1,
        title:"Harry Potter 1",
        author:"J.K. Rowling",
        year:1997
    },
    {
        id:2,
        title:"Game of Thrones",
        author:"George R.R. Martin",
        year:1996
    },
    {
        id:3,
        title:"Lord of the Rings",
        author:"J. R. R. Tolkien",
        year:1954
    }
]
import express from "express"

const app = express()
app.use(express.json())
const PORT = 3000


//GET all
app.get("/books",(req,res) =>{
    res.json(books)
})
//GET by id
app.get("/books/:id", (req,res) =>{
    const book = books.find(b => b.id === parseInt(req.params.id))
    if(!book) return res.status(404).send("The book with the given ID was not found")
    res.json(book)
})
// POST 
app.post("/books", (req,res) =>{
    console.log(req.body)
    const {title,author,year} = req.body
    if(!title || !author || !year == undefined) return res.status(400).send("All fields are required")
    const id = Math.max(...books.map(b => b.id),0) + 1
    const book = {id,title,author,year}
    books.push(book)
    res.status(201).json(book)
})
// PUT by id
app.put("/books/:id", (req,res) =>{
    const id = +req.params.id
    const book = books.find(b => b.id === id)
    if(!book) return res.status(404).send("The book with the given ID was not found")
    const {title,author,year} = req.body
    if(!title || !author || !year == undefined) return res.status(400).send("All fields are required")
    book.title = title
    book.author = author
    book.year = year
    res.json(book)
})
//DELETE by id
app.delete("/books/:id", (req,res) =>{
    const id = +req.params.id
    const bookIndex = books.findIndex(b => b.id === id)
    if(bookIndex === -1) return res.status(404).send("The book with the given ID was not found")
    const deletedBook = books.splice(bookIndex,1)
    res.json(deletedBook[0])
})
app.listen(PORT, () =>
{
    console.log(`Server runs on port http://localhost:${PORT}`)
})
