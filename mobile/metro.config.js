const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
// the plain logic the app shares with the website lives beside this folder
config.watchFolders = [path.resolve(__dirname, '../shared')];

module.exports = config;
