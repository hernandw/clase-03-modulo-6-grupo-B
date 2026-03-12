import express from 'express'
import 'dotenv/config'

const app = express()

const PORT = process.env.PORT || 3000


//rutas
app.get('/', (req, res)=>{
    res.send('Página Principal')
})

app.get('/about', (req, res)=>{
    res.send('Página de Nosotros')
})

app.get('/contact', (req, res)=>{
    res.send("página de contactos")
})

app.listen(PORT, ()=>{
    console.log(`Server running on port: http://localhost:${PORT} `)
})