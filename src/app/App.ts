import { Hono } from 'hono'
import HelloWorld from '../plugins/hello-world/HelloWorld'

const portfolioServer = new Hono();

portfolioServer.get('/', (c) => {
  return c.text('Hello Hono!')
})

portfolioServer.route('/hello-world', HelloWorld);


export default portfolioServer
