-- ========================================
-- 模拟数据脚本
-- ========================================

USE campus_computer_recycle;

-- 测试用户已存在，跳过插入
-- 用户列表：
-- admin (管理员, 密码: admin123)
-- student1 (张三, 密码: 123456) - user_id: 2
-- student2 (李四, 密码: 123456) - user_id: 3  
-- student3 (王五, 密码: 123456) - user_id: 4
-- recycler1 (回收员A, 密码: 123456) - user_id: 5
-- repairer1 (维修员A, 密码: 123456) - user_id: 6

-- 插入电脑信息
INSERT INTO computers (user_id, title, brand, model, cpu, memory, hard_disk, graphics_card, screen_size, 
                       purchase_date, usage_duration, appearance_condition, functional_status, description, 
                       price, purpose, category, status, audit_status, view_count) VALUES
(2, '联想ThinkPad X1 Carbon 轻薄本', '联想', 'ThinkPad X1 Carbon', 'Intel i7-10710U', '16GB', '512GB SSD', '集成显卡', '14英寸', 
 '2020-09-01', '3年', 'GOOD', 'GOOD', '9成新，性能良好，适合办公学习使用。屏幕无划痕，键盘手感极佳。', 
 3500.00, 'SELL', '笔记本', 'PENDING', 'APPROVED', 25),

(2, '戴尔灵越15游戏本', '戴尔', 'Inspiron 15 7000', 'Intel i5-9300H', '8GB', '256GB SSD + 1TB HDD', 'GTX 1650', '15.6英寸', 
 '2019-06-15', '4年', 'GOOD', 'MINOR_ISSUE', '外观8成新，性能稳定。散热风扇有轻微噪音，不影响使用。适合游戏和图形处理。', 
 2800.00, 'SELL', '笔记本', 'PENDING', 'APPROVED', 18),

(3, '苹果MacBook Air 2020款', '苹果', 'MacBook Air', 'Apple M1', '8GB', '256GB SSD', '集成显卡', '13.3英寸', 
 '2020-11-20', '3年', 'NEW', 'PERFECT', '几乎全新，很少使用。原装充电器和包装盒齐全。适合设计和开发工作。', 
 5500.00, 'SELL', '笔记本', 'PENDING', 'APPROVED', 42),

(3, '华硕ROG游戏本', '华硕', 'ROG Strix G15', 'AMD Ryzen 7 5800H', '16GB', '512GB SSD', 'RTX 3060', '15.6英寸', 
 '2021-03-10', '2年', 'GOOD', 'GOOD', '性能强劲的游戏本，144Hz高刷屏。外观有轻微使用痕迹，性能完美。', 
 6800.00, 'SELL', '笔记本', 'PENDING', 'APPROVED', 35),

(4, '旧笔记本捐赠', '惠普', 'HP Pavilion', 'Intel i3-7100U', '4GB', '500GB HDD', '集成显卡', '14英寸', 
 '2017-05-20', '6年', 'WORN', 'MINOR_ISSUE', '老旧笔记本，希望捐赠给需要的学生。基本功能正常，适合学习办公。', 
 NULL, 'DONATE', '笔记本', 'PENDING', 'APPROVED', 12),

(4, '台式机主机', '自组装', 'DIY', 'Intel i5-8400', '16GB', '256GB SSD + 1TB HDD', 'GTX 1060', '无', 
 '2018-08-15', '5年', 'GOOD', 'GOOD', '自己组装的台式机，配置均衡。希望回收利用，为环保做贡献。', 
 NULL, 'RECYCLE', '台式机', 'PENDING', 'APPROVED', 8),

(2, '联想小新Pro14', '联想', 'XiaoXin Pro 14', 'AMD Ryzen 5 5600U', '16GB', '512GB SSD', '集成显卡', '14英寸', 
 '2021-07-01', '2年', 'NEW', 'PERFECT', '轻薄本，2.8K高分屏，色彩还原好。升级新电脑，出售旧机。', 
 3200.00, 'SELL', '笔记本', 'PENDING', 'APPROVED', 28),

(3, '微软Surface Laptop 4', '微软', 'Surface Laptop 4', 'Intel i5-1135G7', '8GB', '256GB SSD', '集成显卡', '13.5英寸', 
 '2021-04-15', '2年', 'GOOD', 'GOOD', '触控屏笔记本，外观时尚。适合移动办公和笔记。', 
 4200.00, 'SELL', '笔记本', 'PENDING', 'APPROVED', 22);

