# Âm thanh của góc "Hát cùng Trâu Con"

Từ 13-12-2026 (CVCEC duyệt) cả 24 bài dùng tệp giọng tạm **VieNeu-TTS** (giọng nữ Ngọc Huyền đọc lời bài, giọng miền Bắc) do robot `giong-ai/` tạo, thay giọng AI Kore (Google Gemini) cũ; tạm dùng tới khi có giọng người thu. Các bài đặt `amThanh: true`. Trang ghi rõ “giọng AI” dưới mỗi bài. Nút 🔊 đi qua bộ mẫu (`TTV.phat({ tep, chu })`, quy tắc 7); tệp lỗi thì bộ mẫu tự đọc bằng giọng máy. Trang không gọi speechSynthesis trực tiếp.
Thay bằng bản thu người thật: chép tệp đúng tên dưới đây vào `audio/<ma-bai>/` (đè tệp AI) và xoá dòng của tệp trong `giong-ai/vieneu.tsv` (hoặc ghi vào `giong-ai/bo.txt`); robot không ghi đè tệp mà sổ chưa ghi. Phần 3 (dân ca, hát ru) vẫn cần bản hát của thầy cô.

Tổng cộng: **186 tệp** cho 24 bài.

Tệp này sinh từ dữ liệu bằng `node tools/tao-am-thanh.js`; sửa lời bài thì chạy lại.

## Tên tệp (MP3, mỗi tệp dưới 25 MB)

| Tệp | Nội dung |
|---|---|
| `audio/<ma-bai>/ca-bai.mp3` | Cả bài, đọc hoặc hát liền một lượt |
| `audio/<ma-bai>/cau-01.mp3` … `cau-NN.mp3` | Từng câu, đánh số từ 01 theo thứ tự trong `loi` |

## Giọng nào cho phần nào
- **Đồng dao, vè (Phần 1, 2):** đọc theo nhịp, mỗi tiếng một phách. Tốt nhất là thầy cô đọc thật; chưa có thì dùng giọng tạm VieNeu-TTS (Ngọc Huyền) và ghi chú là giọng AI (trang đã ghi).
- **Dân ca, hát ru (Phần 3):** cần giọng hát thật (thầy cô hoặc cộng tác viên của trường hát). Trong lúc chờ, lời bài được đọc bằng giọng AI VieNeu (trang ghi rõ); giọng AI chỉ đọc, không hát đúng làn điệu. Khi hát, thêm tiếng đệm (ơ, à ơi, ầu ơ…) theo làn điệu; tệp từng câu chỉ cần câu hát chính.
- Không lấy bản thu của người khác (YouTube, CD, ca sĩ…): bản thu và phần trình diễn có quyền riêng, kể cả khi lời bài là dân gian.
- Lời đánh dấu “cần soát” trong README (mục Lời bài cần CVCEC soát) nên được soát trước khi thu.

## Phần 1 – Đồng dao

### Bài 1 – Dung dăng dung dẻ (`audio/dung-dang-dung-de/`): 11 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Dung dăng dung dẻ |
| cau-02.mp3 | Dắt trẻ đi chơi |
| cau-03.mp3 | Đến cửa nhà trời |
| cau-04.mp3 | Lạy cậu lạy mợ |
| cau-05.mp3 | Cho cháu về quê |
| cau-06.mp3 | Cho dê đi học |
| cau-07.mp3 | Cho cóc ở nhà |
| cau-08.mp3 | Cho gà bới bếp |
| cau-09.mp3 | Xì xà xì xụp |
| cau-10.mp3 | Ngồi thụp xuống đây |

### Bài 2 – Chi chi chành chành (`audio/chi-chi-chanh-chanh/`): 7 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Chi chi chành chành |
| cau-02.mp3 | Cái đanh thổi lửa |
| cau-03.mp3 | Con ngựa chết trương |
| cau-04.mp3 | Ba vương ngũ đế |
| cau-05.mp3 | Chấp chế đi tìm |
| cau-06.mp3 | Ù à ù ập |

