// 微信授权登录功能
const express = require('express');
const router = express.Router();
const axios = require('axios');
const config = require('./config');

// 微信授权回调地址
const redirectUri = encodeURIComponent('http://localhost:3001/api/wechat/callback');

// 微信授权登录URL
router.get('/login', (req, res) => {
    const { type } = req.query; // type: parent 或 franchise
    
    // 微信公众号AppID (实际项目中应该从配置中读取)
    const appId = config.wechat.appId;
    
    // 生成微信授权URL
    const authUrl = `https://open.weixin.qq.com/connect/oauth2/authorize?appid=${appId}&redirect_uri=${redirectUri}&response_type=code&scope=snsapi_userinfo&state=${type}#wechat_redirect`;
    
    res.redirect(authUrl);
});

// 微信授权回调
router.get('/callback', async (req, res) => {
    const { code, state } = req.query;
    
    try {
        // 微信公众号AppID和AppSecret (实际项目中应该从配置中读取)
        const appId = config.wechat.appId;
        const appSecret = config.wechat.appSecret;
        
        // 获取access_token
        const tokenResponse = await axios.get(`https://api.weixin.qq.com/sns/oauth2/access_token?appid=${appId}&secret=${appSecret}&code=${code}&grant_type=authorization_code`);
        const { access_token, openid } = tokenResponse.data;
        
        // 获取用户信息
        const userResponse = await axios.get(`https://api.weixin.qq.com/sns/userinfo?access_token=${access_token}&openid=${openid}&lang=zh_CN`);
        const userInfo = userResponse.data;
        
        // 根据type判断是家长还是加盟商
        if (state === 'parent') {
            // 处理家长登录
            const parentUser = {
                name: userInfo.nickname,
                openid: userInfo.openid,
                avatar: userInfo.headimgurl,
                type: 'parent'
            };
            
            // 生成token (实际项目中应该使用JWT)
            const token = 'parent_token_' + Date.now();
            
            // 重定向到家长端首页
            res.redirect(`../parent/index.html?token=${token}&name=${encodeURIComponent(userInfo.nickname)}`);
        } else if (state === 'franchise') {
            // 处理加盟商登录
            const franchiseUser = {
                name: userInfo.nickname,
                openid: userInfo.openid,
                avatar: userInfo.headimgurl,
                type: 'franchise'
            };
            
            // 生成token (实际项目中应该使用JWT)
            const token = 'franchise_token_' + Date.now();
            
            // 重定向到加盟商客户端首页
            res.redirect(`../franchise/index.html?token=${token}&name=${encodeURIComponent(userInfo.nickname)}`);
        } else {
            res.status(400).json({ message: '无效的类型' });
        }
    } catch (error) {
        console.error('微信授权失败:', error);
        res.status(500).json({ message: '微信授权失败' });
    }
});

// 验证token
router.post('/verify', (req, res) => {
    const { token } = req.body;
    
    // 简单的token验证 (实际项目中应该使用JWT验证)
    if (token) {
        res.json({ valid: true, message: 'Token有效' });
    } else {
        res.json({ valid: false, message: 'Token无效' });
    }
});

module.exports = router;
