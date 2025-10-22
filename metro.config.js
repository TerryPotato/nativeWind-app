const { getDefaultConfig } = require('expo/metro-config')
const { withNativeWind } = require('nativewind/metro')

const projectRoot = __dirname
const config = getDefaultConfig(projectRoot)

// resolver path absoluto y convertir backslashes a forward slashes para evitar "\n" u otros escapes
const inputPath = path.resolve(projectRoot, 'global.css').replace(/\\/g, '/')

module.exports = withNativeWind(config, { input: inputPath })