package com.truong2k4.toeic.common.security;
import com.truong2k4.toeic.modules.user.entity.User; import java.util.*; import org.springframework.security.core.*; import org.springframework.security.core.authority.SimpleGrantedAuthority; import org.springframework.security.core.userdetails.UserDetails;
public record SecurityUser(String id,String email,String password,boolean enabled,Set<String> roles,Set<String> permissions) implements UserDetails {
 public static SecurityUser from(User user,Set<String> roles,Set<String> permissions){return new SecurityUser(user.getId(),user.getEmail(),user.getPassword(),user.isEnabled(),roles,permissions);}
 @Override public Collection<? extends GrantedAuthority> getAuthorities(){List<GrantedAuthority> a=new ArrayList<>(); roles.forEach(r->a.add(new SimpleGrantedAuthority("ROLE_"+r))); permissions.forEach(p->a.add(new SimpleGrantedAuthority(p))); return a;} @Override public String getUsername(){return email;} @Override public String getPassword(){return password;} @Override public boolean isEnabled(){return enabled;}
}
