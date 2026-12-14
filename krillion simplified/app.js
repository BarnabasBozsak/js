import express from "express"
const app = express()
const PORT = 3000

app.use(express.json())

const questions = [
    {
        id:1,
        question:"Who am I?",
    },
    {
        id:2,
        question:"Who is the president of the USA?"
    },
    {
        id:3,
        question:"Who is the main character from the Dragon Ball anime?"
    }
]
const answers = []

app.get("/api/krillion", (req,res) =>{
    res.json(questions)
})
// app.post("/api/krillion", (req,res) =>{
//     const {question} = req.body
//     if(!question) return res.status(400).send("Question is required")
//     const id = Math.max(...questions.map(q => q.id),0) + 1
//     const newQuestion = {id,question}
//     questions.push(newQuestion)
//     res.status(201).json(newQuestion)
// })
app.get("/api/krillion/:id",(req,res) => {
    const id = +req.params.id
    const question = questions.find(q => q.id === id)
    if(!question) return res.status(400).send({message:"This question doesnt exist"})
    res.status(201).json(question)
})
app.put("/api/krillion/:id",(req,res) => {
    const id = +req.params.id
    const search = questions.find(q => q.id === id)
    if(!search) return res.status(400).send({message:"This question doesn't exist"})
    const {modifiedQuestion} = req.body
    questions.question = modifiedQuestion
    res.status(201).send(modifiedQuestion)
})
app.listen(PORT, () =>{
    console.log(`Server is running on port http://localhost:${PORT}`)
})