export interface DeviceProfile {
    name: string;
    userAgent: string;
    platform: string;
    vendor: string;
    screenWidth: number;
    screenHeight: number;
  }
  
  export const DEVICE_PROFILES: DeviceProfile[] = [
    {
      name: 'Chrome on Windows',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      platform: 'Win32',
      vendor: 'Google Inc.',
      screenWidth: 1920,
      screenHeight: 1080,
    },
    {
      name: 'Safari on macOS',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
      platform: 'MacIntel',
      vendor: 'Apple Computer, Inc.',
      screenWidth: 2560,
      screenHeight: 1440,
    },
    {
      name: 'Firefox on Windows',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:134.0) Gecko/20100101 Firefox/134.0',
      platform: 'Win32',
      vendor: '',
      screenWidth: 1920,
      screenHeight: 1080,
    },
    {
      name: 'Edge on Windows',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0',
      platform: 'Win32',
      vendor: 'Google Inc.',
      screenWidth: 1920,
      screenHeight: 1080,
    },
    {
      name: 'Chrome on macOS',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      platform: 'MacIntel',
      vendor: 'Google Inc.',
      screenWidth: 2560,
      screenHeight: 1440,
    },
  ];
  