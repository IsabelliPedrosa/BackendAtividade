import mysql from 'mysql2'

const connection = mysql.createConnection({
  host: 'benserverplex.ddns.net',
  user: 'alunos',
  password: 'senhaAlunos',
  database: 'web_03tb'
})

connection.connect((err) => {
  if (err) {
    console.error('Database connection error:', err)
  } else {
    console.log('Connected to MySQL!')
  }
})

export default connection