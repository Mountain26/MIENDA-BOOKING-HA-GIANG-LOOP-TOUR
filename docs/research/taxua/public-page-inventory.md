# Public navigation and sitemap inventory

Research date: 2026-12-11T00:57:27.656Z.

## Coverage and rate-limit limitation

The public sitemap index exposed five groups: main pages, homestays, services, articles, and destinations. An in-memory sweep reported **1,298 safe URLs**, including English, Chinese, and Korean variants. That count is discovery only: the full URL list was not saved before the HTTP sweep was interrupted on the browser's Cloudflare rate-limit notice. Do not describe this as a completed inspection of 1,298 pages. No additional source requests were made when this artifact was finalized offline.

The interrupted HTTP sweeps emitted progress at 230 and 140 pages respectively, but their title/H1/status records were not persisted. These numbers are **not verified coverage counts** and may overlap. Exact retained browser coverage is listed below.

The saved browser research contains **36 navigation screenshots**: **24 public content views**, **12 Cloudflare access-denied views**, and **18 distinct successfully rendered public navigation paths**, plus the homepage and its states captured separately. The denied views include an account landing-page attempt; no account or customer data was accessed.

## Sitemap groups

- https://taxuabooking.com/sitemap/trang-chinh.xml
- https://taxuabooking.com/sitemap/homestay.xml
- https://taxuabooking.com/sitemap/dich-vu.xml
- https://taxuabooking.com/sitemap/bai-viet.xml
- https://taxuabooking.com/sitemap/dia-diem.xml

Robots explicitly disallows admin, private API, demo, and partner-demo routes. Although the translation API is allowed by robots, this inventory did not call APIs.

## Main navigation model

- Six service destinations: combo, sleeper bus, homestay, motorcycle rental, local motorcycle driver, and taxi.
- Travel-guide menu: destination introduction, practical guide, itinerary, map, attractions, weather, restaurants, and cafés.
- About/trust menu: service commitment, booking instructions, lookup, partner tools, and feedback. Lookup/account/feedback/customer-evidence workflows are excluded.
- Vietnamese plus English, Chinese, and Korean language destinations.
- Footer repeats service, policy, guide and individual homestay links.

## Saved navigation-page coverage

| Screenshot label | Path | Type | Result |
| --- | --- | --- | --- |
| nav-00-desktop | /combo | combo booking | rendered content title retained |
| nav-0-mobile | /combo | combo booking | rendered content title retained |
| nav-01-desktop | /xe-cabin | bus booking | rendered content title retained |
| nav-1-mobile | /xe-cabin | bus booking | rendered content title retained |
| nav-02-desktop | /homestay | homestay listing | rendered content title retained |
| nav-2-mobile | /homestay | homestay listing | rendered content title retained |
| nav-03-desktop | /thue-xe-may | local transport booking | rendered content title retained |
| nav-3-mobile | /thue-xe-may | local transport booking | rendered content title retained |
| nav-04-desktop | /xe-om | local transport booking | rendered content title retained |
| nav-4-mobile | /xe-om | local transport booking | rendered content title retained |
| nav-05-desktop | /taxi | local transport booking | rendered content title retained |
| nav-5-mobile | /taxi | local transport booking | rendered content title retained |
| nav-06-desktop | /ta-xua | travel guide / directory | rendered content title retained |
| nav-07-desktop | /kinh-nghiem | travel guide / directory | rendered content title retained |
| nav-08-desktop | /lich-trinh | travel guide / directory | rendered content title retained |
| nav-09-desktop | /ban-do | travel guide / directory | Cloudflare access denied (1015 observed by browser research) |
| nav-10-desktop | /diem-den | travel guide / directory | Cloudflare access denied (1015 observed by browser research) |
| nav-11-desktop | /thoi-tiet-ta-xua | travel guide / directory | Cloudflare access denied (1015 observed by browser research) |
| nav-12-desktop | /nha-hang | travel guide / directory | Cloudflare access denied (1015 observed by browser research) |
| nav-13-desktop | /cafe | travel guide / directory | Cloudflare access denied (1015 observed by browser research) |
| nav-14-desktop | /cam-ket | policy / trust | Cloudflare access denied (1015 observed by browser research) |
| nav-15-desktop | /huong-dan | information | Cloudflare access denied (1015 observed by browser research) |
| nav-16-desktop | /en | localized | Cloudflare access denied (1015 observed by browser research) |
| nav-17-desktop | /zh | localized | Cloudflare access denied (1015 observed by browser research) |
| nav-18-desktop | /ko | localized | Cloudflare access denied (1015 observed by browser research) |
| nav-19-desktop | /tai-khoan | information | Cloudflare access denied (1015 observed by browser research) |
| nav-20-desktop | /kinh-nghiem/ta-xua-mua-nao-dep-nhat | guide detail | Cloudflare access denied (1015 observed by browser research) |
| nav-21-desktop | /kinh-nghiem/kinh-nghiem-san-may-ta-xua | guide detail | rendered content title retained |
| nav-22-desktop | /gioi-thieu | information | rendered content title retained |
| nav-23-desktop | /lien-he | information | rendered content title retained |
| nav-24-desktop | /chinh-sach-bao-mat | policy / trust | rendered content title retained |
| nav-25-desktop | /cam-ket/dieu-khoan | policy / trust | rendered content title retained |
| nav-26-desktop | /homestay/amora-homestay-ta-xua | homestay detail | rendered content title retained |
| nav-27-desktop | /homestay/a-tua-homestay-ta-xua | homestay detail | rendered content title retained |
| nav-28-desktop | /homestay/a-long-homestay-ta-xua | homestay detail | rendered content title retained |
| nav-29-desktop | /homestay/a-lau-homestay-ta-xua | homestay detail | rendered content title retained |

