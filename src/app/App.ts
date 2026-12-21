import { Hono } from 'hono'
import appRoute from '@/core/routes/Route';

const App = new Hono<{}>()
App.route('/', appRoute);

export default App
