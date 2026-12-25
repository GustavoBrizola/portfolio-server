import { Hono } from "hono";
import type { BlankSchema } from "hono/types";

const HelloWorld = new Hono<{}, BlankSchema, '/'>;
const URL: string = 'hello-world';

HelloWorld.get('/', (c) => {
    return c.json({ message: 'Hello World!' })
})


// DISCOVERY
// An Hono instance can set route to itself
HelloWorld.route(`/${URL}`, HelloWorld);

export default HelloWorld;
