type LogPayload = unknown[];

const canLog = __DEV__;

export const logger = {
  log: (...args: LogPayload) => {
    if (canLog) {
      console.log(...args);
    }
  },
  warn: (...args: LogPayload) => {
    if (canLog) {
      console.warn(...args);
    }
  },
  error: (...args: LogPayload) => {
    if (canLog) {
      console.error(...args);
    }
  },
};
