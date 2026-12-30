# Vì sao hai test cùng đỏ?

Chạy Node 24.14.1 ngày 30/12/2026. Dùng `node --test` và `node --test --test-name-pattern="S2:" tests/cancel.test.js` (đổi S2 thành từng mã). Nhật ký ở evidence/before.txt, after.txt và các tệp có hậu tố số tương ứng.

| Ca | Trước, cả bộ | Trước, riêng | Sau, cả bộ | Sau, riêng |
|---|---|---|---|---|
| S1 đặt | 201 đạt | 201 đạt | 201 đạt | 201 đạt |
| S2 hủy trước giờ | 409 thay vì 200 | TypeError khi đọc id | 200 đạt | 200 đạt |
| S3 đặt lại | 409 thay vì 201 | 201 nhưng chưa hề hủy | 201 đạt | 201 đạt |
| S4 đã bắt đầu | 409 đạt | 409 đạt | 409 đạt | 409 đạt |
| S5 đúng giờ | chưa có | chưa có | 409 đạt | 409 đạt |

S1 vẫn đặt được vì máy chủ chỉ kiểm tra thời điểm khi hủy. Ngày 05/01/2026 đã qua nên S2 bị từ chối đúng quy tắc. Khi chạy riêng, S2 lại phụ thuộc vào lịch S1 tạo nên tìm không thấy đối tượng. S3 đỏ lây vì lịch đó vẫn chiếm phòng. Khi chạy riêng S3 chỉ chứng minh phòng trống đặt được. S4 tự tạo lịch quá khứ nên không gặp hai lỗi này.

| Cách | Lợi ích | Đánh đổi |
|---|---|---|
| Đẩy sang năm 2099 | Sửa ít dòng | Vẫn có hạn và không giữ được ranh giới chính xác |
| Tính ngày mai theo máy | Không cố định năm | Có thể lệch ngày giữa hai tiến trình, khó kiểm sát phút |
| Cố định giờ ở máy chủ test | Tái lập cả ba mốc quanh 09:00 | Cần truyền biến môi trường đúng tiến trình con |

Chọn cách ba. Mỗi ca mở server và SQLite tạm riêng, dọn bằng t.after. Chỉ khi NODE_ENV=test mới đọc TEST_NOW theo giờ địa phương. S3 tự đặt, hủy, đọc trạng thái rồi đặt lại. S4 kiểm một phút sau khi bắt đầu. S5 giữ nguyên booked lúc 09:00. Không đổi phép so sánh nghiệp vụ. Xem ảnh [trước](evidence/before.png) và [sau](evidence/after.png).
