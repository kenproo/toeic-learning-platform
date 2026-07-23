package com.truong2k4.toeic.modules.auth.service;

import com.truong2k4.toeic.common.exception.BusinessException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class VerificationEmailSender {
  private final JavaMailSender mailSender;
  @Value("${app.email-verification.enabled:false}") private boolean enabled;
  @Value("${app.email-verification.from:no-reply@toeicmaster.local}") private String from;

  public void send(String email, String fullName, String code, long expiresInMinutes) {
    if (!enabled) {
      throw new BusinessException("EMAIL_DELIVERY_NOT_CONFIGURED", "Hệ thống gửi email chưa được cấu hình");
    }
    var message = new SimpleMailMessage();
    message.setFrom(from);
    message.setTo(email);
    message.setSubject("Mã xác thực tài khoản TOEIC Master");
    message.setText("""
      Xin chào %s,

      Mã xác thực tài khoản TOEIC Master của bạn là:

      %s

      Mã có hiệu lực trong %d phút. Không chia sẻ mã này với bất kỳ ai.
      Nếu bạn không yêu cầu tạo tài khoản, hãy bỏ qua email này.

      TOEIC Master
      """.formatted(fullName, code, expiresInMinutes));
    try {
      mailSender.send(message);
    } catch (MailException exception) {
      throw new BusinessException("EMAIL_DELIVERY_FAILED", "Không thể gửi email xác thực. Vui lòng thử lại");
    }
  }

  public void sendPasswordReset(String email, String fullName, String code, long expiresInMinutes) {
    if (!enabled) {
      throw new BusinessException("EMAIL_DELIVERY_NOT_CONFIGURED", "Hệ thống gửi email chưa được cấu hình");
    }
    var message = new SimpleMailMessage();
    message.setFrom(from);
    message.setTo(email);
    message.setSubject("Đặt lại mật khẩu TOEIC Master");
    message.setText("""
      Xin chào %s,

      Mã đặt lại mật khẩu TOEIC Master của bạn là:

      %s

      Mã có hiệu lực trong %d phút. Không chia sẻ mã này với bất kỳ ai.
      Nếu bạn không yêu cầu đặt lại mật khẩu, hãy bỏ qua email này.

      TOEIC Master
      """.formatted(fullName, code, expiresInMinutes));
    try {
      mailSender.send(message);
    } catch (MailException exception) {
      throw new BusinessException("EMAIL_DELIVERY_FAILED", "Không thể gửi email đặt lại mật khẩu. Vui lòng thử lại");
    }
  }
}
