# Project Node.js (Express)

## 1) Khởi tạo dự án

Các bước khởi tạo cơ bản:

- Tạo project Node.js và cài dependency:
  - `npm init -y`
  - `npm install express helmet`
  - `npm install -D morgan compression`

Thiết lập `.gitignore` (khuyến nghị):

- Bỏ qua thư mục `node_modules/`
- Bỏ qua file môi trường `.env`

## 2) Thiết lập Express Server

Project đang tách làm 2 phần:

- `server.js`: entrypoint, import `app` từ `src/app.js`, khai báo `PORT = 3055` và gọi `app.listen(...)`.
- `src/app.js`: nơi khởi tạo Express app, khai báo middleware và routes, sau đó `module.exports = app`.

Khi dừng server bằng `Ctrl + C`, project đang lắng nghe sự kiện `SIGINT` để đóng server “gracefully” và log:

- `Exit Server Express`

## 3) Middleware đang dùng

Trong `src/app.js` hiện đang sử dụng:

- **morgan**: log request/response ra terminal (đang dùng format `dev` cho môi trường dev).
- **helmet**: tăng bảo mật thông qua HTTP headers.
- **compression**: nén response (thường là gzip/br) để giảm dung lượng truyền tải.

## 4) Route kiểm tra payload (`/`)

Route `GET /` (tương ứng `http://localhost:3055/`) trả về JSON và có trường `metadata` lặp 1000 lần chuỗi để quan sát dung lượng payload trong Network tab.

## 5) Cách chạy server (PORT 3055)

Chạy theo các bước:

1. Cài dependencies:
   - `npm install`
2. Start server:
   - `node server.js`
3. Mở trình duyệt:
   - `http://localhost:3055/`

Dừng server:

- Nhấn `Ctrl + C` trong terminal.
