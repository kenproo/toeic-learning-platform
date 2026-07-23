package com.truong2k4.toeic.modules.auth.repository;

import com.truong2k4.toeic.modules.auth.entity.EmailVerificationToken;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface EmailVerificationTokenRepository extends MongoRepository<EmailVerificationToken, String> {
  Optional<EmailVerificationToken> findByEmail(String email);
  void deleteByEmail(String email);
}
