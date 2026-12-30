const { exec } = require('child_process');
const _ = require('lodash');

// VULNERABLE: command injection
function ping(host) {
  exec('ping -c 1 ' + host);
}

// VULNERABLE: eval runs arbitrary code
function calculate(expression) {
  return eval(expression);
}

module.exports = { ping, calculate, merge: _.merge };
