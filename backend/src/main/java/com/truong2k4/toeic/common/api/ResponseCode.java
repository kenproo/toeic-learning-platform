package com.truong2k4.toeic.common.api;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
@Getter @RequiredArgsConstructor
public enum ResponseCode {
  SUCCESS("SUCCESS", "Thành công"), CREATED("CREATED", "Đã tạo thành công"), UPDATED("UPDATED", "Đã cập nhật thành công"), DELETED("DELETED", "Đã xóa thành công"),
  VALIDATION_ERROR("VALIDATION_ERROR", "Dữ liệu không hợp lệ"), BAD_REQUEST("BAD_REQUEST", "Yêu cầu không hợp lệ"), UNAUTHORIZED("UNAUTHORIZED", "Chưa xác thực"), FORBIDDEN("FORBIDDEN", "Không có quyền truy cập"), RESOURCE_NOT_FOUND("RESOURCE_NOT_FOUND", "Không tìm thấy tài nguyên"), DUPLICATE_RESOURCE("DUPLICATE_RESOURCE", "Dữ liệu đã tồn tại"), INTERNAL_SERVER_ERROR("INTERNAL_SERVER_ERROR", "Lỗi hệ thống");
  private final String code; private final String defaultMessage;
}
