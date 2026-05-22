package com.campus.recycle;

import cn.hutool.crypto.digest.BCrypt;

public class PasswordTest {
    public static void main(String[] args) {
        // 测试现有的密码哈希
        String existingHash = "$2a$10$QYH.tKdlJDUx3QWM9Z5UfusDmGk1CZSUrgRzaTubtT43WDkLeyndG";
        
        // 测试常见密码
        String[] testPasswords = {"123456", "password", "admin123", "test123", "111111", "000000"};
        
        System.out.println("测试现有哈希值对应的密码:");
        System.out.println("哈希值: " + existingHash);
        System.out.println();
        
        for (String password : testPasswords) {
            boolean matches = BCrypt.checkpw(password, existingHash);
            System.out.println("密码 '" + password + "': " + (matches ? "✓ 匹配" : "✗ 不匹配"));
        }

        System.out.println("\n==================================================");
        System.out.println("生成新的密码哈希:");
        System.out.println("==================================================");
        
        // 生成新的密码哈希
        String password123456 = "123456";
        String passwordAdmin123 = "admin123";
        
        String hash123456 = BCrypt.hashpw(password123456);
        String hashAdmin123 = BCrypt.hashpw(passwordAdmin123);
        
        System.out.println("\n密码 '123456' 的哈希值:");
        System.out.println(hash123456);
        System.out.println("\n密码 'admin123' 的哈希值:");
        System.out.println(hashAdmin123);
        
        // 验证新生成的哈希
        System.out.println("\n验证新生成的哈希:");
        System.out.println("123456 验证: " + BCrypt.checkpw("123456", hash123456));
        System.out.println("admin123 验证: " + BCrypt.checkpw("admin123", hashAdmin123));
    }
}
