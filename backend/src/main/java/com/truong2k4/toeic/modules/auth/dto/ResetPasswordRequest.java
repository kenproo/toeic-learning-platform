package com.truong2k4.toeic.modules.auth.dto;

import jakarta.validation.constraints.*;

public record ResetPasswordRequest(
  @NotBlank @Email(message = "Email không đúng định dạng") String email,
  @NotBlank @Pattern(regexp = "\\d{6}", message = "Mã xác thực phải gồm 6 chữ số") String code,
  @NotBlank @Size(min = 8, message = "Mật khẩu phải có ít nhất 8 ký tự") String newPassword
) {}
