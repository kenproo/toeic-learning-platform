package com.truong2k4.toeic.modules.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record ResendVerificationRequest(@NotBlank @Email(message = "Email không đúng định dạng") String email) {}
