const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// 公网地址
const url = 'https://contractors-months-consensus-peas.trycloudflare.com';

// 生成二维码
QRCode.toFile(
  path.join(__dirname, 'qrcode.png'),
  url,
  {
    width: 500,
    margin: 2,
    color: {
      dark: '#000000',
      light: '#FFFFFF'
    }
  },
  (err) => {
    if (err) {
      console.error('生成二维码失败:', err);
      process.exit(1);
    }
    console.log('✅ 二维码生成成功！');
    console.log('📁 保存位置: ' + path.join(__dirname, 'qrcode.png'));
    console.log('🔗 访问地址: ' + url);
  }
);
