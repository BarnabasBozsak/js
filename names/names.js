import express from "express"
const PORT = 3001
const app = express()
app.use(express.json())
const names = [
    {id:1,name:"Anna",age:18},
    {id:2,name:"Bob",age:19},
    {id:3,name:"Cloe",age:20},
    {id:4,name:"Dave",age:21},
    {id:5,name:"Ed",age:22}
]
app.get("/names/",(req,res) =>{
    res.json(names)
}) 
app.listen(PORT, () =>{
    console.log(`Fut a szerver a porton: ${PORT}`)
})