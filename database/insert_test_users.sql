-- ========================================
-- 插入测试用户账号
-- ========================================

USE campus_computer_recycle;

-- 删除已存在的测试用户（保留admin）
DELETE FROM users WHERE id IN (2, 3, 4, 5, 6);

-- 重置自增ID（可选）
-- ALTER TABLE users AUTO_INCREMENT = 2;

-- 插入测试用户
-- 密码: 123456 的BCrypt哈希值
-- $2a$10$QYH.tKdlJDUx3QWM9Z5UfusDmGk1CZSUrgRzaTubtT43WDkLeyndG

INSERT INTO users (id, username, password, real_name, role, phone, email, college, major, student_id, points, status) VALUES
(2, 'student1', '$2a$10$QYH.tKdlJDUx3QWM9Z5UfusDmGk1CZSUrgRzaTubtT43WDkLeyndG', '张三', 'USER', '13800001111', 'zhangsan@campus.edu.cn', '计算机学院', '软件工程', '2021001', 150, 1),
(3, 'student2', '$2a$10$QYH.tKdlJDUx3QWM9Z5UfusDmGk1CZSUrgRzaTubtT43WDkLeyndG', '李四', 'USER', '13800002222', 'lisi@campus.edu.cn', '信息学院', '计算机科学', '2021002', 200, 1),
(4, 'student3', '$2a$10$QYH.tKdlJDUx3QWM9Z5UfusDmGk1CZSUrgRzaTubtT43WDkLeyndG', '王五', 'USER', '13800003333', 'wangwu@campus.edu.cn', '电子学院', '电子工程', '2021003', 100, 1),
(5, 'recycler1', '$2a$10$QYH.tKdlJDUx3QWM9Z5UfusDmGk1CZSUrgRzaTubtT43WDkLeyndG', '回收员A', 'RECYCLER', '13900001111', 'recycler1@campus.edu.cn', NULL, NULL, 'R001', 0, 1),
(6, 'repairer1', '$2a$10$QYH.tKdlJDUx3QWM9Z5UfusDmGk1CZSUrgRzaTubtT43WDkLeyndG', '维修员A', 'REPAIRER', '13900002222', 'repairer1@campus.edu.cn', NULL, NULL, 'M001', 0, 1);

SELECT '测试用户插入成功！' as message;
SELECT id, username, real_name, role FROM users WHERE id >= 2;
