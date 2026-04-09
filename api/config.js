// 数据库配置
const dotenv = require('dotenv');
dotenv.config();

const config = {
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'admin',
    password: process.env.DB_PASSWORD || '123456',
    database: process.env.DB_NAME || 'belanqin'
  },
  api: {
    baseUrl: '/api',
    timeout: 10000
  },
  secret: {
    jwtSecret: 'belanqin_secret_key'
  },

  // ==================
  // 微信小程序配置
  // ==================
  wechat: {
    appId: 'wx859014ea3ccc21e9',
    appSecret: 'b8c23eb600f0abaaab1250752cfa7ad2',
    loginUrl: 'https://api.weixin.qq.com/sns/jscode2session'
  }
};

module.exports = config;