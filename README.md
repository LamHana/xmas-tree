# 🎄 Xmas Tree

Cây thông Noel 3D bằng hạt sáng (Three.js), điều khiển bằng cử chỉ tay qua webcam (MediaPipe Hand Landmarker). Có nhạc nền, ảnh kỷ niệm treo quanh cây, mô hình 3D, pháo hoa, cáp treo và đoạn kết với lời chúc chạy chữ.

Đây là **trang tĩnh thuần** (một file `index.html` + thư mục `assets/`): không cần server, không cần cài đặt, không build.

> Webcam chỉ dùng để nhận diện tay **ngay trên máy người xem**. Không có hình ảnh nào được gửi đi đâu.

---

## 🚀 Chạy thử trên máy

Trình duyệt chỉ cho mở webcam trên `https://` hoặc `localhost`, nên đừng mở file bằng cách nhấp đúp `index.html` (`file://`). Hãy chạy một server tĩnh bất kỳ trong thư mục dự án:

```powershell
npx serve .
```

hoặc

```powershell
python -m http.server 8000
```

Rồi mở địa chỉ được in ra (ví dụ `http://localhost:3000` hoặc `http://localhost:8000`) và **cho phép quyền camera**.

## 🌐 Đưa lên mạng (GitHub Pages)

1. Vào repo trên GitHub → **Settings** → **Pages**.
2. Mục **Source** chọn `Deploy from a branch`, branch `main`, thư mục `/ (root)` → **Save**.
3. Chờ 1–2 phút, trang sẽ có ở `https://<tên-github>.github.io/xmas-tree/`.

Cũng có thể kéo thả cả thư mục lên Netlify / Vercel / Cloudflare Pages: đều là trang tĩnh nên không cần cấu hình gì.

---

## ✋ Hướng dẫn sử dụng

