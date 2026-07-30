package com.truong2k4.toeic.modules.auth.service;

import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import com.truong2k4.toeic.common.config.properties.GoogleAuthProperties;
import com.truong2k4.toeic.common.exception.BusinessException;
import com.truong2k4.toeic.common.exception.InvalidTokenException;
import java.io.IOException;
import java.security.GeneralSecurityException;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class GoogleIdentityService {
  private final GoogleIdTokenVerifier verifier;

  public GoogleIdentityService(GoogleAuthProperties properties)
    throws GeneralSecurityException, IOException {
    String clientId = properties.clientId();
    verifier = clientId == null || clientId.isBlank()
      ? null
      : new GoogleIdTokenVerifier.Builder(
        new NetHttpTransport.Builder().build(),
        GsonFactory.getDefaultInstance())
        .setAudience(List.of(clientId))
        .build();
  }

  public GoogleProfile verify(String credential) {
    if (verifier == null) {
      throw new BusinessException(
        "GOOGLE_AUTH_NOT_CONFIGURED",
        "Đăng nhập Google chưa được cấu hình"
      );
    }

    try {
      GoogleIdToken token = verifier.verify(credential);
      if (token == null) {
        throw new InvalidTokenException("Google credential không hợp lệ");
      }
      var payload = token.getPayload();
      if (!Boolean.TRUE.equals(payload.getEmailVerified())) {
        throw new InvalidTokenException("Email Google chưa được xác minh");
      }
      return new GoogleProfile(payload.getEmail(), (String) payload.get("name"));
    } catch (GeneralSecurityException | IOException exception) {
      throw new InvalidTokenException("Không thể xác minh Google credential");
    }
  }

  public record GoogleProfile(String email, String fullName) {}
}
