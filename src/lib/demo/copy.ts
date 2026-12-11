import type { Locale } from "../travel/types";
import type { DemoIssue, DemoStatus } from "./repository";
export const choose = (locale: Locale, vi: string, en: string) =>
  locale === "vi" ? vi : en;
export function statusLabel(status: DemoStatus, locale: Locale) {
  const labels: Record<DemoStatus, [string, string]> = {
    submitted: ["Yêu cầu demo mới", "New demo request"],
    reviewing: ["Đang xem xét trong demo", "Under review in demo"],
    accepted: ["Đã chấp nhận trong demo", "Accepted in demo only"],
    declined: ["Đã từ chối trong demo", "Declined in demo"],
    cancelled: ["Đã hủy trong demo", "Cancelled in demo"],
  };
  return labels[status][locale === "vi" ? 0 : 1];
}
export function issueLabel(issue: DemoIssue | "unknown", locale: Locale) {
  const messages: Record<DemoIssue | "unknown", [string, string]> = {
    "invalid-product": [
      "Dịch vụ mẫu không còn tồn tại. Hãy chọn lại.",
      "This sample product is unavailable. Choose another.",
    ],
    "invalid-option": [
      "Hãy chọn một loại phòng, xe hoặc gói hợp lệ.",
      "Choose a valid room, vehicle or package option.",
    ],
    "invalid-date": [
      "Hãy chọn ngày bắt đầu hợp lệ từ hôm nay trở đi.",
      "Choose a valid start date from today onwards.",
    ],
    "end-date": [
      "Ngày kết thúc/ngày về phải sau ngày bắt đầu và trong vòng 30 ngày.",
      "End/return date must be after the start date and within 30 days.",
    ],
    capacity: [
      "Số lượng phải từ 1 đến 12 và không vượt sức chứa của lựa chọn.",
      "Quantity must be 1–12 and within the selected option's capacity.",
    ],
    "invalid-preset": [
      "Hãy chọn các mục dữ liệu mẫu trong danh sách.",
      "Choose one of the available demo presets.",
    ],
    "invalid-items": [
      "Yêu cầu mẫu chưa hợp lệ. Hãy kiểm tra các dịch vụ.",
      "The demo request is invalid. Check its selected services.",
    ],
    "storage-unavailable": [
      "Trình duyệt không cho phép lưu demo. Chưa lưu yêu cầu; hãy bật bộ nhớ cục bộ rồi thử lại. Không có dữ liệu nào được gửi đi.",
      "Browser storage is unavailable. Nothing was saved or sent. Enable local storage and retry.",
    ],
    "invalid-transition": [
      "Trạng thái demo đã thay đổi hoặc không thể chuyển như vậy. Hãy tải lại danh sách.",
      "This demo status cannot make that transition. Refresh the list.",
    ],
    "not-found": [
      "Không tìm thấy mã demo trong trình duyệt này.",
      "No matching demo reference exists in this browser.",
    ],
    unknown: [
      "Không thể lưu thao tác demo. Hãy thử lại.",
      "Could not save this demo action. Please retry.",
    ],
  };
  return messages[issue][locale === "vi" ? 0 : 1];
}
export function pickupLabel(id: string, locale: Locale) {
  const labels: Record<string, [string, string]> = {
    "ha-giang-center": [
      "Điểm mẫu · trung tâm Hà Giang",
      "Demo stop · Ha Giang centre",
    ],
    "hanoi-demo-stop": ["Điểm mẫu · Hà Nội", "Demo stop · Hanoi"],
    "noi-bai-demo-stop": ["Điểm mẫu · Nội Bài", "Demo stop · Noi Bai"],
    "dong-van-center": ["Điểm mẫu · Đồng Văn", "Demo stop · Dong Van"],
    "du-gia-center": ["Điểm mẫu · Du Già", "Demo stop · Du Gia"],
  };
  return labels[id]?.[locale === "vi" ? 0 : 1] ?? id;
}
