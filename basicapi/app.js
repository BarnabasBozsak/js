import express from "express"

const PORT = 3000
const app = express()
app.use(express.json())

const books = [
    {
        id:1,
        title:"Harry Potter 1."
    },
     {
        id:2,
        title:"Harry Potter 2."
    },
     {
        id:3,
        title:"Harry Potter 3."
    },
     {
        id:4,
        title:"Harry Potter 4."
    },
     {
        id:5,
        title:"Harry Potter 5."
    },
     {
        id:6,
        title:"Harry Potter 6."
    },
     {
        id:7,
        title:"Harry Potter 7."
     }
    
]
app.get("/books",(req,res) =>{
    res.json(books)
})

app.get("/",(req,res) => {
    res.send("<h1>Üdvözöllek az oldalamon</h1>")
    //res.json({message: "<h1>Üdvözöllek az oldalamon</h1>"})
})

app.listen(PORT, () =>{
    console.log(`Fut a szerver a porton: ${PORT}`)
})
