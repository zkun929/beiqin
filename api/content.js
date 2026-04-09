// 内容管理功能
const express = require('express');
const router = express.Router();
const db = require('./db');

// 招生政策管理
router.get('/policies', async (req, res) => {
    try {
        const results = await db.query('SELECT * FROM policies');
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: '获取招生政策失败' });
    }
});

router.post('/policies', async (req, res) => {
    try {
        const { title, content } = req.body;
        const results = await db.query(
            'INSERT INTO policies (title, content, created_at) VALUES (?, ?, NOW())',
            [title, content]
        );
        res.json({ id: results.insertId, title, content });
    } catch (error) {
        res.status(500).json({ message: '添加招生政策失败' });
    }
});

router.put('/policies/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        const results = await db.query(
            'UPDATE policies SET title = ?, content = ? WHERE id = ?',
            [title, content, id]
        );
        res.json({ id, title, content });
    } catch (error) {
        res.status(500).json({ message: '更新招生政策失败' });
    }
});

router.delete('/policies/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM policies WHERE id = ?', [id]);
        res.json({ message: '删除招生政策成功' });
    } catch (error) {
        res.status(500).json({ message: '删除招生政策失败' });
    }
});

// 宣传活动管理
router.get('/activities', async (req, res) => {
    try {
        const results = await db.query('SELECT * FROM activities');
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: '获取宣传活动失败' });
    }
});

router.post('/activities', async (req, res) => {
    try {
        const { title, content, date } = req.body;
        const results = await db.query(
            'INSERT INTO activities (title, content, date, created_at) VALUES (?, ?, ?, NOW())',
            [title, content, date]
        );
        res.json({ id: results.insertId, title, content, date });
    } catch (error) {
        res.status(500).json({ message: '添加宣传活动失败' });
    }
});

router.put('/activities/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, date } = req.body;
        const results = await db.query(
            'UPDATE activities SET title = ?, content = ?, date = ? WHERE id = ?',
            [title, content, date, id]
        );
        res.json({ id, title, content, date });
    } catch (error) {
        res.status(500).json({ message: '更新宣传活动失败' });
    }
});

router.delete('/activities/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM activities WHERE id = ?', [id]);
        res.json({ message: '删除宣传活动成功' });
    } catch (error) {
        res.status(500).json({ message: '删除宣传活动失败' });
    }
});

// 每日菜单管理
router.get('/menu', async (req, res) => {
    try {
        const { date } = req.query;
        let query = 'SELECT * FROM menu';
        let params = [];
        if (date) {
            query += ' WHERE date = ?';
            params.push(date);
        }
        const results = await db.query(query, params);
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: '获取每日菜单失败' });
    }
});

router.post('/menu', async (req, res) => {
    try {
        const { date, breakfast, lunch, afternoonTea, dinner } = req.body;
        const results = await db.query(
            'INSERT INTO menu (date, breakfast, lunch, afternoon_tea, dinner) VALUES (?, ?, ?, ?, ?)',
            [date, breakfast, lunch, afternoonTea, dinner]
        );
        res.json({ id: results.insertId, date, breakfast, lunch, afternoonTea, dinner });
    } catch (error) {
        res.status(500).json({ message: '添加每日菜单失败' });
    }
});

router.put('/menu/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { date, breakfast, lunch, afternoonTea, dinner } = req.body;
        const results = await db.query(
            'UPDATE menu SET date = ?, breakfast = ?, lunch = ?, afternoon_tea = ?, dinner = ? WHERE id = ?',
            [date, breakfast, lunch, afternoonTea, dinner, id]
        );
        res.json({ id, date, breakfast, lunch, afternoonTea, dinner });
    } catch (error) {
        res.status(500).json({ message: '更新每日菜单失败' });
    }
});

router.delete('/menu/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM menu WHERE id = ?', [id]);
        res.json({ message: '删除每日菜单成功' });
    } catch (error) {
        res.status(500).json({ message: '删除每日菜单失败' });
    }
});

// 校区环境管理
router.get('/environment', async (req, res) => {
    try {
        const results = await db.query('SELECT * FROM environment');
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: '获取校区环境失败' });
    }
});

router.post('/environment', async (req, res) => {
    try {
        const { name, image } = req.body;
        const results = await db.query(
            'INSERT INTO environment (name, image, created_at) VALUES (?, ?, NOW())',
            [name, image]
        );
        res.json({ id: results.insertId, name, image });
    } catch (error) {
        res.status(500).json({ message: '添加校区环境失败' });
    }
});

router.put('/environment/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, image } = req.body;
        const results = await db.query(
            'UPDATE environment SET name = ?, image = ? WHERE id = ?',
            [name, image, id]
        );
        res.json({ id, name, image });
    } catch (error) {
        res.status(500).json({ message: '更新校区环境失败' });
    }
});

router.delete('/environment/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM environment WHERE id = ?', [id]);
        res.json({ message: '删除校区环境成功' });
    } catch (error) {
        res.status(500).json({ message: '删除校区环境失败' });
    }
});

module.exports = router;