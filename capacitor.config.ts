import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.pubhub.app",
  appName: "PUB Student Hub",
  webDir: "dist",
  server: {
    androidScheme: "https"
    // For live reload during development:
    // url: "http://192.168.0.100:5173",
    // cleartext: true
  }
};

export default config;