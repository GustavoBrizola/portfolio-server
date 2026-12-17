import { Hono } from "hono";

const HelloWorld = new Hono();

HelloWorld.get('/', (c) => { return c.text('Hello World!') });
// HelloWorld.post     ('/', (c) => {return c.text('Hello World!')});
// HelloWorld.put      ('/', (c) => {return c.text('Hello World!')});
// HelloWorld.delete   ('/', (c) => { return c.text('Hello World!') });

export default HelloWorld;
