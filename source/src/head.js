/*!
 * ゲストハウス&カフェONE宮古島 チャットボット v1.0（AIなし・仕込み回答のみ／多言語対応）
 * 使い方
 *   サイト：<script src="https://islandexinfo.github.io/one-chatbot/chatbot.js" defer></script>
 *   タブレット：tablet.html を開く（data-mode="tablet" で全画面表示）
 */
(function () {
  if (window.__oneChatbotLoaded) return;
  window.__oneChatbotLoaded = true;

  /* ===== 設定（色はONE公式サイトに合わせています） ===== */
  var CONF = {
    siteId: 'ONE',
    /* 利用ログの送り先（GASのウェブアプリURL）。空のときは記録しません */
    logUrl: 'https://script.google.com/macros/s/AKfycbyReR84vpFOr4DZMwuDFTW3VkSn01AjQ82pospvE0OrG1ScCpS9VC13BFqxetGWhtvayQ/exec',
    avatar: '__AVATAR__',
    tel: '0980-79-9233',
    site: 'https://onemiyakojima.jp/',
    book: 'https://onemiyakojima.rwiths.net/r-withs/tfi0010a.do',
    line: 'https://page.line.me/463susvv',
    form: 'https://onemiyakojima.jp/contact',
    insta: 'https://www.instagram.com/one__guesthouse/',
    teal: '#31b8b9',
    beige: '#f6e7d2',
    brown: '#302222',
    ink: '#333333'
  };

