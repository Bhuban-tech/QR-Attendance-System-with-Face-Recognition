const { sequelize } = require('./src/models')

sequelize.authenticate()
  .then(() => {
    console.log('Database connected ')
    // sync() creates tables automatically in MySQL!
    return sequelize.sync({ force: false })
  })
  .then(() => {
    console.log('Tables created ')
  })
  .catch((err) => {
    console.error('Error ❌', err.message)
  })