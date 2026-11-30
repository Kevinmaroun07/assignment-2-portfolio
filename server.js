#!/usr/bin/env node

/**
 * Packages used by the server.
 */

require('./config/db');
var app = require('./config/app');
var connectDatabase = require('./config/mongoose');
var mongoose = require('mongoose');
var debug = require('debug')('webproject:server');
var http = require('http');

/**
 * Read the port setting and save it in Express.
 */

var port = normalizePort(process.env.PORT || '3000');
app.set('port', port);

/**
 * Create the web server.
 */

var server = http.createServer(app);

/**
 * Set up the server to use the chosen port.
 */

server.on('error', onError);
server.on('listening', onListening);

// Wait for Atlas to connect before starting the server.
async function startServer() {
  try {
    await connectDatabase();
    console.log('Connected to MongoDB.');
    server.listen(port);
  } catch (error) {
    console.error("The app couldn't start. Check MONGODB_URI and Atlas.");
    process.exitCode = 1;
  }
}
startServer();

process.on('SIGINT', function() {
  server.close(async function() { await mongoose.disconnect(); process.exit(0); });
});

/**
 * Turn the port setting into a number or a pipe name. Return false if the number is below zero.
 */

function normalizePort(val) {
  var port = parseInt(val, 10);

  if (isNaN(port)) {
    // named pipe
    return val;
  }

  if (port >= 0) {
    // port number
    return port;
  }

  return false;
}

/**
 * Handle server errors.
 */

function onError(error) {
  if (error.syscall !== 'listen') {
    throw error;
  }

  var bind = typeof port === 'string'
    ? 'Pipe ' + port
    : 'Port ' + port;

  // show a short message for these server errors
  switch (error.code) {
    case 'EACCES':
      console.error(bind + ' needs permission to open.');
      process.exit(1);
      break;
    case 'EADDRINUSE':
      console.error(bind + ' is already in use');
      process.exit(1);
      break;
    default:
      throw error;
  }
}

/**
 * Show the port once the server has started.
 */

function onListening() {
  var addr = server.address();
  var bind = typeof addr === 'string'
    ? 'pipe ' + addr
    : 'port ' + addr.port;
  debug('Listening on ' + bind);
  console.log('StudySpot is running at http://localhost:' + port);
}
