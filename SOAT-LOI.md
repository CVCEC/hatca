# Soát lời – trạng thái "cho-soat-loi"

**07-12-2026: CVCEC đã soát lời 13 bài chờ soát** (chị Trang, CVCEC: “13 bài hát ca đã soát lời”). Cả 13 bài đổi `trangThai` về `"san-sang"`; **24/24 bài đã mở cho học**, hiện không bài nào `"cho-soat-loi"`. Lời bài và mã bài giữ nguyên như danh sách dưới đây. Cơ chế khoá vẫn giữ trong mã (`index.html`, `bai.html`, `tests/kiem-du-lieu.js`) để dùng khi cần.

Từ 03-12-2026 (CVCEC duyệt theo bình duyệt chuyên môn): lời các bài trong góc được soạn **theo trí nhớ** về bản phổ biến, lúc soạn không tra được nguồn bên ngoài. Bài nào còn chỗ ngờ trong lời thì **không mở cho học như bài đã sẵn sàng** cho tới khi CVCEC soát xong.

## Bài chờ soát lời làm gì trên trang

- Trang chủ (`index.html`): bài vẫn hiện trong danh sách, có nhãn nhỏ **"Đang soát lời" / "Lyrics under review"**, không bấm vào được. Nút "Học tiếp" bỏ qua bài này.
- Trang bài (`bai.html#<ma-bai>`, ví dụ mở thẳng bằng đường dẫn): chỉ hiện thẻ **"Bài này sắp mở"**. Không vẽ 5 bước tính sao, không phát lời, không gọi `TTV.ghiKetQua`, không ghi localStorage.
- Sao đã lưu từ trước ở `hatca:<ma-bai>` **vẫn giữ nguyên** (trang chủ và thẻ "Sắp mở" hiện số sao đã có); bài mở lại thì sao hiện như cũ.
- Mã bài (`ma`), lời, dữ liệu bài và tệp giọng trong `audio/<ma-bai>/` không đổi.

## Cách mở lại một bài khi đã soát xong (đã làm cho 13 bài ngày 07-12-2026)

1. Đối chiếu lời với nguồn in (gợi ý ở cuối tệp); sửa `loi` trong `data/bai-hat.js` nếu cần. Sửa lời thì sửa luôn các trường dựa vào lời: `dienTu`, `nhieu`, `vanCap`, `tuKho`, `cauHoi`, `diBan`; câu dịch ở `data/bai-hat-en.js`.
2. Đổi `trangThai: "cho-soat-loi"` của bài đó thành `trangThai: "san-sang"`.
3. Nếu lời đổi: chạy `node tools/tao-am-thanh.js` và tạo lại tệp giọng của các câu đã đổi (robot `giong-ai/`), hoặc tạm đặt `amThanh: false` cho bài đó.
4. Chạy `node tests/kiem-du-lieu.js --du`.
5. Nâng `?v=` của `data/bai-hat.js` trong `index.html` và `bai.html`.
6. Ghi bài vào danh sách đã duyệt dưới đây và cập nhật mục "Lời bài cần CVCEC soát" của README.

## 13 bài CVCEC đã duyệt lời (07-12-2026, từng chờ soát từ 03-12-2026)

Các mục dưới đây giữ làm hồ sơ: lời được duyệt là “Lời hiện tại”; “chỗ ngờ” và “dị bản” là ghi chú lúc soát.

Ghi chú: các "dị bản" dưới đây cũng là ghi theo trí nhớ, **chưa đối chiếu**. CVCEC cần đối chiếu nguồn in, ví dụ các tuyển tập đồng dao, vè, ca dao, dân ca đã xuất bản (Viện Văn học, Nhà xuất bản Giáo dục, Nhà xuất bản Văn hoá dân tộc…), sách Tiếng Việt tiểu học, tuyển tập dân ca ba miền có ký âm. Không coi bản nào ở đây là đúng khi chưa có nguồn.

