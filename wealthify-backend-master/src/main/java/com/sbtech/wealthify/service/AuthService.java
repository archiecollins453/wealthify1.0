package com.sbtech.wealthify.service;

import com.sbtech.wealthify.config.SecurityConfig;
import com.sbtech.wealthify.model.User;
import com.sbtech.wealthify.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.argon2.Argon2PasswordEncoder;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.*;
import org.springframework.security.crypto.scrypt.SCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;
    SecurityConfig securityConfig;
    private PasswordEncoder passwordEncoder;

    public AuthService()
    {
        String idForEncode = "bcrypt";
        Map encoders = new HashMap<>();
        encoders.put(idForEncode, new BCryptPasswordEncoder());
        encoders.put("noop", NoOpPasswordEncoder.getInstance());
        encoders.put("pbkdf2", Pbkdf2PasswordEncoder.defaultsForSpringSecurity_v5_5());
        encoders.put("pbkdf2@SpringSecurity_v5_8", Pbkdf2PasswordEncoder.defaultsForSpringSecurity_v5_8());
        encoders.put("scrypt", SCryptPasswordEncoder.defaultsForSpringSecurity_v4_1());
        encoders.put("scrypt@SpringSecurity_v5_8", SCryptPasswordEncoder.defaultsForSpringSecurity_v5_8());
        encoders.put("argon2", Argon2PasswordEncoder.defaultsForSpringSecurity_v5_2());
        encoders.put("argon2@SpringSecurity_v5_8", Argon2PasswordEncoder.defaultsForSpringSecurity_v5_8());
        encoders.put("sha256", new StandardPasswordEncoder());
        passwordEncoder = new DelegatingPasswordEncoder(idForEncode, encoders);
    }

    public String login(String email, String password, String userId) {
        User existingUser = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid credentials - user not found"));

        System.out.println("Stored password: " + existingUser.getPassword());
        System.out.println("Raw password: " + password);


        boolean matches = passwordEncoder.matches(password, existingUser.getPassword());
        System.out.println("Password match result: " + matches);

        return existingUser.getId()+"";
    }

    public User register(User user)
    {
        String rawPassword = user.getPassword();

        String hashedPassword = passwordEncoder.encode(rawPassword);

        user.setPassword(hashedPassword);
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already in use");
        }
        return userRepository.save(user);
    }
}
