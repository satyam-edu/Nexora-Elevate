// Seed data. Also used as a fallback when MySQL is unreachable.
module.exports = [
  { name: 'Apex Pro Controller', category: 'gaming', price: 69.00, description: 'Wireless pad with haptic triggers and hall-effect sticks.', specs: '40h battery · Bluetooth 5.2', badge: 'Bestseller', image: 'controller' },
  { name: 'Nova X Handheld Console', category: 'gaming', price: 449.00, description: '7-inch OLED handheld that plays your full library on the go.', specs: '7" OLED · 512GB', badge: 'New', image: 'console' },
  { name: 'Halo ANC Headphones', category: 'audio', price: 189.00, description: 'Studio-tuned wireless headphones with adaptive noise cancelling.', specs: '45h battery · ANC', badge: null, image: 'headphones' },
  { name: 'Pulse Gaming Headset', category: 'audio', price: 89.00, description: 'Low-latency 2.4GHz headset with a detachable boom mic.', specs: '2.4GHz · 7.1 surround', badge: null, image: 'headset' },
  { name: 'Forge 75 Keyboard', category: 'peripherals', price: 129.00, description: 'Hot-swappable 75% mechanical keyboard with gasket mount.', specs: 'Hot-swap · RGB', badge: 'Popular', image: 'keyboard' },
  { name: 'Glide Wireless Mouse', category: 'peripherals', price: 59.00, description: 'Featherweight 58g mouse with a 26K DPI sensor.', specs: '58g · 26K DPI', badge: null, image: 'mouse' },
  { name: 'Orbit 27" 165Hz Monitor', category: 'peripherals', price: 299.00, description: 'QHD IPS display with 1ms response and HDR support.', specs: '27" QHD · 165Hz', badge: null, image: 'monitor' },
  { name: 'Beacon Smart Speaker', category: 'smart', price: 99.00, description: 'Room-filling sound with voice control and smart-home hub built in.', specs: 'Wi-Fi 6 · Voice', badge: 'New', image: 'speaker' },
];
