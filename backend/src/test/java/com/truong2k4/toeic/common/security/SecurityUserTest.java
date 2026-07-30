package com.truong2k4.toeic.common.security;

import static org.assertj.core.api.Assertions.assertThat;

import com.truong2k4.toeic.modules.user.entity.User;
import java.util.Set;
import org.junit.jupiter.api.Test;

class SecurityUserTest {
  @Test
  void mapsRolesAndPermissionNamesToSpringAuthorities() {
    User user = User.builder()
      .id("user-1")
      .email("learner@example.com")
      .password("encoded")
      .enabled(true)
      .build();

    SecurityUser securityUser = SecurityUser.from(
      user,
      Set.of("ADMIN"),
      Set.of("EXAM_CREATE")
    );

    assertThat(securityUser.getAuthorities())
      .extracting("authority")
      .containsExactlyInAnyOrder("ROLE_ADMIN", "EXAM_CREATE");
  }
}