### Bài 3 – Kéo cưa lừa xẻ (`audio/keo-cua-lua-xe/`): 6 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Kéo cưa lừa xẻ |
| cau-02.mp3 | Ông thợ nào khoẻ |
| cau-03.mp3 | Về ăn cơm vua |
| cau-04.mp3 | Ông thợ nào thua |
| cau-05.mp3 | Về bú tí mẹ |

### Bài 4 – Nu na nu nống (`audio/nu-na-nu-nong/`): 11 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Nu na nu nống |
| cau-02.mp3 | Cái cống nằm trong |
| cau-03.mp3 | Cái ong nằm ngoài |
| cau-04.mp3 | Củ khoai chấm mật |
| cau-05.mp3 | Phật ngồi phật khóc |
| cau-06.mp3 | Con cóc nhảy ra |
| cau-07.mp3 | Con gà ú ụ |
| cau-08.mp3 | Nhà mụ thổi xôi |
| cau-09.mp3 | Nhà tôi nấu chè |
| cau-10.mp3 | Tay xoè chân rụt |

### Bài 5 – Tập tầm vông (`audio/tap-tam-vong/`): 7 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Tập tầm vông |
| cau-02.mp3 | Tay không tay có |
| cau-03.mp3 | Tập tầm vó |
| cau-04.mp3 | Tay có tay không |
| cau-05.mp3 | Tay nào có |
| cau-06.mp3 | Tay nào không? |

### Bài 6 – Rồng rắn lên mây (`audio/rong-ran-len-may/`): 6 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Rồng rắn lên mây |
| cau-02.mp3 | Có cây lúc lắc |
| cau-03.mp3 | Có nhà điểm binh |
| cau-04.mp3 | Hỏi thăm thầy thuốc |
| cau-05.mp3 | Có nhà hay không? |

### Bài 7 – Thả đỉa ba ba (`audio/tha-dia-ba-ba/`): 11 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Thả đỉa ba ba |
| cau-02.mp3 | Chớ bắt đàn bà |
| cau-03.mp3 | Phải tội đàn ông |
| cau-04.mp3 | Cơm trắng như bông |
| cau-05.mp3 | Gạo tiền như nước |
| cau-06.mp3 | Đổ mắm đổ muối |
| cau-07.mp3 | Đổ chuối hạt tiêu |
| cau-08.mp3 | Đổ niêu nước chè |
| cau-09.mp3 | Đổ phải nhà nào |
| cau-10.mp3 | Nhà ấy phải chịu |

### Bài 8 – Lộn cầu vồng (`audio/lon-cau-vong/`): 7 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Lộn cầu vồng |
| cau-02.mp3 | Nước trong nước chảy |
| cau-03.mp3 | Có cô mười bảy |
| cau-04.mp3 | Có chị mười ba |
| cau-05.mp3 | Hai chị em ta |
| cau-06.mp3 | Ra lộn cầu vồng |

### Bài 9 – Xỉa cá mè (`audio/xia-ca-me/`): 7 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Xỉa cá mè |
| cau-02.mp3 | Đè cá chép |
| cau-03.mp3 | Chân nào đẹp |
| cau-04.mp3 | Đi buôn men |
| cau-05.mp3 | Chân nào đen |
| cau-06.mp3 | Ở nhà nấu bếp |

### Bài 10 – Con vỏi con voi (`audio/con-voi-con-voi/`): 8 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Con vỏi con voi |
| cau-02.mp3 | Cái vòi đi trước |
| cau-03.mp3 | Hai chân trước đi trước |
| cau-04.mp3 | Hai chân sau đi sau |
| cau-05.mp3 | Còn cái đuôi thì đi sau rốt |
| cau-06.mp3 | Tôi xin kể nốt |
| cau-07.mp3 | Cái chuyện con voi |

