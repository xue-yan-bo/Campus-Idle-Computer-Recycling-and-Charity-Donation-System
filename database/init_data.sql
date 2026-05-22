-- ========================================
-- 初始化数据
-- ========================================

USE campus_computer_recycle;

-- 插入管理员账号 (密码: admin123, 需要在应用中加密)
INSERT INTO users (username, password, real_name, role, phone, email, status) VALUES
('admin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '系统管理员', 'ADMIN', '13800138000', 'admin@campus.edu.cn', 1);

-- 插入系统配置
INSERT INTO system_configs (config_key, config_value, config_type, description, is_public) VALUES
('points.donate', '100', 'INTEGER', '捐赠电脑获得积分', 1),
('points.recycle', '50', 'INTEGER', '回收电脑获得积分', 1),
('upload.max_size', '10485760', 'INTEGER', '文件上传最大大小(字节)', 0),
('upload.allowed_types', 'jpg,jpeg,png,gif', 'STRING', '允许上传的文件类型', 0),
('recycle.pickup_fee', '0', 'DECIMAL', '上门回收费用', 1),
('system.name', '校园闲置电脑回收与公益捐赠系统', 'STRING', '系统名称', 1),
('system.contact_phone', '400-123-4567', 'STRING', '系统联系电话', 1),
('system.contact_email', 'service@campus.edu.cn', 'STRING', '系统联系邮箱', 1);

-- 插入示例公告
INSERT INTO announcements (title, content, type, priority, publisher_id, status, publish_time) VALUES
('欢迎使用校园闲置电脑回收与公益捐赠系统', 
'亲爱的同学们，欢迎使用校园闲置电脑回收与公益捐赠系统！\n\n本系统旨在帮助大家处理闲置电脑，让资源得到更好的利用。您可以：\n1. 发布闲置电脑信息\n2. 申请电脑回收服务\n3. 参与公益捐赠活动\n4. 获得积分奖励\n\n让我们一起为环保和公益事业贡献力量！', 
'NOTICE', 'HIGH', 1, 'PUBLISHED', NOW());
