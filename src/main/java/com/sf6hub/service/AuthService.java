package com.sf6hub.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.sf6hub.config.JwtUtils;
import com.sf6hub.dto.RegisterRequest;
import com.sf6hub.entity.User;
import com.sf6hub.mapper.UserMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserMapper userMapper;
    private final MailService mailService;
    private final JwtUtils jwtUtils;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public void sendCode(String email) {
        if (userMapper.selectCount(
                new LambdaQueryWrapper<User>().eq(User::getEmail, email)) > 0) {
            throw new RuntimeException("该邮箱已注册");
        }
        mailService.sendVerificationCode(email, "register");
    }

    public Map<String, Object> register(RegisterRequest req) {
        if (userMapper.selectCount(
                new LambdaQueryWrapper<User>().eq(User::getUsername, req.getUsername())) > 0) {
            throw new RuntimeException("用户名已存在");
        }
        if (userMapper.selectCount(
                new LambdaQueryWrapper<User>().eq(User::getEmail, req.getEmail())) > 0) {
            throw new RuntimeException("该邮箱已注册");
        }

        boolean verified = mailService.verifyCode(req.getEmail(), req.getCode(), "register");
        if (!verified) {
            throw new RuntimeException("验证码错误或已过期");
        }

        User user = new User();
        user.setUsername(req.getUsername());
        user.setEmail(req.getEmail());
        user.setPassword(passwordEncoder.encode(req.getPassword()));
        user.setRole("user");
        userMapper.insert(user);

        String token = jwtUtils.generateToken(user.getId(), user.getUsername(), user.getRole());

        return Map.of(
                "username", user.getUsername(),
                "email", user.getEmail(),
                "token", token,
                "role", user.getRole(),
                "avatar", user.getAvatar() != null ? user.getAvatar() : ""
        );
    }

    public void sendResetCode(String email) {
        User user = userMapper.selectOne(
                new LambdaQueryWrapper<User>().eq(User::getEmail, email));
        if (user == null) {
            throw new RuntimeException("该邮箱未注册");
        }
        mailService.sendVerificationCode(email, "reset_password");
    }

    public Map<String, Object> login(String username, String password) {
        User user = userMapper.selectOne(
                new LambdaQueryWrapper<User>().eq(User::getUsername, username));
        if (user == null) {
            throw new RuntimeException("用户名或密码错误");
        }
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("用户名或密码错误");
        }
        String token = jwtUtils.generateToken(user.getId(), user.getUsername(), user.getRole());
        return Map.of(
                "username", user.getUsername(),
                "email", user.getEmail(),
                "token", token,
                "role", user.getRole(),
                "avatar", user.getAvatar() != null ? user.getAvatar() : ""
        );
    }

    public void resetPassword(String email, String code, String newPassword) {
        boolean verified = mailService.verifyCode(email, code, "reset_password");
        if (!verified) {
            throw new RuntimeException("验证码错误或已过期");
        }

        User user = userMapper.selectOne(
                new LambdaQueryWrapper<User>().eq(User::getEmail, email));
        user.setPassword(passwordEncoder.encode(newPassword));
        userMapper.updateById(user);
    }
}
