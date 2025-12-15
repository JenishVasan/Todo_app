let express = require('express')
let controller = require('../controllers/controller')
let routers = express.Router()

routers.get('/' , controller.home )

routers.post('/' , controller.add)

routers.get('/delete/:id',controller.del )

routers.get('/edit/:id',controller.edit)



module.exports = routers