### Bài 11 – Bà còng đi chợ trời mưa (`audio/ba-cong-di-cho/`): 7 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Bà còng đi chợ trời mưa |
| cau-02.mp3 | Cái tôm cái tép đi đưa bà còng |
| cau-03.mp3 | Đưa bà đến quãng đường cong |
| cau-04.mp3 | Đưa bà vào tận ngõ trong nhà bà |
| cau-05.mp3 | Tiền bà trong túi rơi ra |
| cau-06.mp3 | Tép tôm nhặt được trả bà mua rau |

### Bài 12 – Ông giẳng ông giăng (`audio/ong-giang-ong-giang/`): 7 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Ông giẳng ông giăng |
| cau-02.mp3 | Xuống chơi với tôi |
| cau-03.mp3 | Có bầu có bạn |
| cau-04.mp3 | Có ván cơm xôi |
| cau-05.mp3 | Có nồi cơm nếp |
| cau-06.mp3 | Có nệp bánh chưng |

## Phần 2 – Vè

### Bài 13 – Vè chim (`audio/ve-chim/`): 17 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Hay chạy lon xon |
| cau-02.mp3 | Là gà mới nở |
| cau-03.mp3 | Vừa đi vừa nhảy |
| cau-04.mp3 | Là em sáo xinh |
| cau-05.mp3 | Hay nói linh tinh |
| cau-06.mp3 | Là con liếu điếu |
| cau-07.mp3 | Hay nghịch hay tếu |
| cau-08.mp3 | Là cậu chìa vôi |
| cau-09.mp3 | Hay chao đớp mồi |
| cau-10.mp3 | Là chim chèo bẻo |
| cau-11.mp3 | Tính hay mách lẻo |
| cau-12.mp3 | Thím khách trước nhà |
| cau-13.mp3 | Hay nhặt lân la |
| cau-14.mp3 | Là bà chim sẻ |
| cau-15.mp3 | Có tình có nghĩa |
| cau-16.mp3 | Là mẹ chim sâu |

### Bài 14 – Con mèo mà trèo cây cau (`audio/ve-ca/`): 5 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Con mèo mà trèo cây cau |
| cau-02.mp3 | Hỏi thăm chú chuột đi đâu vắng nhà |
| cau-03.mp3 | Chú chuột đi chợ đường xa |
| cau-04.mp3 | Mua mắm mua muối giỗ cha chú mèo |

### Bài 15 – Lúa ngô là cô đậu nành (`audio/ve-trai-cay/`): 7 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Lúa ngô là cô đậu nành |
| cau-02.mp3 | Đậu nành là anh dưa chuột |
| cau-03.mp3 | Dưa chuột là ruột dưa gang |
| cau-04.mp3 | Dưa gang là nàng dưa hấu |
| cau-05.mp3 | Dưa hấu là cậu lúa ngô |
| cau-06.mp3 | Lúa ngô là cô đậu nành |

### Bài 16 – Con kiến mà leo cành đa (`audio/ve-loai-vat/`): 5 tệp

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Con kiến mà leo cành đa |
| cau-02.mp3 | Leo phải cành cụt, leo ra leo vào |
| cau-03.mp3 | Con kiến mà leo cành đào |
| cau-04.mp3 | Leo phải cành cụt, leo vào leo ra |

## Phần 3 – Dân ca & hát ru

### Bài 17 – Bắc kim thang (`audio/bac-kim-thang/`): 7 tệp · giọng hát, Nam Bộ

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Bắc kim thang cà lang bí rợ |
| cau-02.mp3 | Cột qua kèo là kèo qua cột |
| cau-03.mp3 | Chú bán dầu qua cầu mà té |
| cau-04.mp3 | Chú bán ếch ở lại làm chi |
| cau-05.mp3 | Con le le đánh trống thổi kèn |
| cau-06.mp3 | Con bìm bịp thổi tò tí te tò te |

