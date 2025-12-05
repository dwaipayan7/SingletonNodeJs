import fs from 'node:fs';
import path from 'node:path';

class PrivateConfigManager {
    constructor() {
        this.config = {};
    }

    loadConfig() {
        try {
            const filePath = path.resolve('config.json');
            const data = fs.readFileSync(filePath, 'utf8');
            this.config = JSON.parse(data);
        } catch (error) {
            console.error("Error loading configuration:", error.message);
            this.config = {}; 
        }
    }

    getConfig() {
        return this.config;
    }
}

class Singleton {
    static instance = null;

    static getInstance() {
        if (!Singleton.instance) {
            const manager = new PrivateConfigManager();
            manager.loadConfig();
            Singleton.instance = manager;
        }
        return Singleton.instance;
    }
}

export default Singleton;
