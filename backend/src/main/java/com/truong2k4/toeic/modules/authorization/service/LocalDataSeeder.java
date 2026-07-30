package com.truong2k4.toeic.modules.authorization.service;

import com.truong2k4.toeic.modules.authorization.entity.*;
import com.truong2k4.toeic.modules.authorization.repository.*;
import com.truong2k4.toeic.modules.user.entity.User;
import com.truong2k4.toeic.modules.user.repository.UserRepository;
import java.util.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@Profile("local")
@RequiredArgsConstructor
@Slf4j
public class LocalDataSeeder implements CommandLineRunner {
  private final PermissionRepository permissions;
  private final RoleRepository roles;
  private final UserRepository users;
  private final PasswordEncoder encoder;
  @Value("${LOCAL_ADMIN_EMAIL:}") String email;
  @Value("${LOCAL_ADMIN_PASSWORD:}") String password;
  @Value("${LOCAL_ADMIN_FULL_NAME:Local Administrator}") String name;

  @Override public void run(String... ignored) {
    List<String> names = List.of("EXAM_READ", "EXAM_CREATE", "EXAM_UPDATE", "EXAM_DELETE", "QUESTION_READ", "QUESTION_CREATE", "QUESTION_UPDATE", "QUESTION_DELETE", "USER_READ", "USER_UPDATE", "USER_DELETE", "RESULT_READ_SELF", "RESULT_READ_ALL", "MEDIA_UPLOAD", "MEDIA_DELETE");
    names.forEach(value -> permissions.findByName(value).orElseGet(() -> permissions.save(Permission.builder().name(value).description(value).build())));
    Set<String> allPermissions = new HashSet<>(); permissions.findAll().forEach(permission -> allPermissions.add(permission.getId()));
    role("USER", Set.of()); role("TEACHER", allPermissions); Role admin = role("ADMIN", allPermissions);
    if (email.isBlank() || password.isBlank()) { log.warn("Local admin seed skipped: LOCAL_ADMIN_EMAIL and LOCAL_ADMIN_PASSWORD are required"); return; }
    if (!users.existsByEmail(email)) users.save(User.builder().email(email.trim().toLowerCase(Locale.ROOT)).fullName(name).password(encoder.encode(password)).roleIds(Set.of(admin.getId())).build());
  }

  private Role role(String name, Set<String> permissions) { return roles.findByName(name).orElseGet(() -> roles.save(Role.builder().name(name).description(name + " role").permissionIds(permissions).build())); }
}
