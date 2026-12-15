import { describe, expect, it } from 'vitest';
import {
  formatCurrency,
  formatNumber,
  truncateText,
  searchText,
  filterByKeyword,
  getAverageRating,
  isValidImageUrl,
} from './utils';

describe('EduLearn utility tests', () => {
  it('định dạng tiền Việt Nam', () => {
    expect(formatCurrency(199000)).toContain('199.000');
  });

  it('định dạng số theo locale Việt Nam', () => {
    expect(formatNumber(1250000)).toBe('1.250.000');
  });

  it('rút gọn văn bản dài', () => {
    expect(truncateText('EduLearn Online Course', 8)).toBe('EduLearn...');
  });

  it('giữ nguyên văn bản ngắn', () => {
    expect(truncateText('EduLearn', 20)).toBe('EduLearn');
  });

  it('chuẩn hóa văn bản tiếng Việt để tìm kiếm', () => {
    expect(searchText('Khóa Học Lập Trình')).toBe('khoa hoc lap trinh');
  });

  it('lọc danh sách theo từ khóa không phân biệt dấu', () => {
    const courses = [
      { title: 'Lập trình Web' },
      { title: 'Thiết kế giao diện' },
      { title: 'Python cơ bản' },
    ];

    const result = filterByKeyword(
      courses,
      'lap trinh',
      (course) => course.title,
    );

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Lập trình Web');
  });

  it('tính điểm đánh giá trung bình', () => {
    expect(getAverageRating([4, 5, 5, 4])).toBe(4.5);
    expect(getAverageRating([])).toBe(0);
  });

  it('kiểm tra đường dẫn hình ảnh hợp lệ', () => {
    expect(isValidImageUrl('https://example.com/image.jpg')).toBe(true);
    expect(isValidImageUrl('javascript:alert(1)')).toBe(false);
    expect(isValidImageUrl('khong-phai-url')).toBe(false);
  });
});
