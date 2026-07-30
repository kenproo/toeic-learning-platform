package com.truong2k4.toeic.modules.auth.service;

import com.truong2k4.toeic.common.exception.*;
import com.truong2k4.toeic.common.config.properties.EmailVerificationProperties;
import com.truong2k4.toeic.common.config.properties.JwtProperties;
import com.truong2k4.toeic.common.security.*;
import com.truong2k4.toeic.modules.auth.dto.*;
import com.truong2k4.toeic.modules.auth.entity.EmailVerificationToken;
import com.truong2k4.toeic.modules.auth.entity.PasswordResetToken;
import com.truong2k4.toeic.modules.auth.entity.RefreshToken;
import com.truong2k4.toeic.modules.auth.repository.EmailVerificationTokenRepository;
import com.truong2k4.toeic.modules.auth.repository.PasswordResetTokenRepository;
import com.truong2k4.toeic.modules.auth.repository.RefreshTokenRepository;
import com.truong2k4.toeic.modules.authorization.repository.RoleRepository;
import com.truong2k4.toeic.modules.user.entity.User;
import com.truong2k4.toeic.modules.user.repository.UserRepository;
import java.nio.charset.StandardCharsets;
import java.security.*;
import java.time.*;
import java.time.temporal.ChronoUnit;
import java.util.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {
  private static final int MAX_VERIFICATION_ATTEMPTS = 5;
  private final SecureRandom secureRandom = new SecureRandom();
  private final UserRepository users;
  private final RoleRepository roles;
  private final RefreshTokenRepository refreshes;
  private final EmailVerificationTokenRepository verificationTokens;
  private final PasswordResetTokenRepository passwordResetTokens;
  private final VerificationEmailSender verificationEmailSender;
  private final PasswordEncoder encoder;
  private final AuthenticationManager authentication;
  private final CustomUserDetailsService details;
  private final JwtService jwt;
  private final GoogleIdentityService googleIdentity;
  private final EmailVerificationProperties emailVerificationProperties;
  private final JwtProperties jwtProperties;

  public RegistrationResponse register(RegisterRequest request) {
    String email = normalizeEmail(request.email());
    User user = users.findByEmail(email).map(existing -> {
      if (existing.isEnabled()) throw new DuplicateResourceException("Email đã tồn tại");
      existing.setFullName(request.fullName().trim());
      existing.setPassword(encoder.encode(request.password()));
      return existing;
    }).orElseGet(() -> User.builder()
      .email(email)
      .fullName(request.fullName().trim())
      .password(encoder.encode(request.password()))
      .enabled(false)
      .roleIds(Set.of(userRoleId()))
      .build());
    user.setEnabled(false);
    user = users.save(user);
    issueVerificationCode(user, false);
    return new RegistrationResponse(
      email,
      true,
      Duration.ofMinutes(emailVerificationProperties.codeMinutes()).toSeconds()
    );
  }

  public AuthResponse verifyEmail(VerifyEmailRequest request) {
    String email = normalizeEmail(request.email());
    EmailVerificationToken token = verificationTokens.findByEmail(email)
      .orElseThrow(() -> new InvalidTokenException("Mã xác thực không hợp lệ hoặc đã hết hạn"));
    if (token.getExpiresAt().isBefore(Instant.now())) {
      verificationTokens.delete(token);
      throw new InvalidTokenException("Mã xác thực đã hết hạn");
    }
    if (token.getFailedAttempts() >= MAX_VERIFICATION_ATTEMPTS) {
      verificationTokens.delete(token);
      throw new InvalidTokenException("Bạn đã nhập sai quá nhiều lần. Vui lòng yêu cầu mã mới");
    }
    boolean matches = MessageDigest.isEqual(
      token.getTokenHash().getBytes(StandardCharsets.UTF_8),
      hash(request.code()).getBytes(StandardCharsets.UTF_8)
    );
    if (!matches) {
      token.setFailedAttempts(token.getFailedAttempts() + 1);
      verificationTokens.save(token);
      int remaining = MAX_VERIFICATION_ATTEMPTS - token.getFailedAttempts();
      throw new InvalidTokenException("Mã xác thực không đúng. Còn " + remaining + " lần thử");
    }
    User user = users.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy tài khoản"));
    user.setEnabled(true);
    users.save(user);
    verificationTokens.delete(token);
    return tokens(details.loadById(user.getId()));
  }

  public void resendVerification(String rawEmail) {
    String email = normalizeEmail(rawEmail);
    users.findByEmail(email).filter(user -> !user.isEnabled()).ifPresent(user -> issueVerificationCode(user, true));
  }

  public void requestPasswordReset(String rawEmail) {
    String email = normalizeEmail(rawEmail);
    users.findByEmail(email)
      .filter(User::isEnabled)
      .ifPresent(user -> {
        try {
          issuePasswordResetCode(user);
        } catch (RuntimeException exception) {
          log.warn("Password reset email could not be sent for {}", email, exception);
        }
      });
  }

  public void resetPassword(ResetPasswordRequest request) {
    String email = normalizeEmail(request.email());
    PasswordResetToken token = passwordResetTokens.findByEmail(email)
      .orElseThrow(() -> new InvalidTokenException("Mã đặt lại mật khẩu không hợp lệ hoặc đã hết hạn"));
    if (token.getExpiresAt().isBefore(Instant.now())) {
      passwordResetTokens.delete(token);
      throw new InvalidTokenException("Mã đặt lại mật khẩu đã hết hạn");
    }
    if (token.getFailedAttempts() >= MAX_VERIFICATION_ATTEMPTS) {
      passwordResetTokens.delete(token);
      throw new InvalidTokenException("Bạn đã nhập sai quá nhiều lần. Vui lòng yêu cầu mã mới");
    }
    boolean matches = MessageDigest.isEqual(
      token.getTokenHash().getBytes(StandardCharsets.UTF_8),
      hash(request.code()).getBytes(StandardCharsets.UTF_8)
    );
    if (!matches) {
      token.setFailedAttempts(token.getFailedAttempts() + 1);
      passwordResetTokens.save(token);
      int remaining = MAX_VERIFICATION_ATTEMPTS - token.getFailedAttempts();
      throw new InvalidTokenException("Mã đặt lại mật khẩu không đúng. Còn " + remaining + " lần thử");
    }
    User user = users.findByEmail(email).orElseThrow(() -> new InvalidTokenException("Yêu cầu đặt lại mật khẩu không hợp lệ"));
    user.setPassword(encoder.encode(request.newPassword()));
    users.save(user);
    passwordResetTokens.delete(token);
    refreshes.deleteByUserId(user.getId());
  }

  public AuthResponse login(LoginRequest request) {
    try {
      Authentication authenticated = authentication.authenticate(
        new UsernamePasswordAuthenticationToken(normalizeEmail(request.email()), request.password())
      );
      return tokens((SecurityUser) authenticated.getPrincipal());
    } catch (DisabledException exception) {
      throw new UnauthorizedException("Email chưa được xác thực");
    } catch (AuthenticationException exception) {
      throw new UnauthorizedException("Email hoặc mật khẩu không đúng");
    }
  }

  public AuthResponse google(String credential) {
    var profile = googleIdentity.verify(credential);
    String email = normalizeEmail(profile.email());
    User user = users.findByEmail(email).orElseGet(() -> users.save(User.builder()
      .email(email)
      .fullName(profile.fullName() == null || profile.fullName().isBlank() ? "Học viên TOEIC" : profile.fullName().trim())
      .password(encoder.encode(UUID.randomUUID().toString()))
      .roleIds(Set.of(userRoleId()))
      .enabled(true)
      .build()));
    if (!user.isEnabled()) {
      user.setEnabled(true);
      users.save(user);
      verificationTokens.deleteByEmail(email);
    }
    return tokens(details.loadById(user.getId()));
  }

  public AuthResponse refresh(String raw) {
    RefreshToken old = refreshes.findByTokenHash(hash(raw))
      .orElseThrow(() -> new InvalidTokenException("Refresh token không hợp lệ"));
    if (old.isRevoked() || old.getExpiresAt().isBefore(Instant.now())) {
      throw new InvalidTokenException("Refresh token đã hết hạn");
    }
    old.setRevoked(true);
    refreshes.save(old);
    return tokens(details.loadById(old.getUserId()));
  }

  public void logout(String raw) {
    refreshes.findByTokenHash(hash(raw)).ifPresent(token -> {
      token.setRevoked(true);
      refreshes.save(token);
    });
  }

  public CurrentUserResponse me(SecurityUser user) {
    return new CurrentUserResponse(user.id(), user.email(), users.findById(user.id()).map(User::getFullName).orElse(""), user.roles(), user.permissions());
  }

  private void issueVerificationCode(User user, boolean enforceCooldown) {
    Instant now = Instant.now();
    Optional<EmailVerificationToken> existing = verificationTokens.findByEmail(user.getEmail());
    if (enforceCooldown && existing.filter(token ->
      token.getSentAt().plusSeconds(emailVerificationProperties.resendCooldownSeconds()).isAfter(now)
    ).isPresent()) {
      throw new BusinessException("VERIFICATION_RESEND_TOO_SOON", "Vui lòng chờ trước khi yêu cầu mã mới");
    }
    String code = "%06d".formatted(secureRandom.nextInt(1_000_000));
    EmailVerificationToken token = existing.orElseGet(EmailVerificationToken::new);
    token.setEmail(user.getEmail());
    token.setTokenHash(hash(code));
    token.setFailedAttempts(0);
    token.setSentAt(now);
    token.setExpiresAt(now.plus(emailVerificationProperties.codeMinutes(), ChronoUnit.MINUTES));
    verificationTokens.save(token);
    try {
      verificationEmailSender.send(
        user.getEmail(),
        user.getFullName(),
        code,
        emailVerificationProperties.codeMinutes()
      );
    } catch (RuntimeException exception) {
      verificationTokens.deleteByEmail(user.getEmail());
      throw exception;
    }
  }

  private void issuePasswordResetCode(User user) {
    Instant now = Instant.now();
    Optional<PasswordResetToken> existing = passwordResetTokens.findByEmail(user.getEmail());
    if (existing.filter(token ->
      token.getSentAt().plusSeconds(emailVerificationProperties.resendCooldownSeconds()).isAfter(now)
    ).isPresent()) {
      return;
    }
    String code = "%06d".formatted(secureRandom.nextInt(1_000_000));
    PasswordResetToken token = existing.orElseGet(PasswordResetToken::new);
    token.setEmail(user.getEmail());
    token.setTokenHash(hash(code));
    token.setFailedAttempts(0);
    token.setSentAt(now);
    token.setExpiresAt(now.plus(emailVerificationProperties.codeMinutes(), ChronoUnit.MINUTES));
    passwordResetTokens.save(token);
    try {
      verificationEmailSender.sendPasswordReset(
        user.getEmail(),
        user.getFullName(),
        code,
        emailVerificationProperties.codeMinutes()
      );
    } catch (RuntimeException exception) {
      passwordResetTokens.deleteByEmail(user.getEmail());
      throw exception;
    }
  }

  private AuthResponse tokens(SecurityUser user) {
    if (!user.enabled()) throw new UnauthorizedException("Email chưa được xác thực");
    String raw = UUID.randomUUID() + "." + UUID.randomUUID();
    refreshes.save(RefreshToken.builder()
      .userId(user.id())
      .tokenHash(hash(raw))
      .expiresAt(Instant.now().plus(jwtProperties.refreshTokenDays(), ChronoUnit.DAYS))
      .build());
    return new AuthResponse(jwt.createAccessToken(user), raw, "Bearer", jwt.expiresInSeconds(), me(user));
  }

  private String userRoleId() {
    return roles.findByName("USER")
      .orElseThrow(() -> new BusinessException("ROLE_NOT_READY", "Vai trò USER chưa được khởi tạo"))
      .getId();
  }

  private String normalizeEmail(String email) {
    return email.trim().toLowerCase(Locale.ROOT);
  }

  private String hash(String value) {
    try {
      return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(value.getBytes(StandardCharsets.UTF_8)));
    } catch (NoSuchAlgorithmException exception) {
      throw new IllegalStateException(exception);
    }
  }
}
