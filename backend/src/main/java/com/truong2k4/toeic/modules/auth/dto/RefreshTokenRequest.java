package com.truong2k4.toeic.modules.auth.dto; import jakarta.validation.constraints.NotBlank; public record RefreshTokenRequest(@NotBlank String refreshToken){}
