package com.truong2k4.toeic.modules.health.api;

import com.truong2k4.toeic.common.exception.BusinessException;
import com.truong2k4.toeic.common.exception.ResourceNotFoundException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.context.annotation.Profile;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Profile("local")
@RestController
@RequestMapping("/api/v1/test")
public class TestController {
  @GetMapping("/not-found")
  void notFound() {
    throw new ResourceNotFoundException("Không tìm thấy tài nguyên kiểm tra");
  }

  @GetMapping("/business-error")
  void business() {
    throw new BusinessException("BUSINESS_ERROR", "Lỗi nghiệp vụ kiểm tra");
  }

  @PostMapping("/validation")
  void validation(@Valid @RequestBody TestRequest request) {}

  @GetMapping("/server-error")
  void serverError() {
    throw new IllegalStateException("Lỗi kiểm tra");
  }

  public record TestRequest(@NotBlank(message = "Tên là bắt buộc") String name) {}
}
