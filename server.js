import express from 'express'
import cors from 'cors'
import connection from './db.js'

const app = express()

app.use(cors())
app.use(express.json())

// GET - List all musics
app.get('/musicas', (req, res) => {
  const sql = 'SELECT * FROM Isabelli_musicas'

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err)
      return res.status(500).json({ error: 'Database error' })
    }

    res.json(results)
  })
})

// POST - Add new music
app.post('/musicas', (req, res) => {
  const { titulo, artista, album, genero, ano } = req.body

  const sql = `
    INSERT INTO Isabelli_musicas
    (titulo, artista, album, genero, ano)
    VALUES (?, ?, ?, ?, ?)
  `

  connection.query(sql, [titulo, artista, album, genero, ano], (err) => {
    if (err) {
      console.error(err)
      return res.status(500).json({ error: 'Insert error' })
    }

    res.json({ message: 'Music added successfully!' })
  })
})

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000')
})