import 'dotenv/config';

export default {
  "expo": {
    "name": "Boxons",
    "slug": "boxons",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "scheme": "myapp",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/images/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "package": "com.torpenn.boxons",
      "permissions": [
        "FOREGROUND_SERVICE"
      ]
    },
    "web": {
      "bundler": "metro",
      "output": "static",
      "favicon": "./assets/images/favicon.png"
    },
    "plugins": [
      "expo-router"
    ],
    "experiments": {
      "typedRoutes": true
    },
    "extra": {
      "router": {
        "origin": false
      },
      "eas": {
        "projectId": process.env.EXPO_EAS_PROJECT_ID
      }
    },
    "owner": "torpenn",
    "runtimeVersion": {
      "policy": "appVersion"
    },
    "updates": {
      "url": process.env.EXPO_EAS_UPDATE_URL
    }
  }
};
