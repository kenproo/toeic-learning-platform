package com.truong2k4.toeic.common.security;

import com.truong2k4.toeic.modules.user.entity.User;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.Set;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

public record SecurityUser(
  String id,
  String email,
  String password,
  boolean enabled,
  Set<String> roles,
  Set<String> permissions
) implements UserDetails {

  public static SecurityUser from(User user, Set<String> roles, Set<String> permissions) {
    return new SecurityUser(
      user.getId(),
      user.getEmail(),
      user.getPassword(),
      user.isEnabled(),
      Set.copyOf(roles),
      Set.copyOf(permissions)
    );
  }

  @Override
  public Collection<? extends GrantedAuthority> getAuthorities() {
    List<GrantedAuthority> authorities = new ArrayList<>(roles.size() + permissions.size());
    roles.forEach(role -> authorities.add(new SimpleGrantedAuthority("ROLE_" + role)));
    permissions.forEach(permission -> authorities.add(new SimpleGrantedAuthority(permission)));
    return List.copyOf(authorities);
  }

  @Override
  public String getUsername() {
    return email;
  }

  @Override
  public String getPassword() {
    return password;
  }

  @Override
  public boolean isEnabled() {
    return enabled;
  }
}
