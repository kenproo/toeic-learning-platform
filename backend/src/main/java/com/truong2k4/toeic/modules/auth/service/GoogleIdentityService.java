package com.truong2k4.toeic.modules.auth.service;
import com.google.api.client.googleapis.auth.oauth2.*;
import com.google.api.client.googleapis.javanet.GoogleNetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import com.truong2k4.toeic.common.exception.*;
import java.io.IOException;
import java.security.GeneralSecurityException;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
@Service public class GoogleIdentityService {
 private final GoogleIdTokenVerifier verifier;
 public GoogleIdentityService(@Value("${app.google.client-id:}") String clientId)throws GeneralSecurityException,IOException{verifier=clientId.isBlank()?null:new GoogleIdTokenVerifier.Builder(GoogleNetHttpTransport.newTrustedTransport(),GsonFactory.getDefaultInstance()).setAudience(List.of(clientId)).build();}
 public GoogleProfile verify(String credential){if(verifier==null)throw new BusinessException("GOOGLE_AUTH_NOT_CONFIGURED","Đăng nhập Google chưa được cấu hình");try{GoogleIdToken token=verifier.verify(credential);if(token==null)throw new InvalidTokenException("Google credential không hợp lệ");var payload=token.getPayload();if(!Boolean.TRUE.equals(payload.getEmailVerified()))throw new InvalidTokenException("Email Google chưa được xác minh");return new GoogleProfile(payload.getEmail(),(String)payload.get("name"));}catch(GeneralSecurityException|IOException e){throw new InvalidTokenException("Không thể xác minh Google credential");}}
 public record GoogleProfile(String email,String fullName){}
}
