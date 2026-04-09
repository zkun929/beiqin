const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('./db');
const config = require('./config');
const aiRoutes = require('./ai');
const wechatRoutes = require('./wechat');
const contentRoutes = require('./content');

const router = express.Router();

// 中间件：验证JWT token
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ message: '未授权' });

    jwt.verify(token, config.secret.jwtSecret, (err, user) => {
        if (err) return res.status(403).json({ message: '无效的token' });
        req.user = user;
        next();
    });
}

// 登录接口
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        // 先从数据库查询用户
        const users = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        
        if (users.length > 0) {
            // 数据库中存在用户
            const user = users[0];
            // 这里应该使用密码加密验证，暂时简化处理
            if (password === user.password) {
                // 生成JWT token
                const token = jwt.sign(
                    { username: user.username, role: user.role },
                    config.secret.jwtSecret,
                    { expiresIn: '24h' }
                );

                res.json({ token, user: { username: user.username, role: user.role } });
            } else {
                res.status(401).json({ message: '用户名或密码错误' });
            }
        } else {
            // 数据库中不存在用户，使用默认账户
            if ((username === 'market' && password === '123456') || 
                (username === 'teacher' && password === '123456')) {
                
                // 生成JWT token
                const token = jwt.sign(
                    { username, role: username === 'market' ? 'marketing' : 'teacher' },
                    config.secret.jwtSecret,
                    { expiresIn: '24h' }
                );

                res.json({ token, user: { username, role: username === 'market' ? 'marketing' : 'teacher' } });
            } else {
                res.status(401).json({ message: '用户名或密码错误' });
            }
        }
    } catch (error) {
        console.error('登录失败:', error);
        res.status(500).json({ message: '登录失败' });
    }
});

// 注册接口
router.post('/register', async (req, res) => {
    const { username, password, role } = req.body;

    try {
        // 检查用户名是否已存在
        const existingUsers = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        if (existingUsers.length > 0) {
            return res.status(400).json({ message: '用户名已存在' });
        }

        // 验证输入
        if (!username || username.length < 3) {
            return res.status(400).json({ message: '用户名至少3个字符' });
        }

        if (!password || password.length < 6) {
            return res.status(400).json({ message: '密码至少6个字符' });
        }

        if (!role || !['teacher', 'marketing'].includes(role)) {
            return res.status(400).json({ message: '无效的角色' });
        }

        // 插入新用户（实际项目中应该使用密码加密）
        const results = await db.query(
            'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
            [username, password, role]
        );

        res.json({ message: '注册成功', userId: results.insertId });
    } catch (error) {
        console.error('注册失败:', error);
        res.status(500).json({ message: '注册失败' });
    }
});

// 家长管理接口
router.get('/parents', authenticateToken, async (req, res) => {
    try {
        const results = await db.query('SELECT * FROM parents');
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: '获取家长列表失败' });
    }
});

router.post('/parents', authenticateToken, async (req, res) => {
    try {
        const { name, studentName, phone, status, lastVisit } = req.body;
        const results = await db.query(
            'INSERT INTO parents (name, studentName, phone, status, lastVisit) VALUES (?, ?, ?, ?, ?)',
            [name, studentName, phone, status, lastVisit]
        );
        res.json({ id: results.insertId, ...req.body });
    } catch (error) {
        res.status(500).json({ message: '添加家长失败' });
    }
});

// 家长回访记录接口
router.get('/visit-records', authenticateToken, async (req, res) => {
    try {
        const { parentId } = req.query;
        const results = await db.query(
            'SELECT * FROM visit_records WHERE parentId = ?',
            [parentId]
        );
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: '获取回访记录失败' });
    }
});

router.post('/visit-records', authenticateToken, async (req, res) => {
    try {
        const { parentId, visitTime, method, content, request, followPlan, status } = req.body;
        const results = await db.query(
            'INSERT INTO visit_records (parentId, visitTime, method, content, request, followPlan, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [parentId, visitTime, method, content, request, followPlan, status]
        );
        res.json({ id: results.insertId, ...req.body });
    } catch (error) {
        res.status(500).json({ message: '添加回访记录失败' });
    }
});

// 加盟商管理接口
router.get('/customers', authenticateToken, async (req, res) => {
    try {
        const { type } = req.query;
        let query = 'SELECT * FROM customers';
        let params = [];
        if (type) {
            query += ' WHERE type = ?';
            params.push(type);
        }
        const results = await db.query(query, params);
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: '获取加盟商列表失败' });
    }
});

router.post('/customers', authenticateToken, async (req, res) => {
    try {
        const { name, contactPerson, phone, region, budget, intentLevel, type, progress, status, lastVisit } = req.body;
        const results = await db.query(
            'INSERT INTO customers (name, contactPerson, phone, region, budget, intentLevel, type, progress, status, lastVisit) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [name, contactPerson, phone, region, budget, intentLevel, type, progress, status, lastVisit]
        );
        res.json({ id: results.insertId, ...req.body });
    } catch (error) {
        res.status(500).json({ message: '添加加盟商失败' });
    }
});

// 加盟商回访记录接口
router.get('/franchise-visit-records', authenticateToken, async (req, res) => {
    try {
        const { customerId } = req.query;
        const results = await db.query(
            'SELECT * FROM franchise_visit_records WHERE customerId = ?',
            [customerId]
        );
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: '获取回访记录失败' });
    }
});

router.post('/franchise-visit-records', authenticateToken, async (req, res) => {
    try {
        const { customerId, visitTime, method, type, content, nextVisitTime, visitFocus, followGoal, status } = req.body;
        const results = await db.query(
            'INSERT INTO franchise_visit_records (customerId, visitTime, method, type, content, nextVisitTime, visitFocus, followGoal, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [customerId, visitTime, method, type, content, nextVisitTime, visitFocus, followGoal, status]
        );
        res.json({ id: results.insertId, ...req.body });
    } catch (error) {
        res.status(500).json({ message: '添加回访记录失败' });
    }
});

// 任务管理接口
router.get('/tasks', authenticateToken, async (req, res) => {
    try {
        const results = await db.query('SELECT * FROM tasks');
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: '获取任务列表失败' });
    }
});

router.post('/tasks', authenticateToken, async (req, res) => {
    try {
        const { name, type, priority, owner, collaborators, startDate, endDate, status, completionStandard, description } = req.body;
        const results = await db.query(
            'INSERT INTO tasks (name, type, priority, owner, collaborators, startDate, endDate, status, completionStandard, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [name, type, priority, owner, collaborators, startDate, endDate, status, completionStandard, description]
        );
        res.json({ id: results.insertId, ...req.body });
    } catch (error) {
        res.status(500).json({ message: '添加任务失败' });
    }
});

router.put('/tasks/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { status, completionStatus, approvalStatus, approvalComments } = req.body;
        const results = await db.query(
            'UPDATE tasks SET status = ?, completionStatus = ?, approvalStatus = ?, approvalComments = ? WHERE id = ?',
            [status, completionStatus, approvalStatus, approvalComments, id]
        );
        res.json({ id, ...req.body });
    } catch (error) {
        res.status(500).json({ message: '更新任务失败' });
    }
});

// 集成AI路由
router.use('/ai', aiRoutes);

// 集成微信路由
router.use('/wechat', wechatRoutes);

// 集成内容管理路由
router.use('/content', contentRoutes);

// 导出API路由
module.exports = router;