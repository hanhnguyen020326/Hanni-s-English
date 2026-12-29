# Hanni's English

App học tiếng Anh, có server và database chạy ngay trên máy.

## Mở app

Bấm đúp vào **`chay-app.bat`**. Trình duyệt tự mở <http://localhost:3000>. Giữ cửa sổ đen mở trong lúc học.

Đừng mở thẳng `index.html`: cách đó không lưu vào database.

## Muốn sửa gì thì vào đâu

| Muốn sửa | Vào |
|---|---|
| Từ vựng, phiên âm | `data/tu-vung/` |
| Đề viết, đề nói | `data/de-bai/` |
| Bài học, câu nhại, hội thoại | `data/bai-hoc/`, `data/nhai-cau/`, `data/hoi-thoai/` |
| Từ và truyện cho bé | `data/be/` |
| Màu sắc, cỡ chữ | `css/` |
| Cách hoạt động từng trang | `js/app/` (mỗi trang một file) |
| Luật chấm bài | `js/cham.js` |
| Hồ sơ, phân quyền | `js/app/18-ho-so.js` |
| Lưu dữ liệu | `js/luu-server.js`, `server/` |

**Trong `data/`, vị trí dòng thường chính là mã bài.** Hãy sửa ngay trên dòng cũ. Xóa, chèn hoặc đổi chỗ dòng sẽ làm lệch tiến độ đã học. Dòng đầu mỗi file ghi rõ quy tắc.

## Dữ liệu nằm ở đâu

File `%LOCALAPPDATA%\HannisEnglish\hanni.db` (SQLite). Mở được bằng DB Browser for SQLite.

Muốn xem dữ liệu bên trong: mở app rồi vào <http://localhost:3000/db> (chỉ xem, không sửa).

Database để ngoài thư mục này vì OneDrive có thể làm hỏng file đang ghi. Muốn sao lưu: tắt app rồi chép cả thư mục `HannisEnglish` sang chỗ khác.

## Đưa lên web

Trang chạy trên GitHub Pages, tài khoản và dữ liệu nằm trên Supabase.

1. Tạo dự án ở <https://supabase.com>, chọn vùng Singapore cho gần Việt Nam.
2. Mở **SQL Editor**, dán toàn bộ `supabase/cai-dat.sql`, bấm **Run**.
3. Điền địa chỉ dự án và khóa **publishable** (hoặc **anon**) vào `js/cau-hinh.js`. Tuyệt đối không dùng khóa **secret** hay **service_role**.
4. Trong **Authentication > URL Configuration**, đặt **Site URL** là địa chỉ GitHub Pages, và thêm địa chỉ đó vào **Redirect URLs**.
5. Đẩy code lên GitHub, rồi bật **Settings > Pages > Deploy from a branch > main**.

Mỗi người tạo một tài khoản riêng và chỉ thấy dữ liệu của mình. Trong một tài khoản có thể có nhiều hồ sơ (ba mẹ, bé).
Dữ liệu trên web và dữ liệu của `chay-app.bat` là hai kho riêng, không tự đồng bộ với nhau.
