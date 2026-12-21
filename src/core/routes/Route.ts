import { Hono } from 'hono'
import coreRoute from './RouteConfig';

const appRoute = new Hono<{}>;

// Determines plugin path
appRoute.route(coreRoute.path, coreRoute.childrens[0]);
appRoute.route(coreRoute.path, coreRoute.childrens[1]);

export default appRoute;
