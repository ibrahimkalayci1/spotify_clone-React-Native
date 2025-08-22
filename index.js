import TrackPlayer from 'react-native-track-player';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

// Servisi burada register et
// TrackPlayer.registerPlaybackService(() => require('./service'));

// Uygulamayı başlat
AppRegistry.registerComponent(appName, () => App);