### Bài 2 · `chi-chi-chanh-chanh` · Chi chi chành chành (đồng dao)
- Lời hiện tại: Chi chi chành chành / Cái đanh thổi lửa / Con ngựa chết trương / Ba vương ngũ đế / Chấp chế đi tìm / Ù à ù ập
- Chỗ ngờ: câu 5 "Chấp chế đi tìm"; có nên thêm câu cuối "Đóng sập cửa vào" không.
- Dị bản hay gặp (cần đối chiếu): "Bắt dế đi tìm", "Cấp kế đi tìm"; bản có thêm "Đóng sập cửa vào" ở cuối.

### Bài 6 · `rong-ran-len-may` · Rồng rắn lên mây (đồng dao)
- Lời hiện tại: Rồng rắn lên mây / Có cây lúc lắc / Có nhà điểm binh / Hỏi thăm thầy thuốc / Có nhà hay không?
- Chỗ ngờ: "lúc lắc", "điểm binh"; phần hỏi đáp "xin khúc đầu, khúc giữa, khúc đuôi" trong bài chỉ tả chung, không có lời cố định.
- Dị bản hay gặp (cần đối chiếu): "Có cây núc nắc", "Có nhà hiển binh", "Thầy thuốc có nhà hay không?"; có bản không có câu "Có nhà điểm binh".

### Bài 7 · `tha-dia-ba-ba` · Thả đỉa ba ba (đồng dao)
- Lời hiện tại: Thả đỉa ba ba / Chớ bắt đàn bà / Phải tội đàn ông / Cơm trắng như bông / Gạo tiền như nước / Đổ mắm đổ muối / Đổ chuối hạt tiêu / Đổ niêu nước chè / Đổ phải nhà nào / Nhà ấy phải chịu
- Chỗ ngờ: câu cuối "Nhà ấy" hay "Nhà nấy"; vài câu giữa bài.
- Dị bản hay gặp (cần đối chiếu): "Nhà nấy phải chịu"; một số bản đọc khác các câu "Cơm trắng như bông / Gạo tiền như nước".

### Bài 9 · `xia-ca-me` · Xỉa cá mè (đồng dao)
- Lời hiện tại: Xỉa cá mè / Đè cá chép / Chân nào đẹp / Đi buôn men / Chân nào đen
- Chỗ ngờ: phần sau "Chân nào đen" không chắc nên bài dừng ở 5 câu; câu cuối có thể chưa trọn ý cho trò chơi (cần câu kết để loại chân).
- Dị bản: nhiều nơi đọc tiếp vài câu sau "Chân nào đen", mỗi nơi một khác; cần nguồn in để chọn câu kết.

### Bài 12 · `ong-giang-ong-giang` · Ông giẳng ông giăng (đồng dao)
- Lời hiện tại (6 câu đầu): Ông giẳng ông giăng / Xuống chơi với tôi / Có bầu có bạn / Có ván cơm xôi / Có nồi cơm nếp / Có nệp bánh chưng
- Chỗ ngờ: chữ "nệp" và nghĩa đang giải trong thẻ từ ("một dãy, một chồng bánh xếp vào nhau"; tiếng Anh "a row or stack of cakes").
- Cần đối chiếu: chữ đúng là "nệp" hay chữ khác, nghĩa theo từ điển phương ngữ; bản đủ dài hơn và mỗi nơi đọc tiếp khác (một số bản có câu nhắc "hũ rượu", nếu dùng thêm câu thì xem có hợp với người học nhỏ không).

