package com.campus.recycle.utils;
import cn.hutool.crypto.digest.BCrypt;
public class TestPassword {
    public static void main(String[] args) {
        String dbPass = "$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH";
        String reqPass = "admin123";
        System.out.println("check admin123: " + BCrypt.checkpw(reqPass, dbPass));
        
        String dbPass2 = "$2a$10$0kfhqMA/ZjeTEy99V8ZUMepjmzovNlZK3Z6Fqh4eb25TIL7HOCv9W";
        System.out.println("check 123456: " + BCrypt.checkpw("123456", dbPass2));
    }
}
