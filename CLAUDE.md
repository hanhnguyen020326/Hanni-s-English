# Hanni's English

Người dùng không chuyên lập trình: giải thích bằng tiếng Việt đơn giản, tự kiểm tra thay vì nhờ họ chạy lệnh.

## Lệnh
- `npm start`: chạy ở http://localhost:3000. `npm run dev`: tự chạy lại khi sửa `server/`.
- Khi thử nghiệm, đặt `DATA_DIR` (thư mục tạm) và `PORT` khác để không đụng dữ liệu thật ở `%LOCALAPPDATA%\HannisEnglish`.

## Kiến trúc
- Frontend: JavaScript thuần, không có bước build. `index.html` nạp `data/` → `js/cham.js` → `js/luu-server.js`; file này tải dữ liệu xong mới nạp các dòng `type="app"` (`js/app/01…20`).
- Các file `js/app/` là script thường, dùng chung phạm vi toàn cục. Tên cấp cao nhất không được trùng nhau, và file mới phải được thêm vào `index.html`.
- Sự kiện có thể xảy ra giữa lúc nạp hai file. Listener gọi hàm ở file sau phải đăng ký trong `19-khung.js` trở đi.
- `js/luu-server.js`: đồng bộ các khóa localStorage `vo-tieng-anh-1*` với bảng `app_state` (localhost: SQLite; trên web: Supabase qua `js/tai-khoan.js`), và cung cấp `window.mayChu.use('db')` (giống API db của claude.ai) trên bảng `documents`.
- `server/db.js`: SQLite qua `node:sqlite`, giữ `synchronous = FULL`. Từng dùng PGlite nhưng database hỏng khi app bị tắt ngang, đừng quay lại.
- Đọc bài bằng micro, trò chuyện và nhờ Claude chấm cần `window.claude`, chỉ có trên claude.ai.

## Lưu ý
- Trong `data/`, vị trí dòng thường là mã bài: chỉ sửa tại chỗ (xem comment đầu file).
- Giữ nguyên `KEY` và các đường dẫn collection, nếu không dữ liệu cũ sẽ không đọc được.
- Vai trò hồ sơ (qt, lon, be) chỉ được kiểm tra trong trình duyệt. Trên web, ranh giới bảo mật thật là tài khoản Supabase và RLS trong `supabase/cai-dat.sql`. Server local không có đăng nhập nên chỉ lắng nghe 127.0.0.1.
- Trạng thái mới cần lưu thì đặt trong `S` rồi gọi `save()`, hoặc dùng `put()`/`DB.doc()`: hai đường này tự được lưu ở cả hai chế độ.