Đưa tay vào trước webcam (khung xem trước webcam ở góc màn hình). Nhạc tự bật khi phát hiện tay lần đầu. Ở góc trên bên phải: nút ♫ để bật/tắt nhạc, nút ⚙ để mở [Settings](#️-settings-ngay-trên-web).

| Cử chỉ | Tác dụng |
|---|---|
| Di chuyển tay | Xoay góc nhìn cây |
| ✋ Xòe cả bàn tay | Các hạt và ảnh **bung tung ra** khắp không gian |
| Thả lỏng tay hoặc rút tay khỏi khung hình | Các hạt thu về lại thành **cây thông** |
| 🤏 Chụm ngón cái + ngón trỏ | **Phóng to một tấm ảnh** ngẫu nhiên; thả ra để quay lại |
| ✌️ Giơ chữ V (khi cây đang đứng yên) | Chuyển sang **chế độ lễ hội**: nền xanh dương, pháo hoa, cáp treo |
| ✊ Nắm tay (trong chế độ lễ hội) | Vào **đoạn kết**: hiệu ứng băng tuyết và lời chúc chạy chữ |
| ☝️ Giơ một ngón trỏ (trong đoạn kết) | Hạt sáng biến thành hình ảnh `nick.png` |

Phím tắt: nhấn **N** để kích hoạt ngay hiệu ứng hình `nick.png` (tiện để thử).

Mẹo: đứng ở chỗ đủ sáng, để cả bàn tay lọt vào khung hình, một tay là đủ.

---

## ⚙️ Settings ngay trên web

Bấm nút **⚙** ở góc trên bên phải (cạnh nút nhạc) để mở bảng Settings:

| Mục | Ghi chú |
|---|---|
| **Tên người nhận** | Hiện ở dòng phụ dưới tiêu đề: `To <tên> — Merry Christmas`. Để trống thì chỉ còn `Merry Christmas`. |
| **Lời chúc** | Chữ chạy từng ký tự ở đoạn kết. |
| **Chữ ký** | Hiện dưới lời chúc khi chạy chữ xong. |
| **Màu lá** | Thấy màu đổi ngay khi kéo; nút *Màu mặc định* đưa về màu xanh ban đầu. |
| **Ảnh** | *+ Thêm ảnh* (chọn được nhiều ảnh, hỗ trợ cả `.gif` động), bấm **×** trên ảnh để bỏ, *Xoá hết ảnh* để quay về ảnh mặc định. |
| **Nhạc nền** | *Chọn file nhạc* (mp3, m4a, ogg…) hoặc *Nhạc mặc định*. |

Bấm **Lưu** để áp dụng. **Đóng** (hoặc phím Esc) thì bỏ qua thay đổi chưa lưu. **Khôi phục mặc định** xoá mọi thứ đã chỉnh.

**Lưu ở đâu?** Mọi thứ được lưu **trong trình duyệt đang dùng** (chữ và màu ở `localStorage`, ảnh và nhạc ở `IndexedDB`). Không có gì được tải lên server. Mở trên máy hoặc trình duyệt khác sẽ thấy cài đặt mặc định.

**Gửi cho người khác:**

- Nút **Copy link** tạo link có sẵn tên, lời chúc, chữ ký và màu lá, ví dụ
  `https://<tên-github>.github.io/xmas-tree/?to=Lan&wish=Merry%20Christmas&sig=%E2%80%94%20Bao&leaf=ff3366`.
  Người mở link sẽ thấy đúng các chữ đó.
- **Ảnh và nhạc tự chọn không đi theo link.** Muốn người nhận thấy ảnh và nhạc của bạn, hãy đưa file vào repo như phần dưới đây.

---

## 🎨 Thay asset mặc định trong code

Asset nằm trong thư mục `assets/`. Đường dẫn được khai báo ở đầu phần `<script type="module">` trong `index.html` (tìm `1. Resource config`):

```js
const DEFAULT_RESOURCES = {
  music: "./assets/song1_yihuik.mp3",
  model: "./assets/longcat2.glb",
  photos: [],
};

const NICK_JUDY_IMAGE = "./assets/nick.png";
```

Mô hình 3D (`longcat2.glb`) và hình đoạn kết (`nick.png`) là cố định, không chỉnh trong Settings.

### 🖼️ Ảnh mặc định

Repo hiện **chưa có ảnh nào**. Để thêm ảnh mặc định (ai mở trang cũng thấy):

1. Chép ảnh vào `assets/`, ví dụ `assets/1.jpg`, `assets/2.jpg`…
2. Khai báo chúng trong `photos`:

   ```js
   photos: [
     "./assets/1.jpg",
     "./assets/2.jpg",
     "./assets/3.gif",
   ],
   ```

3. Commit và push.

Lưu ý:

- Hỗ trợ `.jpg`, `.png`, `.webp` và `.gif` động.
- Nên nén ảnh về cạnh dài khoảng 1000–1500px (dưới ~500 KB/ảnh) để tải nhanh trên điện thoại.
- Repo public thì ai cũng xem được ảnh trong `assets/`. Ảnh riêng tư thì chỉ nên thêm qua Settings.
- Ảnh chọn trong Settings sẽ **thay** danh sách mặc định trên trình duyệt đó. Bấm *Xoá hết ảnh* để quay lại ảnh mặc định.

### 🎵 Nhạc mặc định

- Chép file `.mp3` vào `assets/` rồi sửa dòng `music`.
- Có sẵn 3 bài: `song1_yihuik.mp3`, `song2_yixun.mp3`, `song3.MP3`. Tên file phân biệt hoa/thường khi đưa lên mạng.
- Đặt `music: ""` nếu không muốn có nhạc.

### 💌 Chữ mặc định

Giá trị mặc định của tên người nhận, lời chúc, chữ ký và màu lá nằm trong `DEFAULT_SETTINGS` (tìm `Settings (lưu trong trình duyệt)` trong `index.html`):

```js
const DEFAULT_SETTINGS = {
  recipient: "You",
  wish: "Wishing you a warm and joyful Christmas.",
  signature: "— With love",
  leafColor: "#20c268",
};
```

Tiêu đề lớn `MERRY CHRISTMAS` nằm ở thẻ `<h1>`, tên tab trình duyệt ở thẻ `<title>`.

### 🎨 Màu khác và số lượng hạt

Đối tượng `CONFIG` ngay dưới phần resource config:

- `colors`: màu ruy băng, quả châu, tuyết… (mã hex dạng `0xRRGGBB`). Màu lá lấy từ Settings.
- `particles`: số hạt lá, quả châu, tuyết… (có sẵn giá trị nhỏ hơn cho điện thoại). Giảm các số này nếu máy chạy giật.

Sau khi sửa, tải lại trang bằng Ctrl+F5 để bỏ cache.

---

## 📁 Cấu trúc

```
├── index.html     # toàn bộ code: giao diện, hiệu ứng 3D, nhận diện tay
└── assets/        # nhạc, mô hình 3D, nick.png (+ ảnh mặc định nếu bạn thêm)
```

Thư viện (Three.js, MediaPipe, gifuct-js) được tải từ CDN qua `importmap`, nên cần có mạng khi mở trang.
