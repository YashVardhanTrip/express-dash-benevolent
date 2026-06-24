const fs = require('fs');
const path = require('path');

/**
 * Environment setup and validation script.
 * Ensures Node.js version is compatible and required files/directories exist.
 */

// 1. Check Node.js version (>=18.0.0)
const REQUIRED_NODE_VERSION = 18;
const currentMajorVersion = parseInt(process.versions.node.split('.')[0], 10);

if (currentMajorVersion < REQUIRED_NODE_VERSION) {
  console.error(`Error: Node.js version ${REQUIRED_NODE_VERSION} or higher is required.`);
  console.error(`Current version: ${process.version}`);
  process.exit(1);
}

// 2. Initialize .env if missing
const envPath = path.join(__dirname, '..', '.env');
const envExamplePath = path.join(__dirname, '..', '.env.example');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('Created .env from .env.example');
  } else {
    console.warn('Warning: .env.example not found. Skipping .env creation.');
  }
}

// 3. Ensure data directory exists (based on default DB_PATH)
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
  console.log('Created data directory');
}

console.log('Environment validation successful.');
