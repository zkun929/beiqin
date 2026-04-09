-- 招生政策表
CREATE TABLE policies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 宣传活动表
CREATE TABLE activities (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    date VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 每日菜单表
CREATE TABLE menu (
    id INT PRIMARY KEY AUTO_INCREMENT,
    date DATE NOT NULL,
    breakfast VARCHAR(255) NOT NULL,
    lunch VARCHAR(255) NOT NULL,
    afternoon_tea VARCHAR(255) NOT NULL,
    dinner VARCHAR(255) NOT NULL
);

-- 校区环境表
CREATE TABLE environment (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    image VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 插入示例数据
INSERT INTO policies (title, content) VALUES
('新生报名优惠', '新生报名即可享受首月学费8折优惠，同时赠送价值200元的学习大礼包。'),
('老生推荐奖励', '老生推荐新生报名，双方均可获得500元学费减免，多推荐多奖励。'),
('季度缴费优惠', '一次性缴纳季度学费，可享受9.5折优惠，并获得额外的兴趣课程体验课。');

INSERT INTO activities (title, content, date) VALUES
('2026全国加盟展会', '参加全国性教育加盟展会，展示品牌优势和加盟政策，现场签约可享受额外优惠。', '2026-05-01'),
('加盟说明会', '定期举办线上线下加盟说明会，详细介绍品牌优势、加盟政策和运营支持。', '每月15日');

INSERT INTO menu (date, breakfast, lunch, afternoon_tea, dinner) VALUES
('2026-04-08', '牛奶、鸡蛋、面包', '红烧肉、炒青菜、番茄蛋汤、米饭', '水果、小蛋糕', '清蒸鱼、炒土豆丝、紫菜汤、米饭');

INSERT INTO environment (name, image) VALUES
('明亮宽敞的教室', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20classroom%20with%20colorful%20furniture%20for%20children&image_size=square'),
('安全的户外活动区', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=children%20playground%20with%20safe%20equipment&image_size=square'),
('干净整洁的餐厅', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=children%20dining%20area%20with%20clean%20tables%20and%20chairs&image_size=square'),
('丰富的图书角', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=children%20library%20with%20colorful%20books&image_size=square');