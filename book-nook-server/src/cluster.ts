import cluster from 'cluster';
import os from 'os';

const startWorker = () => {
  // Use require to avoid top-level await in CJS
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  require('./index');
};

if (cluster.isPrimary) {
  const cpuCount = os.cpus().length;
  console.log(`Primary ${process.pid} starting ${cpuCount} workers`);
  for (let i = 0; i < cpuCount; i++) cluster.fork();

  cluster.on('exit', (worker) => {
    console.log(`Worker ${worker.process.pid} died. Starting a new one...`);
    cluster.fork();
  });
} else {
  startWorker();
}
