package com.truong2k4.toeic.common.security;

import com.truong2k4.toeic.modules.authorization.repository.PermissionRepository;
import com.truong2k4.toeic.modules.authorization.repository.RoleRepository;
import com.truong2k4.toeic.modules.user.entity.User;
import com.truong2k4.toeic.modules.user.repository.UserRepository;
import java.util.HashSet;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {
  private final UserRepository userRepository;
  private final RoleRepository roleRepository;
  private final PermissionRepository permissionRepository;

  public SecurityUser loadById(String id) {
    return toSecurityUser(userRepository.findById(id).orElseThrow(this::userNotFound));
  }

  @Override
  public UserDetails loadUserByUsername(String email) {
    return toSecurityUser(userRepository.findByEmail(email).orElseThrow(this::userNotFound));
  }

  private SecurityUser toSecurityUser(User user) {
    var roles = roleRepository.findByIdIn(user.getRoleIds());
    Set<String> roleNames = new HashSet<>();
    Set<String> permissionIds = new HashSet<>();
    roles.forEach(role -> {
      roleNames.add(role.getName());
      permissionIds.addAll(role.getPermissionIds());
    });

    Set<String> permissionNames = new HashSet<>();
    permissionRepository.findAllById(permissionIds)
      .forEach(permission -> permissionNames.add(permission.getName()));
    return SecurityUser.from(user, roleNames, permissionNames);
  }

  private UsernameNotFoundException userNotFound() {
    return new UsernameNotFoundException("Không tìm thấy người dùng");
  }
}
