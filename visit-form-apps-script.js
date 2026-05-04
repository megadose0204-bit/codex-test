function createVisitApplicationForm() {
  var notifyEmail = Session.getActiveUser().getEmail();

  var form = FormApp.create("제1회 트리거스 ART 전시회 관람 신청");

  form.setDescription(
    [
      "제1회 트리거스 ART 전시회 관람 신청 폼입니다.",
      "",
      "전시 기간: 2026년 5월 30일 ~ 6월 5일",
      "전시 장소: 대전 아르테미 갤러리 카페",
      "",
      "관람을 원하시는 분은 아래 항목을 작성해 주세요."
    ].join("\n")
  );

  form.setConfirmationMessage(
    "관람 신청이 접수되었습니다. 전시 관람 관련 안내는 입력해주신 연락처를 기준으로 전달드릴 예정입니다."
  );

  form.setCollectEmail(true);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(true);

  form.addTextItem()
    .setTitle("성함")
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle("관람 유형")
    .setChoiceValues(["개인 관람", "동반 관람", "단체 관람"])
    .setRequired(true);

  form.addTextItem()
    .setTitle("연락처")
    .setHelpText("예: 010-1234-5678")
    .setRequired(true);

  form.addTextItem()
    .setTitle("관람 희망 날짜")
    .setHelpText("예: 5월 30일 / 6월 1일")
    .setRequired(true);

  form.addTextItem()
    .setTitle("관람 희망 시간대")
    .setHelpText("예: 오후 2시 / 오후 5시")
    .setRequired(true);

  form.addListItem()
    .setTitle("방문 인원")
    .setChoiceValues(["1명", "2명", "3명", "4명", "5명 이상"])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle("추가 문의사항")
    .setRequired(false);

  var responseSpreadsheet = SpreadsheetApp.create(
    "제1회 트리거스 ART 전시회 관람 신청 응답"
  );
  form.setDestination(FormApp.DestinationType.SPREADSHEET, responseSpreadsheet.getId());

  var linkSheet = SpreadsheetApp.create(
    "제1회 트리거스 ART 전시회 관람 신청 링크 안내"
  );
  var sheet = linkSheet.getSheets()[0];

  sheet.getRange("A1:B6").setValues([
    ["항목", "링크"],
    ["폼 응답 링크", form.getPublishedUrl()],
    ["폼 수정 링크", form.getEditUrl()],
    ["폼 ID", form.getId()],
    ["응답 스프레드시트", responseSpreadsheet.getUrl()],
    ["폼 파일", form.getEditUrl()]
  ]);

  sheet.autoResizeColumns(1, 2);

  var message = [
    "관람 신청 구글폼이 생성되었습니다.",
    "",
    "폼 응답 링크:",
    form.getPublishedUrl(),
    "",
    "폼 수정 링크:",
    form.getEditUrl(),
    "",
    "응답 스프레드시트:",
    responseSpreadsheet.getUrl(),
    "",
    "링크 안내 시트:",
    linkSheet.getUrl()
  ].join("\n");

  if (notifyEmail) {
    MailApp.sendEmail({
      to: notifyEmail,
      subject: "[트리거스 ART 전시회] 관람 신청 구글폼 생성 완료",
      body: message
    });
  }

  Logger.log(message);

  return {
    publishedUrl: form.getPublishedUrl(),
    editUrl: form.getEditUrl(),
    responseSheetUrl: responseSpreadsheet.getUrl(),
    infoSheetUrl: linkSheet.getUrl()
  };
}
