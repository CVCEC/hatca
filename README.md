# Hát cùng Trâu Con – hatca.cvcec.org

Góc học tiếng Việt qua **đồng dao, vè, dân ca và hát ru** của Trường Tiếng Việt Của Em (CVCEC), theo bộ mẫu chung "Làng Trâu Con" (mau.cvcec.org/v1).

## Cấu trúc

| Tệp | Nội dung |
|---|---|
| `index.html` | Trang chủ góc học: tên góc, phụ đề, Danh sách bài và nút "Sổ tay hướng dẫn" (phần giới thiệu, mục tiêu, hướng dẫn đã chuyển sang Guide book của cổng, #goc-hatca, từ 30-11-2026) |
| `bai.html#<ma-bai>` | Trang bài dùng chung cho mọi bài, 5 bước, 5 sao |
| `data/bai-hat.js` | Dữ liệu 3 phần, 24 bài (cả 24 bài đã soạn và mở cho học; CVCEC duyệt lời 13 bài chờ soát ngày 07-12-2026) |
| `SOAT-LOI.md` | Trạng thái soát lời (trangThai `cho-soat-loi`, hiện không còn bài nào): 13 bài CVCEC đã duyệt lời 07-12-2026, chỗ từng ngờ, cách khoá / mở lại một bài |
| `js/chung.js` | Lưu sao, tiện ích, nhịp mõ – trống (Web Audio), phát tệp giọng của trường |
| `css/hat-ca.css` | Giao diện riêng của góc, chỉ dùng biến `--ttv-*` |
| `AM-THANH.md` | Danh sách tệp giọng đọc, giọng hát cần thu (sinh bằng `node tools/tao-am-thanh.js`) |
| `tests/kiem-du-lieu.js` | Kiểm tra dữ liệu: `node tests/kiem-du-lieu.js --du` |
| `TICH-HOP.md` | Đoạn mã gắn góc vào bộ mẫu chung và cổng, DNS |

## Năm bước của một bài

1. 🎵 **Nghe & đọc theo** – lời bài sáng từng tiếng theo nhịp mõ (Chậm / Vừa); ô vỗ tay đếm số lần vỗ trúng nhịp; nút 🔊 nghe từng câu, nghe cả bài.
2. 🔍 **Hiểu lời** – bài nói gì (có nút EN), thẻ từ cần biết lật hai mặt, 5 câu hỏi nhanh có tranh.
3. 🧠 **Nhớ lời** – Điền từ (chỗ trống sáng lần lượt), Xếp câu (chạm câu tiếp theo, có Gợi ý), Che dần (4 vòng, chạm ô để xem chữ).
4. 🎮 **Chơi mà nhớ** – Lật thẻ tìm vần (4–6 cặp), Tiếp sức đọc bài (chọn câu tiếp theo, đưa Trâu Con về quê).
5. 🤸 **Cùng chơi** – cách chơi trò dân gian (hoặc hoạt động theo bài), lưu ý an toàn, 3 thử thách cho cả nhà.

## Giọng đọc (quy tắc 7, từ 17-11-2026)

- Có tệp của trường (`amThanh: true`, tệp trong `audio/<ma-bai>/`) thì nút 🔊 phát tệp.
- Chưa có tệp (hiện cả 24 bài): nút 🔊 tạm đọc lời bằng giọng máy của thiết bị qua bộ mẫu, `TTV.phat({ tep, chu })`. Trang không gọi speechSynthesis trực tiếp.
- Tiếng mõ, tiếng trống giữ nhịp là âm gõ tạo bằng Web Audio (ngoại lệ riêng của kho, xem CLAUDE.md).
- Dân ca, hát ru cần bản thu giọng hát thật; giọng máy chỉ đọc lời.

## Ghi kết quả học (từ 17-11-2026)

Khi người học xong một trò có tính điểm, `bai.html` gọi `TTV.ghiKetQua({ bai, hoatDong, soTroChoi: 6, diem, diemToiDa, sao, thoiGianGiay })`. `bai` là mã bài (ví dụ `chi-chi-chanh-chanh`).

| hoatDong | Khi nào | Điểm |
|---|---|---|
| `nghe` | Đọc hết bài theo nhịp mõ | số tiếng vỗ tay trúng nhịp / số tiếng |
| `cau-hoi` | Trả lời hết 5 câu hỏi nhanh | số câu đúng ngay lần đầu / 5 |
| `dien-tu` | Điền đủ chỗ trống | số chỗ đúng ngay lần đầu |
| `xep-cau` | Xếp xong cả bài | số câu chạm đúng ngay (dùng Gợi ý thì không tính) |
| `lat-the` | Tìm đủ cặp vần | 0–10, theo số lượt lật |
| `tiep-suc` | Đưa Trâu Con về quê | số câu chọn đúng ngay lần đầu |

Sao: 3 khi đạt từ 90%, 2 khi từ 60%, còn lại 1. Thẻ từ, Che dần và Cùng chơi không tính điểm. Không thêm khoá localStorage (sao vẫn ở `hatca:<ma-bai>`).

## Danh sách 24 bài

| Bài | Mã bài | Tên | Ghi chú |
|---|---|---|---|
| 1 | dung-dang-dung-de | Dung dăng dung dẻ | bài mẫu |
| 2 | chi-chi-chanh-chanh | Chi chi chành chành | |
| 3 | keo-cua-lua-xe | Kéo cưa lừa xẻ | bản “Ông thợ nào khoẻ” |
| 4 | nu-na-nu-nong | Nu na nu nống | |
| 5 | tap-tam-vong | Tập tầm vông | lời đồng dao, không phải bài hát có tác giả |
| 6 | rong-ran-len-may | Rồng rắn lên mây | |
| 7 | tha-dia-ba-ba | Thả đỉa ba ba | |
| 8 | lon-cau-vong | Lộn cầu vồng | |
| 9 | xia-ca-me | Xỉa cá mè | 6 câu (thêm “Ở nhà nấu bếp” 28-12-2026) |
| 10 | con-voi-con-voi | Con vỏi con voi | |
| 11 | ba-cong-di-cho | Bà còng đi chợ trời mưa | |
| 12 | ong-giang-ong-giang | Ông giẳng ông giăng | 6 câu đầu |
| 13 | ve-chim | Vè chim | 16 câu đầu |
| 14 | ve-ca | Con mèo mà trèo cây cau | **thay** “Vè cá” |
| 15 | ve-trai-cay | Lúa ngô là cô đậu nành | **thay** “Vè trái cây” |
| 16 | ve-loai-vat | Con kiến mà leo cành đa | **thay** “Vè loài vật”; 03-12-2026 thay tiếp bản “Bao giờ cho đến tháng ba” (có câu nhắc rượu) |
| 17 | bac-kim-thang | Bắc kim thang | Nam Bộ |
| 18 | ly-cay-bong | Ru em (hát ru xứ Huế) | **thay** “Lý cây bông”; Trung Bộ |
| 19 | trong-com | Trống cơm | Bắc Bộ, lời chính |
| 20 | co-la | Cò lả | Bắc Bộ, lời chính |
| 21 | ly-con-sao | Cái ngủ mày ngủ cho lâu | **thay** “Lý con sáo”; hát ru Bắc Bộ |
| 22 | ly-ngua-o | Lý ngựa ô | Nam Bộ, lời chính |
| 23 | ru-con | Ru con (“Con cò mà đi ăn đêm”) | Bắc Bộ |
| 24 | vi-dau | Ví dầu | Nam Bộ |

**Vì sao thay bài.** Mã bài giữ nguyên, vì nhãn bậc trong lộ trình (mau-chung `v1/ttv-lo-trinh.js`) và khoá lưu `hatca:<ma-bai>` đi theo mã. Khi soạn không tra được nguồn bên ngoài; bài nào không chắc lời bản phổ biến thì không tự soạn lời mà thay bằng bài dân gian cùng loại:
- *Vè cá*: không đối chiếu được một bản dân gian phổ biến, đáng tin.
- *Vè trái cây*: bản hay gặp trên mạng ghi là sáng tác mới, có tác giả (còn bản quyền).
- *Vè loài vật*: không có một bài vè cố định mang tên này; trước dùng vè nói ngược “Bao giờ cho đến tháng ba”. **03-12-2026 CVCEC quyết thay** vì bài có câu “Con gà, be rượu nuốt người lao đao” nhắc tới rượu, không hợp trẻ em. Bài 16 nay là đồng dao “Con kiến mà leo cành đa” (con vật, thiên nhiên, lời ngắn và ít dị bản). Tệp giọng cũ trong `audio/ve-loai-vat/` (11 tệp của bài cũ, không khớp lời) đã xoá ngày 07-12-2026 sau khi CVCEC duyệt lời mới; `amThanh: false` (nút Nghe tạm đọc bằng giọng máy qua `TTV.phat`) cho tới khi robot `giong-ai/` tạo xong 5 tệp mới và tự bật `amThanh: true`.
- *Lý cây bông*: không chắc lời bản phổ biến (nhiều tiếng đệm và dị bản).
- *Lý con sáo*: chỉ chắc 2 câu ca dao gốc, không đủ cho bài học.

Nếu CVCEC có lời bản phổ biến đã đối chiếu của các bài cũ, có thể soạn lại vào đúng mã bài đó.

## Lời bài cần CVCEC soát

**07-12-2026: CVCEC đã soát và duyệt lời 13 bài** từng tạm khoá với `trangThai: "cho-soat-loi"` (từ 03-12-2026). Cả **24/24 bài đã mở** (`"san-sang"`), lời giữ như dưới đây, mã bài không đổi. Sao đã lưu ở `hatca:<ma-bai>` vẫn còn nguyên. Cơ chế khoá "cho-soat-loi" vẫn giữ trong mã để dùng khi cần (xem `SOAT-LOI.md`).

Những chỗ từng ngờ (lời soạn theo trí nhớ về bản phổ biến), nay CVCEC đã duyệt giữ nguyên:

- **Chi chi chành chành**: “Chấp chế đi tìm” (có nơi “Bắt dế”, “Cấp kế”); có nơi đọc thêm “Đóng sập cửa vào”.
- **Rồng rắn lên mây**: “Có cây lúc lắc”, “Có nhà điểm binh” (dị bản “núc nắc”, “hiển binh”); lời hỏi đáp “xin khúc đầu, khúc giữa, khúc đuôi” chỉ tả chung.
- **Thả đỉa ba ba**: câu cuối “Nhà ấy phải chịu” hay “Nhà nấy phải chịu”.
- **Xỉa cá mè**: từ 28-12-2026 (chị Trang báo bài thiếu) thêm câu kết “Ở nhà nấu bếp” theo bản 6 câu phổ biến.
- **Ông giẳng ông giăng**: lấy 6 câu đầu; nghĩa của “nệp” (giải là “một dãy, một chồng bánh”) cần soát.
- **Vè chim**: “Thím khách trước nhà”, và tên tiếng Anh của liếu điếu.
- **Con kiến mà leo cành đa** (Bài 16, thay bài cũ từ 03-12-2026): thứ tự hai cặp câu (cành đa / cành đào) và “leo ra leo vào” / “leo vào leo ra”. Giọng AI đang chờ robot tạo lại theo lời mới.
- **Trống cơm**: câu 4–6 và tiếng đệm (ố mấy / ấy mấy).
- **Cò lả**: “Bay qua cửa phủ, bay về Đồng Đăng” và hai câu cuối “Dặn rằng, ơ người ơi / Người có nhớ ta chăng?” là phần chưa chắc nhất.
- **Ru em (Huế)**: chọn “ngủ cho muồi” (dị bản “théc cho muồi”).
- **Cái ngủ mày ngủ cho lâu**: “Cầm cổ lôi về” (dị bản “Túm cổ”), “con trắm con trê”.
- **Lý ngựa ô**: thứ tự các câu và chữ “Búp sen lá dặm” (chưa chắc là “dặm” hay chữ khác).
- **Ru con**: “Ông ơi ông vớt tôi nao” (dị bản “vào”).

Gợi ý cho cha mẹ & thầy cô (trường `goiY` theo bước, bản dịch ở `data/bai-hat-en.js`): từ 07-12-2026 (CVCEC) **không còn nút trong bài**. Nội dung hiện ở Sổ tay hướng dẫn của cổng, thẻ `#goc-hatca`, mỗi bài một mục gấp/mở `#goc-hatca-bai-<ma-bai>`; trong bài chỉ còn nút "?" ở đầu trang mở đúng mục đó (cùng tab, `data-ttv-huong-dan`). `goiY` vẫn là nguồn ở kho này. **Cập nhật:** sửa `goiY` (và câu dịch), rồi ở kho cổng chạy `node tools/tao-goi-y-goc.js ../nguphap ../hatca` để sinh lại `chung/goi-y-goc.js`, nâng `?v=` của tệp đó trong `guide-book/index.html`.

Phần Cùng chơi: Bài 1–10, 14 (Mèo đuổi chuột), 17 (vỗ tay đôi), 22 (cưỡi ngựa que) là trò chơi dân gian; các bài còn lại không có trò riêng đi kèm nên dùng hoạt động theo bài (đóng vai, đọc đối đáp, nối vòng, gõ trống, múa, ru búp bê) và ghi rõ như vậy trong gợi ý.

## Thêm hoặc sửa một bài

1. Sửa trong `data/bai-hat.js`, giữ đủ các trường của bài mẫu: `loi`, `gioiThieu`, `tuKho`, `cauHoi`, `dienTu`, `nhieu`, `vanCap`, `cungChoi`, `thuThach`, `goiY`, `tempo`, `nguon`, `diBan` (bài dân ca thêm `mien`). Trường `hinh` là hình minh hoạ; chữ trong bài không dùng emoji.
2. Chạy `node tests/kiem-du-lieu.js --du` (trường, NFC, chỗ trống khớp lời, cặp vần không trùng) và `node tools/tao-am-thanh.js`.
3. Có tệp giọng thì chép vào `audio/<ma-bai>/` rồi đổi `amThanh: true`.

Lời bài chỉ dùng văn học dân gian. Bài hát có tác giả cần giấy phép bằng văn bản trước khi đưa lên.

## Bước 6: Học hát cùng giảng viên âm nhạc (17-11-2026)

Sau 5 bước có sao, mỗi bài có thêm bước "Học hát cùng giảng viên" (không tính sao). Khi có video của giảng viên âm nhạc:
1. Hỏi CVCEC trước khi thêm (quy tắc 10), mỗi tệp dưới 25 MB.
2. Đặt tệp vào `video/<ma-bai>.mp4`.
3. Thêm `videoGiangVien: "video/<ma-bai>.mp4"` vào bài đó trong `data/bai-hat.js`.
Bài chưa có video thì trang hiện khung "Video đang cập nhật".
