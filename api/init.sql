-- 数据库初始化脚本

-- 创建数据库（如果不存在）
CREATE DATABASE IF NOT EXISTS belanqin CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 使用数据库
USE belanqin;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 家长表
CREATE TABLE IF NOT EXISTS parents (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    studentName VARCHAR(50) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL,
    lastVisit DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 家长回访记录表
CREATE TABLE IF NOT EXISTS visit_records (
    id INT PRIMARY KEY AUTO_INCREMENT,
    parentId INT NOT NULL,
    visitTime DATETIME NOT NULL,
    method VARCHAR(20) NOT NULL,
    content TEXT NOT NULL,
    request TEXT,
    followPlan TEXT,
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parentId) REFERENCES parents(id) ON DELETE CASCADE
);

-- 加盟商表
CREATE TABLE IF NOT EXISTS customers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    contactPerson VARCHAR(50) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    region VARCHAR(100) NOT NULL,
    budget DECIMAL(10,2),
    intentLevel VARCHAR(20) NOT NULL,
    type VARCHAR(20) NOT NULL,
    progress VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL,
    lastVisit DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 加盟商回访记录表
CREATE TABLE IF NOT EXISTS franchise_visit_records (
    id INT PRIMARY KEY AUTO_INCREMENT,
    customerId INT NOT NULL,
    visitTime DATETIME NOT NULL,
    method VARCHAR(20) NOT NULL,
    type VARCHAR(20) NOT NULL,
    content TEXT NOT NULL,
    nextVisitTime DATETIME,
    visitFocus TEXT,
    followGoal TEXT,
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customerId) REFERENCES customers(id) ON DELETE CASCADE
);

-- 任务表
CREATE TABLE IF NOT EXISTS tasks (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(20) NOT NULL,
    priority VARCHAR(20) NOT NULL,
    owner VARCHAR(50) NOT NULL,
    collaborators VARCHAR(255),
    startDate DATE NOT NULL,
    endDate DATE NOT NULL,
    status VARCHAR(20) NOT NULL,
    completionStandard TEXT,
    description TEXT,
    completionStatus VARCHAR(20),
    approvalStatus VARCHAR(20),
    approvalComments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 招生政策表
CREATE TABLE IF NOT EXISTS policies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 宣传活动表
CREATE TABLE IF NOT EXISTS activities (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    date VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 每日菜单表
CREATE TABLE IF NOT EXISTS menu (
    id INT PRIMARY KEY AUTO_INCREMENT,
    date DATE NOT NULL,
    breakfast VARCHAR(255) NOT NULL,
    lunch VARCHAR(255) NOT NULL,
    afternoon_tea VARCHAR(255) NOT NULL,
    dinner VARCHAR(255) NOT NULL
);

-- 校区环境表
CREATE TABLE IF NOT EXISTS environment (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    image VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 插入默认用户
INSERT IGNORE INTO users (username, password, role) VALUES
('market', '123456', 'marketing'),
('teacher', '123456', 'teacher');

-- 插入示例数据
INSERT IGNORE INTO policies (title, content) VALUES
('新生报名优惠', '新生报名即可享受首月学费8折优惠，同时赠送价值200元的学习大礼包。'),
('老生推荐奖励', '老生推荐新生报名，双方均可获得500元学费减免，多推荐多奖励。'),
('季度缴费优惠', '一次性缴纳季度学费，可享受9.5折优惠，并获得额外的兴趣课程体验课。');

INSERT IGNORE INTO activities (title, content, date) VALUES
('2026全国加盟展会', '参加全国性教育加盟展会，展示品牌优势和加盟政策，现场签约可享受额外优惠。', '2026-05-01'),
('加盟说明会', '定期举办线上线下加盟说明会，详细介绍品牌优势、加盟政策和运营支持。', '每月15日');

INSERT IGNORE INTO menu (date, breakfast, lunch, afternoon_tea, dinner) VALUES
('2026-04-08', '牛奶、鸡蛋、面包', '红烧肉、炒青菜、番茄蛋汤、米饭', '水果、小蛋糕', '清蒸鱼、炒土豆丝、紫菜汤、米饭');

INSERT IGNORE INTO environment (name, image) VALUES
('明亮宽敞的教室', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20classroom%20with%20colorful%20furniture%20for%20children&image_size=square'),
('安全的户外活动区', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=children%20playground%20with%20safe%20equipment&image_size=square'),
('干净整洁的餐厅', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=children%20dining%20area%20with%20clean%20tables%20and%20chairs&image_size=square'),
('丰富的图书角', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=children%20library%20with%20colorful%20books&image_size=square');
