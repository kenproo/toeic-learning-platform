package com.truong2k4.toeic.modules.progress.repository;

import com.truong2k4.toeic.modules.progress.entity.UserProgress;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface UserProgressRepository extends MongoRepository<UserProgress, String> {
  Optional<UserProgress> findByUserId(String userId);
}
