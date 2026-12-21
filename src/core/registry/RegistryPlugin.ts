import { Hono } from "hono";
import Registry from "./Registry";

// const AppRegistry = new Hono<{}>

class Plugin extends Registry {
    constructor() {
        super();
    }

    private async Import(plugin: Hono) {
        return plugin;
    }

    public async Load(plugin: Hono) {
        return this.Import(plugin);
    }

}

export default Plugin;
