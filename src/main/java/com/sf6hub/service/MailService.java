package com.sf6hub.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.sf6hub.entity.VerificationCode;
import com.sf6hub.mapper.VerificationCodeMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class MailService {

    private final JavaMailSender mailSender;
    private final VerificationCodeMapper verificationCodeMapper;

    @Value("${spring.mail.username}")
    private String from;

    public void sendVerificationCode(String email, String type) {
        String code = generateCode();
        VerificationCode vc = new VerificationCode();
        vc.setEmail(email);
        vc.setCode(code);
        vc.setType(type);
        vc.setUsed(false);
        vc.setExpiresAt(LocalDateTime.now().plusMinutes(5));
        verificationCodeMapper.insert(vc);

        String subject = type.equals("reset_password") ? "SF6 Training Hub - 重置密码验证码" : "SF6 Training Hub - 邮箱验证码";
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(from);
        message.setTo(email);
        message.setSubject(subject);
        message.setText(String.format("""
                【SF6 Training Hub】

                您的验证码是：%s

                有效期 5 分钟，请勿泄露给他人。
                """, code));
        mailSender.send(message);
    }

    public boolean verifyCode(String email, String code, String type) {
        VerificationCode latest = verificationCodeMapper.selectOne(
                new LambdaQueryWrapper<VerificationCode>()
                        .eq(VerificationCode::getEmail, email)
                        .eq(VerificationCode::getType, type)
                        .eq(VerificationCode::getUsed, false)
                        .orderByDesc(VerificationCode::getCreatedAt)
                        .last("LIMIT 1")
        );
        if (latest == null) return false;
        if (latest.getExpiresAt().isBefore(LocalDateTime.now())) return false;
        if (!latest.getCode().equals(code)) return false;

        latest.setUsed(true);
        verificationCodeMapper.updateById(latest);
        return true;
    }

    private String generateCode() {
        return String.format("%06d", new Random().nextInt(1000000));
    }
}
