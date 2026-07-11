# TOEIC Master

Nền tảng luyện thi và thi thử TOEIC, gồm React/Vite ở `frontend` và Spring Boot/MongoDB ở `backend`.

## Chạy local

1. Sao chép `backend/.env.example` thành `backend/.env` và thay `JWT_SECRET` bằng chuỗi tối thiểu 32 ký tự.
2. Chạy MongoDB: `docker compose -f backend/docker-compose.yml up -d`.
3. Chạy backend: `cd backend; mvn spring-boot:run`.
4. Sao chép `frontend/.env.example` thành `frontend/.env`, rồi chạy: `cd frontend; npm install; npm run dev`.

Swagger local: `http://localhost:8080/swagger-ui.html`.
