# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào và quyết gì |
|---|---|---|---|
| 1 | làm 2 bài tập ss11 giúp tôi , dùng tool nộp luôn | Codex thực hiện theo đề LMS và gói Session 11 | Các kiểm tra dưới đây do Codex chạy và ghi lại, không xác nhận thay người học. |

## 2. Kết quả test

| Mốc | Lệnh | Tổng / đạt / lỗi | Dòng lỗi chính | Commit |
|---|---|---|---|---|
| Gốc | node --test | 4 / 2 / 2 | 409 thay cho 200 và 201 | 422343e |
| Đỏ | node --test | 5 / 3 / 2 | S2 và S3 nhận 409 | 8ca1e74 |
| Xanh | node --test | 5 / 5 / 0 | không | e97092d |

## 3. Thử làm hỏng

| Làm hỏng chỗ nào | Test đỏ hay xanh | Mình làm gì tiếp |
|---|---|---|
| Đổi > thành >= ở so sánh giờ cùng ngày | S5 đỏ, 200 thay vì 409 (mutation.txt) | Khôi phục > và chạy lại |

## 4. Rà soát phần agent thực hiện

Đọc lại từng log chạy riêng cho thấy chỉ thay ngày sẽ bỏ sót lỗi phụ thuộc S1. Sau khi tách dữ liệu, cả năm lần chạy riêng đều qua.

## 5. Giải thích của agent

S5 gửi PATCH cancel lúc bắt đầu, kiểm cả HTTP 409 và dòng booked. Chưa bao phủ hủy nhiều buổi qua ranh giới ngày.
