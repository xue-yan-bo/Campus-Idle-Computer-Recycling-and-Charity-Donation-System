import cn.hutool.crypto.digest.BCrypt;

public class PasswordGenerator {
    public static void main(String[] args) {
        String password1 = "admin123";
        String password2 = "123456";
        
        String hash1 = BCrypt.hashpw(password1);
        String hash2 = BCrypt.hashpw(password2);
        
        System.out.println("admin123 的BCrypt哈希: " + hash1);
        System.out.println("123456 的BCrypt哈希: " + hash2);
        
        // 验证
        System.out.println("\n验证 admin123: " + BCrypt.checkpw(password1, hash1));
        System.out.println("验证 123456: " + BCrypt.checkpw(password2, hash2));
    }
}
