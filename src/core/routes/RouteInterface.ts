import { Hono } from "hono";

export default
interface routesInterface {
    id: string;
    path: string;
    childrens: Hono[];
}
