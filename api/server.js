const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// 加载环境变量
dotenv.config();

const apiRoutes = require('./api');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 给根路径加一个简单响应
app.get('/', (req, res) => {
  res.send('服务器运行正常！数据库连接成功！');
});

// API路由
app.use('/api', apiRoutes);

// 静态文件服务
app.use(express.static('./'));

// 测试数据库连接
async function startServer() {
    try {
        await db.testConnection();
        console.log('数据库连接成功');
        
        // 启动服务器
        app.listen(PORT, () => {
            console.log(`服务器运行在 http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('服务器启动失败:', error);
        process.exit(1);
    }
}

// 启动服务器
startServer();