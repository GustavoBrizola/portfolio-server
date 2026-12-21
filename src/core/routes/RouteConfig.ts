import type routesInterface from "./RouteInterface";

import HelloWorld from "@/plugins/hello-world";
import HiDad from "@/plugins/hi-dad";

const coreRoute: routesInterface = {
        id: 'plugins',
        path: '/plugin',
        childrens: [
            HelloWorld,
            HiDad,
        ],
}

export default coreRoute;