### Bài 13 · `ve-chim` · Vè chim (vè)
- Lời hiện tại (16 câu đầu): Hay chạy lon xon / Là gà mới nở / Vừa đi vừa nhảy / Là em sáo xinh / Hay nói linh tinh / Là con liếu điếu / Hay nghịch hay tếu / Là cậu chìa vôi / Hay chao đớp mồi / Là chim chèo bẻo / Tính hay mách lẻo / Thím khách trước nhà / Hay nhặt lân la / Là bà chim sẻ / Có tình có nghĩa / Là mẹ chim sâu
- Chỗ ngờ: câu "Thím khách trước nhà"; tên tiếng Anh của "liếu điếu" trong phần giải thích.
- Cần đối chiếu: bản trong sách Tiếng Việt lớp 2 (bản quen thuộc nhất); bài đủ còn các câu về cô tu hú và bác cú mèo. Tên loài chim tiếng Anh nên đối chiếu tài liệu chim Việt Nam.

### Bài 16 · `ve-loai-vat` · Con kiến mà leo cành đa (đồng dao; thay bài cũ từ 03-12-2026)
- Lý do thay: bài cũ “Bao giờ cho đến tháng ba” (vè nói ngược) có câu “Con gà, be rượu nuốt người lao đao” nhắc tới rượu; CVCEC quyết thay bằng bài hợp trẻ em. Giữ mã `ve-loai-vat` và khoá `hatca:ve-loai-vat` (sao cũ còn nguyên).
- Lời hiện tại: Con kiến mà leo cành đa / Leo phải cành cụt, leo ra leo vào / Con kiến mà leo cành đào / Leo phải cành cụt, leo vào leo ra
- Chỗ cần đối chiếu: lời viết theo trí nhớ. Kiểm thứ tự hai cặp câu (cành đa trước hay cành đào trước); câu 2 là “leo ra leo vào” và câu 4 là “leo vào leo ra” hay ngược lại; có bản in nào thêm các cặp câu khác cùng khuôn không.
- Nguồn gợi ý: các tuyển tập đồng dao, ca dao Việt Nam đã xuất bản; sách, tranh truyện đồng dao cho trẻ mầm non, tiểu học (bài thường được dạy ở mầm non).
- Âm thanh: `amThanh: false` (nút Nghe tạm đọc lời bằng giọng máy qua `TTV.phat`, không phát tệp cũ). Ngày 07-12-2026 đã xoá 11 tệp giọng của bài cũ trong `audio/ve-loai-vat/` (và các dòng của chúng trong `giong-ai/kiem-tra.tsv`); `giong-ai/can-doc.tsv` và `AM-THANH.md` đã theo lời mới (5 tệp: cau-01…04, ca-bai). Lần chạy sau của robot giọng AI sẽ tạo 5 tệp này và `tools/gan_giong.py` tự bật `amThanh: true` khi đủ tệp.
- Phần Cùng chơi “Kiến leo cành” là hoạt động soạn theo bài, không phải trò chơi dân gian cố định.

### Bài 18 · `ly-cay-bong` · Ru em – hát ru xứ Huế (thay "Lý cây bông")
- Lời hiện tại (4 câu đầu): Ru em em ngủ cho muồi / Để mẹ đi chợ mua vôi ăn trầu / Mua vôi chợ Quán chợ Cầu / Mua cau Nam Phổ mua trầu chợ Dinh
- Chỗ ngờ: câu 1 chọn "ngủ cho muồi".
- Dị bản hay gặp (cần đối chiếu): "Ru em em théc cho muồi" (tiếng Huế); bản đủ còn kể thêm các chợ khác.

### Bài 19 · `trong-com` · Trống cơm (dân ca Bắc Bộ)
- Sửa 28-12-2026 (chị Trang báo sai lời; đối chiếu dotchuoinon.com và t-van.net, cùng một bản): Tình bằng có cái trống cơm / Khen ai khéo vỗ, ố mấy bông mà nên bông / Một đàn tang tình con xít / Ố mấy lội, lội, lội sông / Ố mấy đi tìm, em nhớ thương ai / Đôi con mắt ố mấy lim dim / Một bầy tang tình con nhện / Ô ố ô ô mấy giăng tơ / Giăng tơ ô mấy đi tìm, em nhớ thương ai / Duyên nợ khách tang bồng. Bỏ lời cũ (câu 4–6 không đúng bản phổ biến).
- Chỗ ngờ: câu 4–6 và tiếng đệm "ố mấy" hay "ấy mấy"; thứ tự câu lặp.
- Cần đối chiếu: bản ký âm dân ca quan họ / đồng bằng Bắc Bộ đã in; bài đủ còn các lời khác.

