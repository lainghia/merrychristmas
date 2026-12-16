# Một mùa đông có nhau · ĐVP – VNU 2026

Website tĩnh dùng HTML, CSS, JavaScript, Web Audio và Canvas. Tên và điều ước được lưu trong trình duyệt của người xem.

Chạy tại thư mục gốc bằng `python -m http.server 8000`, sau đó mở http://localhost:8000. Chỉnh lời chúc và ảnh kỷ niệm trong `data.js`. Giấy phép font nằm trong `fonts/`.



## Quảng trường

Kéo ngang trên cây hoặc dùng hai phím mũi tên để xoay. Chạm vào quả châu để đổi màu và nghe một nốt nhạc. Chạm ngôi sao để thắp đèn, sau đó dùng nút đổi bảng màu hoặc chạm lại ngôi sao để bắn pháo hoa. Mã dựng cây nằm trong spruce.js.

## Thay tranh minh họa bằng ảnh của Đội

Mỗi mục trong D.memories của data.js có danh sách photos và captions theo cùng thứ tự. Có thể thay các tệp images/memory0.webp đến images/memory31.webp bằng ảnh đã được đồng ý sử dụng. Hoặc thêm tệp mới và dùng đường dẫn tương đối như images/memories/biggame-01.jpg trong photos. Để photo trống nếu không cần ảnh bìa bổ sung. Từng mục mặc định có bốn tranh minh họa. Chọn ảnh để xem trọn khung rồi vuốt, dùng nút mũi tên hoặc bàn phím để lật ảnh.


## Hái kỷ niệm và trang trí cây

Ở cây ký ức, chọn quả châu để mở album. Nhãn chuyển màu xanh khi đã xem. Thứ tự tám vị trí tương ứng với thứ tự memories trong data.js.

Ở quảng trường, kéo đồ trang trí từ khay ra cành hoặc chọn một món rồi chạm vào vị trí muốn treo. Chạm vào món đã treo để gỡ, dùng mũi tên cong để hoàn tác hoặc thùng rác để dọn cây. Mỗi trình duyệt lưu cây riêng trong localStorage. Chơi lại từ đầu sẽ xóa cả cây và tiến trình.