## Public paths observed in saved navigation

These are discovered public links, not necessarily successfully inspected destinations.

| Path | Type | Label |
| --- | --- | --- |
| / | homepage | Trang chủ |
| /ban-do | travel guide / directory | Bản đồ check-in |
| /cafe | travel guide / directory | Cafe Tà Xùa |
| /cam-ket | policy / trust | Cam kếtĐền tới 100tr nếu dịch vụ sai cam kết |
| /cam-ket/dieu-khoan | policy / trust | Điều khoản & hoàn tiền |
| /chinh-sach-bao-mat | policy / trust | Chính sách bảo mật |
| /combo | combo booking | Combo du lịch Tà Xùa |
| /diem-den | travel guide / directory | Điểm tham quan Tà Xùa |
| /diem-den/amei-hill | information | Amei Hill |
| /diem-den/cay-co-don | information | Cây cô đơn |
| /diem-den/dinh-gio | information | Đỉnh Gió |
| /diem-den/ho-mat-ngoc | information | Hồ mắt Ngọc |
| /diem-den/lan-co-don | information | Lán Cô Đơn |
| /diem-den/mom-ca-heo | information | Mỏm cá heo |
| /diem-den/nhuom-cham-ta-xua | information | Nhuộm Chàm Tà Xùa |
| /diem-den/nui-doi-thieu-nu | information | Núi đôi thiếu nữ |
| /diem-den/song-lung-khung-long | information | Sống lưng khủng long |
| /diem-den/ta-xua-farm | information | Tà Xùa Farm |
| /diem-den/thac-may-ta-xua-khen-coffee | information | Thác Mây Tà Xùa (Khèn Coffee) |
| /diem-den/thao-nguyen-ta-xua | information | Thảo nguyên Tà Xùa |
| /diem-den/thon-bua-a | information | Thôn Bụa A |
| /diem-den/tiem-tra-kien-nong-dan | information | Tiệm trà Kiên Nông Dân |
| /diem-den/tram-mam-xoi-xim-vang | information | Trạm Mâm Xôi - Xím Vàng |
| /en | localized | EnglishEN |
| /en/cam-ket/dieu-khoan | localized | EnglishEN |
| /en/chinh-sach-bao-mat | localized | EnglishEN |
| /en/combo | localized | EnglishEN |
| /en/gioi-thieu | localized | EnglishEN |
| /en/homestay | localized | EnglishEN |
| /en/homestay/a-lau-homestay-ta-xua | localized | EnglishEN |
| /en/homestay/a-long-homestay-ta-xua | localized | EnglishEN |
| /en/homestay/a-tua-homestay-ta-xua | localized | EnglishEN |
| /en/homestay/amora-homestay-ta-xua | localized | EnglishEN |
| /en/kinh-nghiem | localized | EnglishEN |
| /en/kinh-nghiem/kinh-nghiem-san-may-ta-xua | localized | EnglishEN |
| /en/lich-trinh | localized | EnglishEN |
| /en/lien-he | localized | EnglishEN |
| /en/ta-xua | localized | EnglishEN |
| /en/taxi | localized | EnglishEN |
| /en/thue-xe-may | localized | EnglishEN |
| /en/xe-cabin | localized | EnglishEN |
| /en/xe-om | localized | EnglishEN |
| /gioi-thieu | information | Giới thiệu |
| /homestay | homestay listing | Homestay & Bungalow Tà Xùa |
| /homestay/a-lau-homestay-ta-xua | homestay detail | A Lầu Homestay |
| /homestay/a-long-homestay-ta-xua | homestay detail | A Lồng Homestay |
| /homestay/a-tua-homestay-ta-xua | homestay detail | A Tủa Homestay |
| /homestay/amora-homestay-ta-xua | homestay detail | Amora homestay Tà Xùa |
| /homestay/cloud-garden-ta-xua | homestay detail | Cloud Garden |
| /homestay/fiona-retreat-ta-xua | homestay detail | Fiona Retreat |
| /homestay/lung-chung-house-ta-xua | homestay detail | Lưng Chừng House |
| /homestay/nhat-nang-house-ta-xua | homestay detail | Nhặt Nắng House |
| /homestay/omely-homestay-ta-xua | homestay detail | Omely Homestay Tà Xùa |
| /homestay/reu-homestay-ta-xua | homestay detail | Rêu Homestay |
| /homestay/ta-xua-boutique | homestay detail | Tà Xùa Boutique |
| /homestay/ta-xua-clouds-homestay | homestay detail | Tà Xùa Clouds Homestay |
| /hop-tac | information | Tiện íchPhần mềm miễn phí cho chủ dịch vụ |
| /huong-dan | information | Hướng dẫn đặt dịch vụ |
| /kinh-nghiem | travel guide / directory | Kinh nghiệm du lịch |
| /kinh-nghiem/chu-de/an-uong | guide detail | Ăn uống & đặc sản |
| /kinh-nghiem/chu-de/cam-nang | guide detail | Cẩm nang & mẹo |
| /kinh-nghiem/chu-de/di-chuyen | guide detail | Di chuyển |
| /kinh-nghiem/chu-de/diem-den | guide detail | Điểm đến & trải nghiệm |
| /kinh-nghiem/chu-de/lich-trinh | guide detail | Lịch trình & chi phí |
| /kinh-nghiem/chu-de/review-homestay | guide detail | Review homestay |
| /kinh-nghiem/chu-de/so-sanh | guide detail | So sánh điểm đến |
| /kinh-nghiem/chu-de/tu-tinh | guide detail | Đi từ các tỉnh |
| /kinh-nghiem/kinh-nghiem-san-may-ta-xua | guide detail | Tiếng Việt✓ |
| /kinh-nghiem/ta-xua-mua-nao-dep-nhat | guide detail | Tà Xùa mùa nào đẹp? |
| /ko | localized | 한국어한국어 |
| /ko/cam-ket/dieu-khoan | localized | 한국어한국어 |
| /ko/chinh-sach-bao-mat | localized | 한국어한국어 |
| /ko/combo | localized | 한국어한국어 |
| /ko/gioi-thieu | localized | 한국어한국어 |
| /ko/homestay | localized | 한국어한국어 |
| /ko/homestay/a-lau-homestay-ta-xua | localized | 한국어한국어 |
| /ko/homestay/a-long-homestay-ta-xua | localized | 한국어한국어 |
| /ko/homestay/a-tua-homestay-ta-xua | localized | 한국어한국어 |
| /ko/homestay/amora-homestay-ta-xua | localized | 한국어한국어 |
| /ko/kinh-nghiem | localized | 한국어한국어 |
| /ko/kinh-nghiem/kinh-nghiem-san-may-ta-xua | localized | 한국어한국어 |
| /ko/lich-trinh | localized | 한국어한국어 |
| /ko/lien-he | localized | 한국어한국어 |
| /ko/ta-xua | localized | 한국어한국어 |
| /ko/taxi | localized | 한국어한국어 |
| /ko/thue-xe-may | localized | 한국어한국어 |
| /ko/xe-cabin | localized | 한국어한국어 |
| /ko/xe-om | localized | 한국어한국어 |
| /lich-trinh | travel guide / directory | Lịch trình & chi phí |
| /lien-he | information | Thông tin liên hệ |
| /nha-hang | travel guide / directory | Nhà hàng Tà Xùa |
| /ta-xua | travel guide / directory | Tà Xùa ở đâu? |
| /taxi | local transport booking | Taxi Tà Xùa |
| /thoi-tiet-ta-xua | travel guide / directory | Thời tiết Tà Xùa |
| /thue-xe-may | local transport booking | Thuê xe máy Tà Xùa |
| /xe-cabin | bus booking | Xe cabin đi Tà Xùa |
| /xe-om | local transport booking | Xe ôm Tà Xùa |
| /zh | localized | 中文中文 |
| /zh/cam-ket/dieu-khoan | localized | 中文中文 |
| /zh/chinh-sach-bao-mat | localized | 中文中文 |
| /zh/combo | localized | 中文中文 |
| /zh/gioi-thieu | localized | 中文中文 |
| /zh/homestay | localized | 中文中文 |
| /zh/homestay/a-lau-homestay-ta-xua | localized | 中文中文 |
| /zh/homestay/a-long-homestay-ta-xua | localized | 中文中文 |
| /zh/homestay/a-tua-homestay-ta-xua | localized | 中文中文 |
| /zh/homestay/amora-homestay-ta-xua | localized | 中文中文 |
| /zh/kinh-nghiem | localized | 中文中文 |
| /zh/kinh-nghiem/kinh-nghiem-san-may-ta-xua | localized | 中文中文 |
| /zh/lich-trinh | localized | 中文中文 |
| /zh/lien-he | localized | 中文中文 |
| /zh/ta-xua | localized | 中文中文 |
| /zh/taxi | localized | 中文中文 |
| /zh/thue-xe-may | localized | 中文中文 |
| /zh/xe-cabin | localized | 中文中文 |
| /zh/xe-om | localized | 中文中文 |

## Structural findings and prototype implications

The successfully rendered service routes establish distinct combo, bus, accommodation, and local-transport page types. Saved H1/navigation metadata and browser evidence support shared site navigation and service-specific search/listing experiences. Individual homestay pages were reached for four listed properties. Practical guides, destination introduction, itinerary, contact, about, privacy and service-terms pages were also rendered. The blocked map/weather/directory/language/trust routes remain unverified.

Adaptation to Ha Giang should use original destination content and service data rather than copying Tà Xùa providers. A reusable six-category booking shell can support tours, buses, homestays, motorcycle rentals, transfers and combos. Public guide, policy, and service-detail patterns can be adapted with explicit prototype status. Actual source rates or availability are not mock-production availability.

## Limits

- Not all publicly accessible pages could be inspected.
- No retained complete sitemap URL list.
- Cloudflare access-denied pages do not establish underlying content, layout, or animation.
- No booking forms submitted, no private APIs accessed, no customer records retained.
- No visual or animation behavior can be inferred from the interrupted HTTP sweep.
- Unlinked and dynamically generated public routes may exist.

Screenshots, styles and motion observations are documented in the main browser research. This inventory does not invent animation behavior or claim the source was exhaustively inspected.
