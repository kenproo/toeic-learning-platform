package com.truong2k4.toeic.modules.auth.dto; public record AuthResponse(String accessToken,String refreshToken,String tokenType,long expiresIn,CurrentUserResponse user){}
