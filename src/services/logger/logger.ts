// this is the logger for the browser
import pino from 'pino'

const logger = pino({
   browser: {
      asObject: true
   }
})

export const { warn, info, error, debug } = logger;

export default logger