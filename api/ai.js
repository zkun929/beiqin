// AI回复功能
const express = require('express');
const router = express.Router();

// 家长端AI回复
router.post('/parent/chat', (req, res) => {
    const { message } = req.body;
    
    // 简单的AI回复逻辑
    let reply = '';
    
    if (message.includes('人工')) {
        reply = '正在为您转接人工客服，请稍候...';
    } else if (message.includes('学费') || message.includes('价格')) {
        reply = '我们的学费根据不同年龄段和课程有所不同，具体请咨询客服电话：400-123-4567';
    } else if (message.includes('报名') || message.includes('预约')) {
        reply = '您可以通过微信登录后进行在线报名，或者拨打客服电话预约试听课程';
    } else if (message.includes('地址') || message.includes('位置')) {
        reply = '我们的校区地址是：北京市朝阳区某某路123号，您可以在导航软件中搜索"贝尔安亲"找到我们';
    } else if (message.includes('课程') || message.includes('教学')) {
        reply = '我们提供语文、数学、英语等学科辅导，以及美术、音乐、体育等兴趣课程，详情请咨询客服';
    } else if (message.includes('时间') || message.includes('作息')) {
        reply = '我们的上课时间是周一至周五16:00-19:00，周六日9:00-17:00，具体时间可根据孩子的情况进行调整';
    } else if (message.includes('老师') || message.includes('师资')) {
        reply = '我们的老师均为本科及以上学历，具有丰富的教学经验，定期接受专业培训';
    } else if (message.includes('安全') || message.includes('保障')) {
        reply = '我们非常重视孩子的安全，校区配备监控系统，老师全程陪护，确保孩子的安全';
    } else {
        reply = '感谢您的咨询，我们会尽快为您解答。如果您有具体问题，请详细描述，我们会为您提供更准确的信息。';
    }
    
    res.json({ reply });
});

// 加盟商端AI回复
router.post('/franchise/chat', (req, res) => {
    const { message } = req.body;
    
    // 简单的AI回复逻辑
    let reply = '';
    
    if (message.includes('人工')) {
        reply = '正在为您转接人工招商顾问，请稍候...';
    } else if (message.includes('加盟费') || message.includes('费用')) {
        reply = '我们的加盟费根据不同城市级别有所不同，具体请咨询招商热线：400-123-4567';
    } else if (message.includes('加盟条件') || message.includes('要求')) {
        reply = '加盟条件包括：有教育行业经验优先，有一定的资金实力，认同品牌理念等。详细条件请咨询招商顾问。';
    } else if (message.includes('支持') || message.includes('服务')) {
        reply = '我们提供品牌支持、运营支持、培训支持、市场支持、技术支持和售后支持等全方位服务。';
    } else if (message.includes('收益') || message.includes('盈利')) {
        reply = '根据不同地区和运营情况，加盟商的投资回报率一般在12-18个月左右，具体请咨询招商顾问。';
    } else if (message.includes('流程') || message.includes('步骤')) {
        reply = '加盟流程包括：咨询了解、实地考察、提交申请、签订合同、选址装修、人员培训、开业运营等步骤。';
    } else if (message.includes('区域') || message.includes('选址')) {
        reply = '我们会根据市场调研和竞争情况，为加盟商提供专业的选址建议，确保校区的盈利能力。';
    } else if (message.includes('培训') || message.includes('学习')) {
        reply = '我们为加盟商提供全面的培训，包括管理培训、营销培训、教学培训等，确保专业运营。';
    } else {
        reply = '感谢您的咨询，我们会尽快为您解答。如果您有具体问题，请详细描述，我们会为您提供更准确的信息。';
    }
    
    res.json({ reply });
});

module.exports = router;