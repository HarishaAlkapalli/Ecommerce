import java.security.SecureRandom;
import java.util.Base64;

public class GeneratSecret {

    public static void main(String[] args) {

        byte[] key = new byte[32];

        SecureRandom secureRandom = new SecureRandom();
        secureRandom.nextBytes(key);

        String secret = Base64.getEncoder().encodeToString(key);

        System.out.println("JWT Secret:");
        System.out.println(secret);
    }
}
