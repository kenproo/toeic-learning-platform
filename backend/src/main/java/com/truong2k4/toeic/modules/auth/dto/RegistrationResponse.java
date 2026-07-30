package com.truong2k4.toeic.modules.auth.dto;

public record RegistrationResponse(String email, boolean verificationRequired, long expiresInSeconds) {}
