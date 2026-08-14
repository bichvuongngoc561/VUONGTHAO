import * as XLSX from 'xlsx';
import { QuizHistoryItem, QuizResult } from '../types';
import { getGradeClassification } from '../components/CertificateOfAchievement';

/**
 * Format seconds to mm:ss string
 */
function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

/**
 * Clean string for filenames
 */
function sanitizeFilename(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9_-]/g, '_');
}

/**
 * Export all test histories to an Excel file with multiple detailed sheets
 */
export function exportAllHistoryToExcel(historyList: QuizHistoryItem[], customFilename?: string) {
  if (!historyList || historyList.length === 0) {
    alert('Chưa có dữ liệu lịch sử làm bài để xuất Excel.');
    return;
  }

  const wb = XLSX.utils.book_new();

  // =========================================================================
  // SHEET 1: BẢNG TỔNG HỢP KẾT QUẢ CỦA HỌC SINH
  // =========================================================================
  const summaryRows: any[] = [];
  summaryRows.push([
    'BẢNG TỔNG HỢP KẾT QUẢ KHẢO SÁT & LUYỆN THI HÓA HỌC 10 - KẾT NỐI TRI THỨC',
    '', '', '', '', '', '', '', '', '', '', '', '', ''
  ]);
  summaryRows.push([
    `Hệ thống Gia sư Hóa học 10 • Tác giả: ThS. Vương Thảo • Thời điểm xuất: ${new Date().toLocaleString('vi-VN')}`,
    '', '', '', '', '', '', '', '', '', '', '', '', ''
  ]);
  summaryRows.push([]); // blank row

  // Header Row
  summaryRows.push([
    'STT',
    'Mã Bài Thi',
    'Thời Gian Nộp',
    'Họ Và Tên Học Sinh',
    'Lớp Học',
    'Bài Khảo Sát / Chuyên Đề',
    'Mức Độ Nhận Thức',
    'Tổng Số Câu',
    'Số Câu Đúng',
    'Tỉ Lệ Đúng (%)',
    'Điểm Số (Hệ 10)',
    'Xếp Loại Học Lực',
    'Thời Gian Làm Bài',
    'Đánh Giá / Lời Nhận Xét'
  ]);

  historyList.forEach((item, idx) => {
    const gradeMeta = getGradeClassification(item.score10);
    const accuracy = Math.round((item.correctAnswers / item.totalQuestions) * 100);

    summaryRows.push([
      idx + 1,
      item.id || `TEST-${idx + 1}`,
      item.completedAt,
      item.studentName,
      item.className,
      item.lessonTitle,
      item.difficultyTitle,
      item.totalQuestions,
      item.correctAnswers,
      `${accuracy}%`,
      item.score10,
      gradeMeta.rank,
      formatTime(item.timeSpentSeconds),
      gradeMeta.motivationQuote
    ]);
  });

  const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);

  // Set column widths
  wsSummary['!cols'] = [
    { wch: 6 },  // STT
    { wch: 18 }, // Mã Bài Thi
    { wch: 20 }, // Thời Gian Nộp
    { wch: 25 }, // Họ Và Tên
    { wch: 12 }, // Lớp
    { wch: 32 }, // Bài Khảo Sát
    { wch: 22 }, // Mức Độ
    { wch: 12 }, // Tổng Số Câu
    { wch: 12 }, // Số Câu Đúng
    { wch: 14 }, // Tỉ Lệ Đúng
    { wch: 14 }, // Điểm Số
    { wch: 15 }, // Xếp Loại
    { wch: 16 }, // Thời Gian Làm
    { wch: 50 }, // Nhận Xét
  ];

  XLSX.utils.book_append_sheet(wb, wsSummary, 'Bang_Tong_Hop_Diem');

  // =========================================================================
  // SHEET 2: CHI TIẾT BÀI LÀM TỪNG CÂU HỎI
  // =========================================================================
  const detailRows: any[] = [];
  detailRows.push([
    'BẢNG CHI TIẾT TỪNG CÂU HỎI TRONG CÁC BÀI LÀM CỦA HỌC SINH',
    '', '', '', '', '', '', '', '', '', '', ''
  ]);
  detailRows.push([
    'STT',
    'Mã Bài Thi',
    'Họ Tên Học Sinh',
    'Lớp',
    'Câu Số',
    'Mức Độ',
    'Nội Dung Câu Hỏi',
    'Đáp Án Học Sinh Chọn',
    'Đáp Án Đúng Chuẩn',
    'Kết Quả',
    'Bài Học',
    'Giải Thích Chi Tiết'
  ]);

  let detailCounter = 1;
  historyList.forEach((item) => {
    item.questions.forEach((q, qIndex) => {
      const userSelectedIdx = item.userAnswers[q.id];
      const isAnswered = userSelectedIdx !== undefined;
      const isCorrect = isAnswered && userSelectedIdx === q.correctIndex;
      
      const optionLetters = ['A', 'B', 'C', 'D'];
      const userChoiceStr = isAnswered 
        ? `${optionLetters[userSelectedIdx] || ''}. ${q.options[userSelectedIdx] || ''}` 
        : 'Chưa trả lời';
      
      const correctChoiceStr = `${optionLetters[q.correctIndex] || ''}. ${q.options[q.correctIndex] || ''}`;

      detailRows.push([
        detailCounter++,
        item.id || 'TEST',
        item.studentName,
        item.className,
        `Câu ${qIndex + 1}`,
        q.difficulty,
        q.question,
        userChoiceStr,
        correctChoiceStr,
        isCorrect ? 'ĐÚNG (1.0đ)' : 'SAI (0.0đ)',
        q.lessonName,
        q.explanation
      ]);
    });
  });

  const wsDetails = XLSX.utils.aoa_to_sheet(detailRows);
  wsDetails['!cols'] = [
    { wch: 6 },  // STT
    { wch: 18 }, // Mã Bài Thi
    { wch: 22 }, // Họ Tên
    { wch: 10 }, // Lớp
    { wch: 10 }, // Câu Số
    { wch: 14 }, // Mức Độ
    { wch: 45 }, // Câu Hỏi
    { wch: 30 }, // Đáp Án Chọn
    { wch: 30 }, // Đáp Án Đúng
    { wch: 14 }, // Kết Quả
    { wch: 25 }, // Bài Học
    { wch: 50 }, // Giải Thích
  ];

  XLSX.utils.book_append_sheet(wb, wsDetails, 'Chi_Tiet_Tung_Cau');

  // =========================================================================
  // SHEET 3: BÁO CÁO THỐNG KÊ NĂNG LỰC
  // =========================================================================
  const totalSubmissions = historyList.length;
  const avgScore = totalSubmissions > 0 
    ? Number((historyList.reduce((acc, cur) => acc + cur.score10, 0) / totalSubmissions).toFixed(2))
    : 0;
  const maxScore = totalSubmissions > 0 ? Math.max(...historyList.map(h => h.score10)) : 0;
  const minScore = totalSubmissions > 0 ? Math.min(...historyList.map(h => h.score10)) : 0;

  const countXuatSac = historyList.filter(h => h.score10 >= 9.0).length;
  const countTot = historyList.filter(h => h.score10 >= 8.0 && h.score10 < 9.0).length;
  const countKha = historyList.filter(h => h.score10 >= 6.5 && h.score10 < 8.0).length;
  const countDat = historyList.filter(h => h.score10 >= 5.0 && h.score10 < 6.5).length;
  const countChuaDat = historyList.filter(h => h.score10 < 5.0).length;

  const statsRows: any[] = [
    ['BÁO CÁO THỐNG KÊ TỔNG QUAN NĂNG LỰC HỌC SINH', ''],
    ['Chuyên đề: Cấu tạo nguyên tử - Hóa học 10 (KNTT)', ''],
    ['Tác giả biên soạn: ThS. Vương Thảo', ''],
    [],
    ['CHỈ SỐ THỐNG KÊ', 'GIÁ TRỊ'],
    ['Tổng số bài làm / lượt khảo sát:', totalSubmissions],
    ['Điểm số trung bình toàn hệ thống:', `${avgScore} / 10.0`],
    ['Điểm số cao nhất đạt được:', `${maxScore} / 10.0`],
    ['Điểm số thấp nhất:', `${minScore} / 10.0`],
    [],
    ['PHÂN BỐ XẾP LOẠI HỌC LỰC', 'SỐ LƯỢNG', 'TỶ LỆ (%)', 'QUY CHUẨN ĐIỂM'],
    ['Hạng Xuất Sắc', countXuatSac, `${Math.round((countXuatSac / totalSubmissions) * 100)}%`, 'Từ 9.0 trở lên'],
    ['Hạng Tốt', countTot, `${Math.round((countTot / totalSubmissions) * 100)}%`, 'Từ 8.0 – 8.9 điểm'],
    ['Hạng Khá', countKha, `${Math.round((countKha / totalSubmissions) * 100)}%`, 'Từ 6.5 – 7.9 điểm'],
    ['Hạng Đạt', countDat, `${Math.round((countDat / totalSubmissions) * 100)}%`, 'Từ 5.0 – 6.4 điểm'],
    ['Chưa Đạt', countChuaDat, `${Math.round((countChuaDat / totalSubmissions) * 100)}%`, 'Dưới 5.0 điểm']
  ];

  const wsStats = XLSX.utils.aoa_to_sheet(statsRows);
  wsStats['!cols'] = [
    { wch: 35 },
    { wch: 20 },
    { wch: 15 },
    { wch: 20 }
  ];

  XLSX.utils.book_append_sheet(wb, wsStats, 'Bao_Cao_Thong_Ke');

  // Trigger File Download
  const filename = customFilename || `Bang_Diem_Hoa_Hoc_10_${new Date().toISOString().slice(0, 10)}.xlsx`;
  XLSX.writeFile(wb, filename);
}

/**
 * Export single quiz result to Excel
 */
export function exportSingleQuizToExcel(result: QuizResult) {
  const singleHistoryItem: QuizHistoryItem = {
    ...result,
    id: result.id || `TEST-${Date.now().toString().slice(-6)}`
  };

  const studentClean = sanitizeFilename(result.studentName || 'HocSinh');
  const classClean = sanitizeFilename(result.className || '10');
  const filename = `Bai_Lam_Hoa10_${studentClean}_${classClean}_${result.score10}Diem.xlsx`;

  exportAllHistoryToExcel([singleHistoryItem], filename);
}