-- 插入电脑图片
INSERT INTO computer_images (computer_id, image_url, sort_order) VALUES
-- 联想ThinkPad X1 Carbon
(1, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=300&fit=crop', 1),
(1, 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop', 2),
-- 戴尔灵越15游戏本
(2, 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop', 1),
-- 苹果MacBook Air 2020款
(3, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop', 1),
(3, 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&h=300&fit=crop', 2),
-- 华硕ROG游戏本
(4, 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop', 1),
-- 旧笔记本捐赠
(5, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop', 1),
-- 台式机主机
(6, 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=300&fit=crop', 1),
-- 联想小新Pro14
(7, 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=300&fit=crop', 1),
-- 微软Surface Laptop 4
(8, 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop', 1);

-- 插入用户地址
INSERT INTO user_addresses (user_id, contact_name, contact_phone, province, city, district, detail_address, is_default) VALUES
(2, '张三', '13800001111', '北京市', '海淀区', '中关村', '清华大学紫荆公寓12号楼301', 1),
(3, '李四', '13800002222', '北京市', '海淀区', '中关村', '北京大学燕园宿舍5号楼201', 1),
(4, '王五', '13800003333', '北京市', '朝阳区', '望京', '北京科技大学学生公寓8号楼102', 1);

-- 插入回收申请
INSERT INTO recycle_applications (user_id, computer_id, recycle_method, pickup_address_id, appointment_time, 
                                  contact_name, contact_phone, notes, status, recycler_id, evaluation_result) VALUES
(4, 6, 'PICKUP', 3, '2024-12-05 14:00:00', '王五', '13800003333', '希望尽快上门回收，谢谢！', 'APPROVED', 5, NULL),
(2, 1, 'SELF_DELIVERY', NULL, NULL, '张三', '13800001111', '可以自己送到回收点', 'PENDING', NULL, NULL);

-- 插入捐赠申请
INSERT INTO donation_applications (user_id, computer_id, donation_target, target_type, target_contact, 
                                   target_address, donation_reason, status, handler_id) VALUES
(4, 5, '希望小学', 'SCHOOL', '13900001234', '河北省保定市某希望小学', '希望能帮助到需要的孩子们学习', 'APPROVED', 1),
(3, 3, '贫困大学生', 'INDIVIDUAL', '13900005678', '校内贫困生资助中心', '帮助经济困难的同学', 'PENDING', NULL);

-- 插入积分记录
INSERT INTO points_records (user_id, points, type, related_id, description, balance_after) VALUES
(2, 50, 'RECYCLE', 1, '回收电脑获得积分', 50),
(2, 100, 'DONATE', 1, '捐赠电脑获得积分', 150),
(3, 100, 'DONATE', 2, '捐赠电脑获得积分', 100),
(4, 100, 'DONATE', 1, '捐赠电脑获得积分', 100);

-- 插入系统公告
INSERT INTO announcements (title, content, type, priority, publisher_id, status, publish_time, view_count) VALUES
('欢迎使用校园闲置电脑回收系统', 
 '亲爱的同学们：\n\n欢迎使用校园闲置电脑回收与公益捐赠系统！\n\n本系统旨在：\n1. 帮助同学们处理闲置电脑\n2. 促进资源循环利用\n3. 支持公益捐赠活动\n4. 为环保事业贡献力量\n\n让我们一起为绿色校园、公益事业做出贡献！', 
 'NOTICE', 'HIGH', 1, 'PUBLISHED', NOW(), 156),

('电脑回收流程说明', 
 '电脑回收流程：\n\n1. 发布电脑信息\n2. 选择回收方式（上门取件/自行送达）\n3. 等待审核\n4. 完成回收\n5. 获得积分奖励\n\n如有疑问，请联系客服：400-123-4567', 
 'NOTICE', 'NORMAL', 1, 'PUBLISHED', NOW(), 89),

('本周捐赠活动', 
 '本周捐赠活动火热进行中！\n\n凡是捐赠电脑的同学，可获得：\n- 100积分奖励\n- 公益捐赠证书\n- 志愿者时长认证\n\n让我们一起传递爱心，帮助更多需要的人！', 
 'ACTIVITY', 'HIGH', 1, 'PUBLISHED', NOW(), 124);

-- 插入反馈记录
INSERT INTO feedbacks (user_id, type, related_id, rating, content, status) VALUES
(2, 'RECYCLE', 1, 5, '回收服务很好，上门取件很及时，工作人员态度友好！', 'PROCESSED'),
(4, 'DONATION', 1, 5, '捐赠流程很顺畅，感谢平台提供这样的公益机会！', 'PROCESSED'),
(3, 'SYSTEM', NULL, 4, '系统界面简洁易用，建议增加更多筛选功能。', 'PENDING');

-- 插入通知消息
INSERT INTO notifications (user_id, title, content, type, related_id, is_read) VALUES
(2, '回收申请已通过', '您的电脑回收申请已通过审核，回收员将在预约时间上门取件。', 'AUDIT', 1, 0),
(4, '捐赠申请已通过', '您的电脑捐赠申请已通过审核，感谢您的爱心！', 'AUDIT', 1, 0),
(3, '电脑信息审核通过', '您发布的电脑信息已通过审核，现在可以被其他用户看到了。', 'AUDIT', 3, 1),
(2, '系统公告', '本周捐赠活动火热进行中，快来参加吧！', 'SYSTEM', 3, 0);

-- 插入操作日志
INSERT INTO operation_logs (user_id, operation_type, operation_desc, ip_address, user_agent) VALUES
(1, 'LOGIN', '管理员登录系统', '127.0.0.1', 'Mozilla/5.0'),
(2, 'LOGIN', '用户登录系统', '127.0.0.1', 'Mozilla/5.0'),
(2, 'PUBLISH_COMPUTER', '发布电脑信息：联想ThinkPad X1 Carbon', '127.0.0.1', 'Mozilla/5.0'),
(3, 'LOGIN', '用户登录系统', '127.0.0.1', 'Mozilla/5.0'),
(4, 'APPLY_RECYCLE', '申请电脑回收', '127.0.0.1', 'Mozilla/5.0');

-- 更新用户积分
UPDATE users SET points = 150 WHERE id = 2;
UPDATE users SET points = 200 WHERE id = 3;
UPDATE users SET points = 100 WHERE id = 4;
