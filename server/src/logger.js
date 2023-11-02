import morgan from "morgan";
import moment from 'moment';
import winston from "winston";
import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const logDirectory = path.join(__dirname, 'logs');


const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({dirname: logDirectory, filename:  getLogFileName() })
  ]
})

const exceptionLogger = winston.createLogger({
  level: 'error', // Logging level for exceptions
  format: winston.format.json(), // Log format (JSON)
  transports: [
    new winston.transports.File({ filename: logDirectory }) // Log exceptions to a separate file
  ],
});

if (!fs.existsSync(logDirectory)) {
  fs.mkdirSync(logDirectory);
}
function getLogFileName() {
  const currentDate = moment().format('YYYY-MM-DD');
  return `access-${currentDate}.log`;
}

const accessLogStream = fs.createWriteStream(path.join(logDirectory,getLogFileName()),{flags: 'a'})
accessLogStream.on('error',(err)=>{
  console.error('Error writing to access log:', err)
})

const customMorganStream = {
  write: (message) => {
    accessLogStream.write(message);
  },
  exceptions: (err)=>{
    accessLogStream.write('Exception occurred: ' + err.stack + '\n')
    exceptionLogger.error(`Exception: ${err.stack} + \n'`)
  }
};

export {
    customMorganStream,
    logger

}