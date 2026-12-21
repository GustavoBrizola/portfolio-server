import { Hono } from "hono";


const HiDad = new Hono;
const URL: string = 'hi-dad';

HiDad.get('/', (c) => c.text('Hi dad!'));

HiDad.route(`/${URL}`, HiDad);
export default HiDad;
