import express from "express"
import cors from "cors"
import {people} from "./people.js"

const app = express()

const port = 3333

app.use(cors())

// get post put patch delete

app.get("/", (request, response) => {
    response.json(people)
})

//deixar server online
app.listen(port, () => {
    console.log(`Servidor rodando na porta: ${port}`)
})