### Bài 20 · `co-la` · Cò lả (dân ca Bắc Bộ)
- Lời hiện tại: Con cò cò bay lả lả bay la / Bay qua cửa phủ, bay về Đồng Đăng / Tình tính tang, tang tính tình / Dặn rằng, ơ người ơi / Người có nhớ ta chăng?
- Chỗ ngờ (chưa chắc nhất trong cả góc): câu "Bay qua cửa phủ, bay về Đồng Đăng" khi hát (có lặp "bay qua, bay qua…" không) và hai câu cuối "Dặn rằng, ơ người ơi / Người có nhớ ta chăng?".
- Dị bản hay gặp (cần đối chiếu): câu ca dao gốc "Con cò bay lả bay la / Bay qua cửa phủ bay về Đồng Đăng"; khi hát có lặp từ, có bản kết "Rằng có nhớ ta chăng". Cần bản ký âm đã in.

### Bài 21 · `ly-con-sao` · Cái ngủ mày ngủ cho lâu (hát ru Bắc Bộ; thay "Lý con sáo")
- Lời hiện tại: Cái ngủ mày ngủ cho lâu / Mẹ mày đi cấy đồng sâu chưa về / Bắt được con trắm con trê / Cầm cổ lôi về cho cái ngủ ăn
- Chỗ ngờ: "Cầm cổ lôi về"; "con trắm con trê".
- Dị bản hay gặp (cần đối chiếu): "Túm cổ lôi về…", "Bắt được con giếc con trê" (hoặc "con diếc").

### Bài 22 · `ly-ngua-o` · Lý ngựa ô (dân ca Nam Bộ)
- Lời hiện tại: Khớp con ngựa ngựa ô / Ngựa ô anh khớp / Khớp cái kiệu vàng / Anh tra khớp bạc / Lục lạc đồng đen / Búp sen lá dặm / Dây cương nhuộm thắm / Cán roi anh bịt vàng / Anh đưa nàng / Anh đưa nàng về dinh
- Chỗ ngờ: thứ tự các câu; chữ "dặm" trong "Búp sen lá dặm" (có thể là "giặm" hay chữ khác).
- Cần đối chiếu: bản ký âm Lý ngựa ô Nam Bộ đã in (miền Trung có điệu Lý ngựa ô riêng, lời khác).

### Bài 23 · `ru-con` · Ru con – "Con cò mà đi ăn đêm" (hát ru Bắc Bộ)
- Lời hiện tại: Con cò mà đi ăn đêm / Đậu phải cành mềm lộn cổ xuống ao / Ông ơi ông vớt tôi nao / Tôi có lòng nào ông hãy xáo măng / Có xáo thì xáo nước trong / Đừng xáo nước đục đau lòng cò con
- Chỗ ngờ: "Ông ơi ông vớt tôi nao" hay "vào".
- Dị bản hay gặp (cần đối chiếu): "Ông ơi ông vớt tôi vào"; khi ru có thêm "à ơi", "ạ ời".

## 11 bài mở từ trước (không qua đợt khoá)

dung-dang-dung-de, keo-cua-lua-xe, nu-na-nu-nong, tap-tam-vong, lon-cau-vong, con-voi-con-voi, ba-cong-di-cho, ve-ca, ve-trai-cay, bac-kim-thang, vi-dau.

Cùng 13 bài trên, cả 24 bài đều `"san-sang"`. Nếu sau này thấy chỗ ngờ ở bài nào thì chuyển bài đó sang "cho-soat-loi" và ghi vào tệp này.
