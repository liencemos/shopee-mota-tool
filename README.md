# 🛍️ Trang trí mô tả sản phẩm Shopee

Tool chạy trên trình duyệt: dán mô tả thô → tự thêm tiêu đề mục, icon, điểm nhấn. Kết quả **chỉ là text + icon (emoji)**, không HTML — copy dán thẳng vào ô *Mô tả sản phẩm* trên Shopee.

👉 Dùng online: https://liencemos.github.io/shopee-mota-tool/

## Tính năng
- Tự nhận diện tiêu đề mục (Thông số kỹ thuật, Bao gồm, Hướng dẫn, Lưu ý...), dòng liệt kê, đoạn văn.
- Icon theo ngữ cảnh: thông số (🏷️ 📏 ⚖️ 📐 ⚡), màu sắc (🔴 🟡 🔵 🟢 ⚫ ⚪), ưu điểm (✅), bước hướng dẫn (1️⃣ 2️⃣ 3️⃣).
- Dọn text: bỏ `-`, `*`, `--`, dấu `:` / `.` thừa ở cuối, chuẩn hoá `190\*130\*36mm` → `190 x 130 x 36mm`, viết hoa chữ đầu.
- Chế độ **TikTok Shop**: TikTok Shop xóa emoji màu khi lưu mô tả, nên chế độ này chỉ dùng ký hiệu đơn giản (✓ ➤ ◆ ★ • ※ ─) và bỏ mọi emoji còn sót trong nội dung.
- 3 phong cách (Nổi bật / Tối giản / Dễ thương), 5 kiểu tiêu đề, phần cam kết shop (nút "Điền mẫu cam kết"; ghi `[shop]`, "Shopee" hoặc "TikTok Shop" sẽ tự đổi thành tên sàn đã chọn), hashtag (nút "Tự tạo hashtag" lấy từ tên sản phẩm, mã sản phẩm và cụm từ lặp lại trong mô tả, bỏ dấu tiếng Việt).
- Xem trước như trên app, đếm ký tự (giới hạn 3000) và hashtag (tối đa 18).
- Chạy 100% trên trình duyệt, tự lưu tùy chọn.

## Mẹo nhập liệu
| Gõ | Kết quả |
|---|---|
| `# Quà tặng kèm` | Ép thành tiêu đề mục |
| `! Dòng bất kỳ` | Ép thành đoạn văn |
| `🎁 Dòng có icon sẵn` | Giữ nguyên icon (khi bật "Giữ icon có sẵn") |

## Chạy local
Mở `index.html` bằng trình duyệt, hoặc `python3 -m http.server` rồi vào http://localhost:8000.

Test: `npm test` (Node 18+).
