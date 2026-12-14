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
// get all questions + add new question
app.post("/api/krillion", (req,res) =>{
    const {question} = req.body
    if(!question) return res.status(400).send("Question is required")
    const id = Math.max(...questions.map(q => q.id),0) + 1
    const newQuestion = {id,question: question}
    questions.push(newQuestion)
    res.status(201).json({
        created:newQuestion,
        questions
    })
})
// search, modify, delete by id
app.get("/api/krillion/:id",(req,res) =>{
    const id = +req.params.id
    const existing = questions.find(q => q.id === id)
    if(!existing) return res.status(400).send({message:"This question doesnt exist"})
    res.status(200).json(existing)
})
app.put("/api/krillion/:id",(req,res) => {
    const id = +req.params.id
    const existing = questions.find(q => q.id === id)
    if(!existing) return res.status(400).send({message:"This question doesn't exist"})
    const {modifiedQuestion} = req.body
    if(!modifiedQuestion)
    {
    return res.status(400).send({message:"modifiedQuestion is required"})
    }
    existing.question = modifiedQuestion
    res.status(200).json(existing)    
})
app.delete("/api/krillion/:id",(req,res) =>{
    const id = +req.params.id
    const index = questions.findIndex(f => f.id === id)
    if(index === -1)
    {
        res.status(400).send({message:"This question doesn't exist"})
    }
    questions.splice(index,1)
    res.status(201).send({message:"Successfull deletion"})
})

app.listen(PORT, () =>{
    console.log(`Server is running on port http://localhost:${PORT}`)
})