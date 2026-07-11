package com.truong2k4.toeic.modules.auth.dto; import java.util.Set; public record CurrentUserResponse(String id,String email,String fullName,Set<String> roles,Set<String> permissions){}
