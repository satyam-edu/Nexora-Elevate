// Seed data. Also used as a fallback when MySQL is unreachable.
module.exports = [
  { name: 'Apex Pro Controller', category: 'gaming', price: 5999, description: 'Wireless pad with haptic triggers and hall-effect sticks.', specs: '40h battery · Bluetooth 5.2', badge: 'Bestseller', image: 'controller' },
  { name: 'Nova X Handheld Console', category: 'gaming', price: 44999, description: '7-inch OLED handheld that plays your full library on the go.', specs: '7" OLED · 512GB', badge: 'New', image: 'console' },
  { name: 'Halo ANC Headphones', category: 'audio', price: 15999, description: 'Studio-tuned wireless headphones with adaptive noise cancelling.', specs: '45h battery · ANC', badge: null, image: 'headphones' },
  { name: 'Pulse Gaming Headset', category: 'audio', price: 7499, description: 'Low-latency 2.4GHz headset with a detachable boom mic.', specs: '2.4GHz · 7.1 surround', badge: null, image: 'headset' },
  { name: 'Forge 75 Keyboard', category: 'peripherals', price: 10999, description: 'Hot-swappable 75% mechanical keyboard with gasket mount.', specs: 'Hot-swap · RGB', badge: 'Popular', image: 'keyboard' },
  { name: 'Glide Wireless Mouse', category: 'peripherals', price: 4999, description: 'Featherweight 58g mouse with a 26K DPI sensor.', specs: '58g · 26K DPI', badge: null, image: 'mouse' },
  { name: 'Orbit 27" 165Hz Monitor', category: 'peripherals', price: 24999, description: 'QHD IPS display with 1ms response and HDR support.', specs: '27" QHD · 165Hz', badge: null, image: 'monitor' },
  { name: 'Beacon Smart Speaker', category: 'smart', price: 8499, description: 'Room-filling sound with voice control and smart-home hub built in.', specs: 'Wi-Fi 6 · Voice', badge: 'New', image: 'speaker' },
];
