package com.truong2k4.toeic.modules.auth.repository;

import com.truong2k4.toeic.modules.auth.entity.PasswordResetToken;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface PasswordResetTokenRepository extends MongoRepository<PasswordResetToken, String> {
  Optional<PasswordResetToken> findByEmail(String email);
  void deleteByEmail(String email);
}
