import { Platform } from 'react-native';

// Usar versión web en navegadores, versión móvil en dispositivos
let App: any;

if (Platform.OS === 'web') {
  App = require('./index.web').default;
} else {
  App = require('../App').default;
}

export default App;