### Bài 18 – Ru em (hát ru xứ Huế) (`audio/ly-cay-bong/`): 5 tệp · giọng hát, Trung Bộ

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Ru em em ngủ cho muồi |
| cau-02.mp3 | Để mẹ đi chợ mua vôi ăn trầu |
| cau-03.mp3 | Mua vôi chợ Quán chợ Cầu |
| cau-04.mp3 | Mua cau Nam Phổ mua trầu chợ Dinh |

### Bài 19 – Trống cơm (`audio/trong-com/`): 11 tệp · giọng hát, Bắc Bộ

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Tình bằng có cái trống cơm |
| cau-02.mp3 | Khen ai khéo vỗ, ố mấy bông mà nên bông |
| cau-03.mp3 | Một đàn tang tình con xít |
| cau-04.mp3 | Ố mấy lội, lội, lội sông |
| cau-05.mp3 | Ố mấy đi tìm, em nhớ thương ai |
| cau-06.mp3 | Đôi con mắt ố mấy lim dim |
| cau-07.mp3 | Một bầy tang tình con nhện |
| cau-08.mp3 | Ô ố ô ô mấy giăng tơ |
| cau-09.mp3 | Giăng tơ ô mấy đi tìm, em nhớ thương ai |
| cau-10.mp3 | Duyên nợ khách tang bồng |

### Bài 20 – Cò lả (`audio/co-la/`): 6 tệp · giọng hát, Bắc Bộ

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Con cò cò bay lả lả bay la |
| cau-02.mp3 | Bay qua cửa phủ, bay về Đồng Đăng |
| cau-03.mp3 | Tình tính tang, tang tính tình |
| cau-04.mp3 | Dặn rằng, ơ người ơi |
| cau-05.mp3 | Người có nhớ ta chăng? |

### Bài 21 – Cái ngủ mày ngủ cho lâu (`audio/ly-con-sao/`): 5 tệp · giọng hát, Bắc Bộ

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Cái ngủ mày ngủ cho lâu |
| cau-02.mp3 | Mẹ mày đi cấy đồng sâu chưa về |
| cau-03.mp3 | Bắt được con trắm con trê |
| cau-04.mp3 | Cầm cổ lôi về cho cái ngủ ăn |

### Bài 22 – Lý ngựa ô (`audio/ly-ngua-o/`): 11 tệp · giọng hát, Nam Bộ

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Khớp con ngựa ngựa ô |
| cau-02.mp3 | Ngựa ô anh khớp |
| cau-03.mp3 | Khớp cái kiệu vàng |
| cau-04.mp3 | Anh tra khớp bạc |
| cau-05.mp3 | Lục lạc đồng đen |
| cau-06.mp3 | Búp sen lá dặm |
| cau-07.mp3 | Dây cương nhuộm thắm |
| cau-08.mp3 | Cán roi anh bịt vàng |
| cau-09.mp3 | Anh đưa nàng |
| cau-10.mp3 | Anh đưa nàng về dinh |

### Bài 23 – Ru con (`audio/ru-con/`): 7 tệp · giọng hát, Bắc Bộ

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Con cò mà đi ăn đêm |
| cau-02.mp3 | Đậu phải cành mềm lộn cổ xuống ao |
| cau-03.mp3 | Ông ơi ông vớt tôi nao |
| cau-04.mp3 | Tôi có lòng nào ông hãy xáo măng |
| cau-05.mp3 | Có xáo thì xáo nước trong |
| cau-06.mp3 | Đừng xáo nước đục đau lòng cò con |

### Bài 24 – Ví dầu (`audio/vi-dau/`): 5 tệp · giọng hát, Nam Bộ

| Tệp | Lời |
|---|---|
| ca-bai.mp3 | Cả bài |
| cau-01.mp3 | Ví dầu cầu ván đóng đinh |
| cau-02.mp3 | Cầu tre lắt lẻo gập ghềnh khó đi |
| cau-03.mp3 | Khó đi mẹ dắt con đi |
| cau-04.mp3 | Con thi trường học, mẹ thi trường đời |
