const app = require('./app')

const port = process.env.PORT || 8080

app.listen(port, () => {
  console.log(`Deadline Guardian AI API listening on ${port}`)
})
