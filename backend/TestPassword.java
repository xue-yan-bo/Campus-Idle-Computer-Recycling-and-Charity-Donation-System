import cn.hutool.crypto.digest.BCrypt;

public class TestPassword {
    public static void main(String[] args) {
        String password1 = "admin123";
        String password2 = "123456";
        String password3 = "testuser123";
        String password4 = "testrecycler123";
        
        String hash1 = BCrypt.hashpw(password1);
        String hash2 = BCrypt.hashpw(password2);
        String hash3 = BCrypt.hashpw(password3);
        String hash4 = BCrypt.hashpw(password4);
        
        System.out.println("admin123: " + hash1);
        System.out.println("123456: " + hash2);
        System.out.println("testuser123: " + hash3);
        System.out.println("testrecycler123: " + hash4);
    }
}
