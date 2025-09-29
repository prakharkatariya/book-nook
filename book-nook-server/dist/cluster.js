"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cluster_1 = __importDefault(require("cluster"));
const os_1 = __importDefault(require("os"));
const startWorker = () => {
    require('./index');
};
if (cluster_1.default.isPrimary) {
    const cpuCount = os_1.default.cpus().length;
    console.log(`Primary ${process.pid} starting ${cpuCount} workers`);
    for (let i = 0; i < cpuCount; i++)
        cluster_1.default.fork();
    cluster_1.default.on('exit', (worker) => {
        console.log(`Worker ${worker.process.pid} died. Starting a new one...`);
        cluster_1.default.fork();
    });
}
else {
    startWorker();
}
//# sourceMappingURL=cluster.js.map