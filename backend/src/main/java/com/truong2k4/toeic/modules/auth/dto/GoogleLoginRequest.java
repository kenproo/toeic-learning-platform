package com.truong2k4.toeic.modules.auth.dto;
import jakarta.validation.constraints.NotBlank;
public record GoogleLoginRequest(@NotBlank(message = "Google credential là bắt buộc") String credential) {}
