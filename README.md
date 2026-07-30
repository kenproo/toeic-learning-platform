# TOEIC Master

Nền tảng luyện thi TOEIC gồm:

- `frontend`: React 19, TypeScript, Vite, TanStack Query và Zustand.
- `backend`: Java 21, Spring Boot, Spring Security và MongoDB.

## Chạy local

1. Sao chép `backend/.env.example` thành `backend/.env` và thay `JWT_SECRET`
   bằng secret riêng có ít nhất 32 ký tự.
2. Khởi động MongoDB bằng `docker compose -f backend/docker-compose.yml up -d`.
3. Chạy backend trong thư mục `backend` với `mvn spring-boot:run`.
4. Sao chép `frontend/.env.example` thành `frontend/.env.local`.
5. Chạy frontend trong thư mục `frontend` với `npm install` và `npm run dev`.

Swagger chỉ được bật ở môi trường local tại `http://localhost:8080/swagger-ui.html`.

## Kiểm tra trước khi merge

- Backend: `mvn test`
- Frontend: `npm run check`

## Production

Hai thư mục đều có Dockerfile multi-stage. Backend mặc định chạy profile `prod`,
tắt Swagger và Mongo auto-index. Frontend được phục vụ bằng Nginx với SPA
fallback, cache dài hạn cho asset có hash và security headers cơ bản.

Các secret phải được cấp từ secret manager hoặc biến môi trường của nền tảng
triển khai; không commit file `.env`.
