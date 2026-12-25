import { Hono } from 'hono'
import appRoute from '@/core/routes/Route';
import { cors } from 'hono/cors';

const App = new Hono<{}>()
    .use(cors());

App.get('/', (c) => c.text("GET /"));
App.route('/', appRoute);

export default App
