package com.truong2k4.toeic.common.security;

import com.truong2k4.toeic.common.config.properties.JwtProperties;
import com.truong2k4.toeic.common.exception.InvalidTokenException;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.stereotype.Service;

@Service
public class JwtService {
  private final SecretKey key;
  private final long accessTokenMinutes;

  public JwtService(JwtProperties properties) {
    this.key = Keys.hmacShaKeyFor(properties.secret().getBytes(StandardCharsets.UTF_8));
    this.accessTokenMinutes = properties.accessTokenMinutes();
  }

  public String createAccessToken(SecurityUser user) {
    Instant issuedAt = Instant.now();
    return Jwts.builder()
      .subject(user.id())
      .claim("email", user.email())
      .claim("roles", user.roles())
      .claim("permissions", user.permissions())
      .issuedAt(Date.from(issuedAt))
      .expiration(Date.from(issuedAt.plus(accessTokenMinutes, ChronoUnit.MINUTES)))
      .signWith(key)
      .compact();
  }

  public String subject(String token) {
    try {
      return Jwts.parser()
        .verifyWith(key)
        .build()
        .parseSignedClaims(token)
        .getPayload()
        .getSubject();
    } catch (JwtException | IllegalArgumentException exception) {
      throw new InvalidTokenException("Access token không hợp lệ hoặc đã hết hạn");
    }
  }

  public long expiresInSeconds() {
    return accessTokenMinutes * 60;
  }
}
