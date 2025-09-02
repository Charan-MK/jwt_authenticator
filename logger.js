// const fs = require('fs');
// const path = require('path');
const chalk = require('chalk');

function formatMessage(message, level){
    const timeStamp = new Date().toISOString();
    return `[${timeStamp}] [${level.toUpperCase()}]: ${message}`;
}

const logger = {
    info: (msg) => {
        const formattedmsg = formatMessage(msg, 'info',);
        console.log(chalk.blueBright(formattedmsg));
    },
    warn: (msg) => {
        const formattedmsg = formatMessage(msg, 'warn');
        console.log(chalk.yellow(formattedmsg));
    },
    error: (msg) => {
        const formattedmsg = formatMessage(msg, 'error');
        console.log(chalk.red.bold(formattedmsg));
    },
};

module.exports = logger;