-- 更新测试用户密码为 123456
USE campus_computer_recycle;

UPDATE users 
SET password = '$2a$10$0kfhqMA/ZjeTEy99V8ZUMepjmzovNlZK3Z6Fqh4eb25TIL7HOCv9W' 
WHERE id IN (2, 3, 4, 5, 6);

SELECT '密码更新成功！' as message;
SELECT id, username, real_name, role, LEFT(password, 20) as password_prefix 
FROM users 
WHERE id IN (2, 3, 4, 5, 6);
