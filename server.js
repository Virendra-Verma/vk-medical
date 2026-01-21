const jsonServer = require('json-server')
const server = jsonServer.create()
const router = jsonServer.router('db.json')
const middlewares = jsonServer.defaults()

server.use(middlewares)
server.use('', router)
server.listen(process.env.PORT || 8080, () => {
    console.log('JSON Server is running')
})



// VK Medical Mock API Server
// Developed & maintained by Virendra Kumar Verma