# Một mùa đông có nhau · ĐVP – VNU 2026

Website tĩnh dùng HTML, CSS, JavaScript, Web Audio và Canvas. Tên và điều ước được lưu trong trình duyệt của người xem.

Chạy tại thư mục gốc bằng `python -m http.server 8000`, sau đó mở http://localhost:8000. Chỉnh lời chúc và ảnh kỷ niệm trong `data.js`. Giấy phép font nằm trong `fonts/`.



## Quảng trường

Kéo ngang trên cây hoặc dùng hai phím mũi tên để xoay. Chọn quả châu để chỉnh kích thước, xoay, đổi màu hoặc gỡ. Chọn Thắp sáng hoặc chạm vào đỉnh cây để ngắm cây ở giữa quảng trường. Khi đó mọi thao tác chỉnh sửa đều khóa. Chọn Quay lại để tiếp tục trang trí, kể cả lúc đèn đang sáng dần. Sau hiệu ứng, có thể chọn Nhận thiệp. Mã dựng cây nằm trong spruce.js.

## Thay tranh minh họa bằng ảnh của Đội

Mỗi mục trong D.memories của data.js có danh sách photos và captions theo cùng thứ tự. Có thể thay các tệp images/memory0.webp đến images/memory31.webp bằng ảnh đã được đồng ý sử dụng. Hoặc thêm tệp mới và dùng đường dẫn tương đối như images/memories/biggame-01.jpg trong photos. Để photo trống nếu không cần ảnh bìa bổ sung. Hiện có năm album với tổng cộng 40 ảnh thật. Chọn ảnh để xem trọn khung rồi vuốt, dùng nút mũi tên hoặc bàn phím để lật ảnh.


## Hái kỷ niệm và trang trí cây

Ở cây ký ức, chọn quả châu để mở album. Nhãn chuyển màu xanh khi đã xem. Thứ tự năm vị trí tương ứng với thứ tự memories trong data.js.

Ở quảng trường, kéo đồ trang trí từ khay ra cành hoặc chọn một món rồi chạm vào vị trí muốn treo. Chạm vào món đã treo để chỉnh, kéo đến chỗ mới hoặc chọn Gỡ món. Dùng hai mũi tên để hoàn tác và làm lại. Cây trống gỡ toàn bộ trang trí. Trong Cây & đèn có thể bật lại mẫu ban đầu, đổi màu lá, đỉnh cây, số dây, màu đèn và từng hộp quà. Mỗi trình duyệt lưu cây riêng trong localStorage. Chơi lại từ đầu sẽ xóa cả cây và tiến trình.
Ảnh người xem tự treo được thu nhỏ và lưu trên trình duyệt, không gửi lên máy chủ.
