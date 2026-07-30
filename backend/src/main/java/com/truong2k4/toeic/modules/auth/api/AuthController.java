package com.truong2k4.toeic.modules.auth.api;

import com.truong2k4.toeic.common.api.*;
import com.truong2k4.toeic.common.security.SecurityUser;
import com.truong2k4.toeic.modules.auth.dto.*;
import com.truong2k4.toeic.modules.auth.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {
  private final AuthService service;
  private final ApiResponseFactory responses;

  @PostMapping("/register")
  ResponseEntity<ApiResponse<RegistrationResponse>> register(@Valid @RequestBody RegisterRequest body, HttpServletRequest request) {
    return ResponseEntity.status(HttpStatus.CREATED).body(
      responses.success(HttpStatus.CREATED, ResponseCode.CREATED, service.register(body), request)
    );
  }

  @PostMapping("/verify-email")
  ResponseEntity<ApiResponse<AuthResponse>> verifyEmail(@Valid @RequestBody VerifyEmailRequest body, HttpServletRequest request) {
    return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, service.verifyEmail(body), request));
  }

  @PostMapping("/resend-verification")
  ResponseEntity<ApiResponse<Void>> resendVerification(@Valid @RequestBody ResendVerificationRequest body, HttpServletRequest request) {
    service.resendVerification(body.email());
    return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, request));
  }

  @PostMapping("/login")
  ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest body, HttpServletRequest request) {
    return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, service.login(body), request));
  }

  @PostMapping("/forgot-password")
  ResponseEntity<ApiResponse<Void>> forgotPassword(@Valid @RequestBody ForgotPasswordRequest body, HttpServletRequest request) {
    service.requestPasswordReset(body.email());
    return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, request));
  }

  @PostMapping("/reset-password")
  ResponseEntity<ApiResponse<Void>> resetPassword(@Valid @RequestBody ResetPasswordRequest body, HttpServletRequest request) {
    service.resetPassword(body);
    return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, request));
  }

  @PostMapping("/google")
  ResponseEntity<ApiResponse<AuthResponse>> google(@Valid @RequestBody GoogleLoginRequest body, HttpServletRequest request) {
    return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, service.google(body.credential()), request));
  }

  @PostMapping("/refresh-token")
  ResponseEntity<ApiResponse<AuthResponse>> refresh(@Valid @RequestBody RefreshTokenRequest body, HttpServletRequest request) {
    return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, service.refresh(body.refreshToken()), request));
  }

  @PostMapping("/logout")
  ResponseEntity<ApiResponse<Void>> logout(@Valid @RequestBody LogoutRequest body, HttpServletRequest request) {
    service.logout(body.refreshToken());
    return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, request));
  }

  @GetMapping("/me")
  ResponseEntity<ApiResponse<CurrentUserResponse>> me(@AuthenticationPrincipal SecurityUser user, HttpServletRequest request) {
    return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, service.me(user), request));
  }
}
