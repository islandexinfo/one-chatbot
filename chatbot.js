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
    avatar: 'data:image/webp;base64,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',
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

  /* ===== 表示する言語
     ready:true の言語だけが画面に出ます。繁体字・韓国語は翻訳を入れてから true にしてください。
     welcome はタブレットの言語選択画面に並べるあいさつです。 ===== */
  var LANGS = [
    { id: 'ja', label: '日本語', welcome: 'ようこそ', choose: 'ご利用の言語を選んでください', ready: true },
    { id: 'en', label: 'English', welcome: 'Welcome', choose: 'Please choose your language', ready: true },
    { id: 'zh', label: '繁體中文', welcome: '歡迎', choose: '請選擇語言', ready: false },
    { id: 'ko', label: '한국어', welcome: '환영합니다', choose: '언어를 선택해 주세요', ready: false }
  ];

  /* ===== 決まり文句 ===== */
  var UI = {
    ja: {
      title: 'ONE宮古島', sub: 'チャット相談｜ちはる', staff: 'スタッフ', name: 'ちはる',
      greetReply: 'こんにちは。ご質問を入力いただくか、下のボタンからお選びください。', thanksReply: 'どういたしまして。ほかにもお知りになりたいことがございましたら、お気軽にどうぞ。', logNote: 'いただいたご質問は、回答をよりよくするために記録しております。お名前やお電話番号などは入力しないようお願いいたします。', launcher: 'チャットで相談', placeholder: '質問を入力（例：駐車場）', send: '送信', close: '閉じる',
      lang: '言語', home: '最初に戻る',
      welcome: 'ようこそ', chooseLang: 'ご利用の言語を選んでください', soon: '準備中',
      greet: 'こんにちは。ゲストハウス&カフェONE宮古島スタッフのちはるです。\nお知りになりたいことをボタンからお選びいただくか、下の欄にご質問をご入力ください。',
      pick: 'お知りになりたい内容をお選びください。', more: 'ほかの質問を見る', morePick: 'こちらからお選びください。',
      back: '最初に戻る', solved: 'ご不明な点は解決しましたか？', yes: '解決した', no: '解決しない',
      thanks: 'お役に立てて嬉しいです。ほかにもご不明な点がございましたら、お気軽にお尋ねください。',
      maybe: 'こちらの質問でしょうか？', none: 'どれも違う',
      nohit: '申し訳ございません。お答えできる内容が見つかりませんでした。\nお手数ですが、言葉を変えてご入力いただくか、下のボタンからお選びください。',
      askStaff: 'スタッフに問い合わせる',
      contactWeb: 'お手数をおかけいたします。スタッフが直接お答えいたしますので、こちらからお問い合わせください。\n・[公式LINE]({line})\n・[お問い合わせフォーム]({form})\n・お電話：{tel}',
      contactTablet: 'お手数をおかけいたします。フロントのスタッフにお気軽にお声がけください。\nスタッフが見当たらないときは、お電話（{tel}）でご連絡ください。',
      cats: { yoyaku: '予約・料金', 'in': 'チェックイン・館内ルール', room: 'お部屋・設備', acc: 'アクセス・駐車場', osusume: '周辺・おすすめ' }
    },
    en: {
      title: 'ONE Miyakojima', sub: 'Chat | Staff Chiharu', staff: 'Staff', name: 'Chiharu',
      greetReply: 'Hello! Please type your question or choose a topic below.', thanksReply: 'You\'re welcome. If there is anything else you would like to know, please feel free to ask.', logNote: 'Questions are recorded to help us improve our answers. Please do not enter your name, phone number or other personal details.', launcher: 'Chat with us', placeholder: 'Type a question (e.g. parking)', send: 'Send', close: 'Close',
      lang: 'Language', home: 'Start over',
      welcome: 'Welcome', chooseLang: 'Please choose your language', soon: 'Coming soon',
      greet: 'Hi! I\'m Chiharu, a staff member at Guesthouse & Cafe ONE Miyakojima.\nPlease choose a topic below or type your question.',
      pick: 'What would you like to know?', more: 'More questions', morePick: 'Here are more questions.',
      back: 'Back to start', solved: 'Did this answer your question?', yes: 'Yes, thanks', no: 'No',
      thanks: 'Glad I could help! Feel free to ask anything else.',
      maybe: 'Did you mean one of these?', none: 'None of these',
      nohit: 'Sorry, I couldn\'t find an answer to that.\nPlease try other words, or choose from the buttons below.',
      askStaff: 'Contact our staff',
      contactWeb: 'Sorry about that. Our staff will be happy to help. Please contact us here:\n・[Official LINE]({line})\n・[Contact form (Japanese page)]({form})\n・Phone: 0980-79-9233 (from outside Japan: +81-980-79-9233)',
      contactTablet: 'Sorry about that. Please feel free to ask our staff at the front desk.\nIf no staff member is around, please call us at 0980-79-9233 (from outside Japan: +81-980-79-9233).',
      cats: { yoyaku: 'Booking & Prices', 'in': 'Check-in & House Rules', room: 'Rooms & Facilities', acc: 'Access & Parking', osusume: 'Local Tips' }
    },
    zh: { label: '繁體中文' },
    ko: { label: '한국어' }
  };

  var CAT_IDS = ['yoyaku', 'in', 'room', 'acc', 'osusume'];

  /* ===== Q&A
     q / a / kw は言語ごと（ja, en …）。a の中の [文字](URL) はリンクになります。
     top:1 … カテゴリを開いたときに最初にボタンで出す質問（各カテゴリ4つまで）
     chk:true … 要確認 ===== */
  var QA = [
    /* --- 予約・料金 --- */
    { id: 'y1', cat: 'yoyaku', top: 1,
      q: { ja: '料金はいくら？', en: 'How much does it cost?' },
      a: {
        ja: '料金はシーズンによって異なります（税込）。\n・ドミトリー：1ベッド3,900円〜\n・個室：1名様ご利用5,900円〜／2名様ご利用7,800円〜\n※オフシーズンの料金です。2027年2月1日より料金を改定いたします。\n詳しくは[お部屋のページ](https://onemiyakojima.jp/room)を、最新の料金は[予約ページ]({book})をご確認ください。',
        en: 'Prices vary by season (tax included).\n・Dormitory: from 3,900 yen per bed\n・Private room: from 5,900 yen for 1 person / from 7,800 yen for 2 people\n*These are off-season prices. Prices will change for stays from February 1, 2027.\nFor details, see the [Rooms page (Japanese)](https://onemiyakojima.jp/room). For the latest prices, see the [booking page]({book}).'
      },
      kw: { ja: ['料金', '値段', 'いくら', '価格', '安い', '1泊', '一泊', '宿泊費', '金額', '費用', '宿泊料', '代金'], en: ['price', 'cost', 'how much', 'rate', 'fee', 'cheap', 'per night', 'yen'] } },
    { id: 'y2', cat: 'yoyaku', top: 1,
      q: { ja: '予約・空室の確認をしたい', en: 'How do I book or check availability?' },
      a: {
        ja: 'ご予約・空室状況のご確認は、[予約ページ]({book})から承っております。[公式LINE]({line})からもご予約いただけます。\n当日のご予約は、お電話（{tel}）または[公式LINE]({line})で直接お問い合わせください。',
        en: 'You can book and check availability on our [booking page]({book}). You can also [book via LINE]({line}).\nFor same-day bookings, please contact us directly by phone (0980-79-9233, from outside Japan: +81-980-79-9233) or via [LINE]({line}).'
      },
      kw: { ja: ['予約', '空き', '空室', '泊まりたい', '申し込', '満室', '当日', '今日', '今夜'], en: ['book', 'reserv', 'availab', 'vacan', 'room free', 'same day', 'tonight', 'today'] } },
    { id: 'y3', cat: 'yoyaku', top: 1,
      q: { ja: 'キャンセル料は？', en: 'What is the cancellation policy?' },
      a: {
        ja: 'キャンセル料は以下のとおりです（税込宿泊料金に対して）。\n・ご宿泊日の前日以降：20%\n・ご宿泊日の当日：100%\nご予定が変わった際は、お早めにご連絡いただけますと幸いです。',
        en: 'Cancellation fees (based on the room charge including tax):\n・The day before your stay: 20%\n・On the day of your stay: 100%\nIf your plans change, we would appreciate it if you could let us know as early as possible.'
      },
      kw: { ja: ['きゃんせる', '取り消し', '取消', '変更', '日程変更'], en: ['cancel', 'refund', 'change date', 'change my'] } },
    { id: 'y4', cat: 'yoyaku', top: 1,
      q: { ja: '子ども連れ・家族で泊まれる？', en: 'Can I stay with my children or family?' },
      a: {
        ja: 'お子様連れのご宿泊も歓迎しております。\n・0〜2歳のお子様は無料でご宿泊いただけます。\n・未就学のお子様はドミトリーにはご宿泊いただけないため、個室「ADAN（アダン）」をご案内しております。\n・ADANは、大人2名様とお子様2名様の最大4名様までご宿泊いただけます。お布団が必要な場合は、1枚に限り2,000円で追加いただけます。\nご家族でのご旅行には、姉妹店の一棟貸しの宿もおすすめです。\n・[ヴィラニューアサヒ](https://villa-new-asahi.com/)：ツリーパークやブランコ、おもちゃ・子ども用の食器など、お子様連れでも過ごしやすい宿です（最大5名様）\n・[Villa Sanahama](https://villa-sanahama.com/)：伊良部島の大型の貸別荘です（最大20名様）\nお気軽にご相談ください。',
        en: 'Children are very welcome.\n・Children aged 0-2 stay free.\n・Preschool children cannot stay in the dormitories, so we recommend our private room "ADAN".\n・ADAN fits up to 2 adults and 2 children (4 people max). If you need a futon, one extra futon can be added for 2,000 yen.\nFor family trips, we also recommend our sister properties, which you can rent as a whole house:\n・[Villa New Asahi (Japanese)](https://villa-new-asahi.com/): with a tree park and swing in the garden, toys and children\'s tableware (up to 5 people)\n・[Villa Sanahama](https://villa-sanahama.com/): a large holiday house on Irabu Island (up to 20 people)\nPlease feel free to ask us.'
      },
      kw: { ja: ['子ども', '子供', 'こども', '子連れ', '赤ちゃん', '幼児', '添い寝', '小学生', '未就学', '家族', 'ふとん', '布団', '一棟', '一軒家'], en: ['child', 'kid', 'baby', 'babies', 'infant', 'family', 'families', 'futon', 'villa', 'whole house'] } },
    { id: 'y5', cat: 'yoyaku',
      q: { ja: '支払い方法と支払うタイミングは？', en: 'How and when do I pay?' },
      a: {
        ja: '宿泊料金は、原則としてチェックインの際にお支払いをお願いしております。\n現金・PayPay・クレジットカード（VISA・JCB・American Express・Diners Club・Mastercard・Discover）をご利用いただけます。',
        en: 'As a rule, please pay for your stay when you check in.\nWe accept cash, PayPay and credit cards (VISA, JCB, American Express, Diners Club, Mastercard and Discover).'
      },
      kw: { ja: ['支払', '払い', 'かーど', 'くれじっと', '現金', 'ぺいぺい', 'paypay', '電子まねー', '決済', '前払い'], en: ['pay', 'card', 'credit', 'cash', 'visa', 'master', 'amex', 'paypay'] } },
    { id: 'y6', cat: 'yoyaku',
      q: { ja: '領収書はもらえる？', en: 'Can I get a receipt?' },
      a: { ja: 'はい、インボイス制度に対応した領収書を発行いたします。お気軽にスタッフへお申し付けください。', en: 'Yes, we can issue a receipt. It meets the requirements of Japan\'s qualified invoice system. Please feel free to ask our staff.' },
      kw: { ja: ['領収書', 'りょうしゅう', 'いんぼいす', 'れしーと', '経費', '宛名'], en: ['receipt', 'invoice'] } },
    { id: 'y7', cat: 'yoyaku',
      q: { ja: '貸切や団体で使える？', en: 'Can we book the whole place or come as a group?' },
      a: {
        ja: '貸切でのご利用も承っております。屋上でバーベキューもお楽しみいただけます（バーベキューセット・椅子・テーブルは有料です）。\n詳しくは[貸切プランのページ](https://onemiyakojima.jp/privateplan)をご覧ください。\n一棟まるごとの宿をご希望の場合は、姉妹店の[ヴィラニューアサヒ](https://villa-new-asahi.com/)（最大5名様）や[Villa Sanahama](https://villa-sanahama.com/)（最大20名様）もご案内しております。',
        en: 'Yes, you can book the whole guesthouse. You can also enjoy a barbecue on the rooftop (BBQ set, chairs and tables are available for a fee).\nFor details, see the [Private Plan page (Japanese)](https://onemiyakojima.jp/privateplan).\nIf you would like a whole house to yourselves, we can also introduce our sister properties [Villa New Asahi (Japanese)](https://villa-new-asahi.com/) (up to 5 people) and [Villa Sanahama](https://villa-sanahama.com/) (up to 20 people).'
      },
      kw: { ja: ['貸切', '貸し切り', 'ばーべきゅー', 'bbq', '屋上', 'ぱーてぃー', '団体', '宴会', '合宿'], en: ['group', 'private rental', 'whole', 'bbq', 'barbecue', 'rooftop', 'party'] } },
    { id: 'y8', cat: 'yoyaku',
      q: { ja: 'ペットと泊まれる？', en: 'Can I bring my pet?' },
      a: { ja: '申し訳ございません。ペットを連れてのご宿泊はお受けしておりません。', en: 'We are sorry, but pets are not allowed.' },
      kw: { ja: ['ぺっと', '犬', 'いぬ', '猫', 'ねこ', '動物'], en: ['pet', 'dog', 'cat ', 'cats', 'animal'] } },
    { id: 'y9', cat: 'yoyaku',
      q: { ja: '問い合わせ先を知りたい', en: 'How can I contact you?' },
      a: {
        ja: 'お問い合わせは、以下の方法で承っております。\n・[公式LINE]({line})\n・[お問い合わせフォーム]({form})\n・お電話：{tel}',
        en: '・[Official LINE]({line})\n・[Contact form (Japanese page)]({form})\n・Phone: 0980-79-9233 (from outside Japan: +81-980-79-9233)'
      },
      kw: { ja: ['問い合わせ', '問合せ', '連絡', '電話', 'でんわ', 'line', 'らいん', 'めーる', 'すたっふ', '相談'], en: ['contact', 'phone', 'call', 'line', 'email', 'mail', 'staff', 'talk'] } },

    /* --- チェックイン・館内ルール --- */
    { id: 'y10', cat: 'yoyaku',
      q: { ja: '姉妹店（一棟貸しの宿）はある？', en: 'Do you have sister properties?' },
      a: {
        ja: 'はい、ゲストハウスONE宮古島の姉妹店として、一棟まるごと貸し切れる宿を2軒ご用意しております。ご家族やご友人とのご旅行に、ぜひご利用ください。\n・[ヴィラニューアサヒ](https://villa-new-asahi.com/)：宮古島・下地エリアの一棟貸しの宿です。宮古空港から車で約8分。ツリーパークやブランコ、おもちゃ・子ども用の食器などをご用意しています（最大5名様）。\n・[Villa Sanahama](https://villa-sanahama.com/)：伊良部島・佐良浜エリアの大型の貸別荘です。ご家族や団体、合宿にもご利用いただけます（最大20名様）。\nご予約やご相談は、[公式LINE]({line})またはお電話（{tel}）でも承っております。',
        en: 'Yes, Guesthouse ONE Miyakojima has two sister properties that you can rent as a whole house. They are ideal for trips with family or friends.\n・[Villa New Asahi (Japanese)](https://villa-new-asahi.com/): a whole-house rental in the Shimoji area of Miyakojima, about 8 minutes by car from Miyako Airport, with a tree park and swing in the garden, toys and children\'s tableware (up to 5 people).\n・[Villa Sanahama](https://villa-sanahama.com/): a large holiday house in the Sarahama area of Irabu Island, suitable for families, groups and training camps (up to 20 people).\nFor bookings or questions, you can also contact us via [LINE]({line}) or by phone (0980-79-9233, from outside Japan: +81-980-79-9233).'
      },
      kw: { ja: ['姉妹', '系列', '一棟', '一軒家', '貸切', 'ゔぃら', 'ヴぃら', 'にゅーあさひ', 'あさひ', 'さなはま', '伊良部', '別荘', '民泊', 'ほかの宿', '他の宿'], en: ['sister', 'villa', 'new asahi', 'asahi', 'sanahama', 'whole house', 'house rental', 'other propert', 'irabu'] } },
    { id: 'c1', cat: 'in', top: 1,
      q: { ja: 'チェックイン・チェックアウトの時間は？', en: 'What are the check-in and check-out times?' },
      a: {
        ja: 'チェックインは15:00〜20:00、チェックアウトは10:00までとなっております。\nフロントの受付時間は10:00〜21:00です。',
        en: 'Check-in is from 15:00 to 20:00, and check-out is by 10:00.\nThe front desk is open from 10:00 to 21:00.'
      },
      kw: { ja: ['ちぇっくいん', 'ちぇっくあうと', '何時', '時間', '到着', '出発', 'ふろんと', '受付'], en: ['check in', 'check-in', 'checkin', 'check out', 'check-out', 'checkout', 'time', 'front desk', 'reception', 'arrive'] } },
    { id: 'c2', cat: 'in', top: 1,
      q: { ja: '20時より遅く到着する場合は？', en: 'What if I arrive after 20:00?' },
      a: {
        ja: '20:00を過ぎてのご到着となる場合は、恐れ入りますが必ずお電話（{tel}）でご連絡ください。ご連絡がないまま20:00を過ぎた場合、ご予約を取り消しとさせていただくことがございます。\nなお、21:00以降のチェックインは、レイトチェックイン料金として1名様につき1,000円を頂戴しております。22:00以降のチェックインはお受けできかねますので、ご了承ください。',
        en: 'If you expect to arrive after 20:00, please be sure to call us at 0980-79-9233 (from outside Japan: +81-980-79-9233). If you arrive after 20:00 without contacting us, your booking may be cancelled.\nCheck-in after 21:00 costs a late check-in fee of 1,000 yen per person. We cannot accept check-in after 22:00.'
      },
      kw: { ja: ['夜遅', '着き', '着く', '遅れ', '遅く', '遅い', '遅刻', 'れいと', '21時', '22時', '最終', '間に合わ'], en: ['late', 'after 20', 'after 8', 'night', 'delay', 'arrive late'] } },
    { id: 'c3', cat: 'in', top: 1,
      q: { ja: '荷物は預けられる？', en: 'Can I leave my luggage?' },
      a: {
        ja: 'チェックイン前のお荷物は、ゲストハウスONEが入っている建物（エビスビル）1階の荷物預かりロッカーでお預かりいたします。ご利用の際は、事前に[公式LINE]({line})またはお電話（{tel}）でご連絡ください。\nお荷物を宅配便で先にお送りいただく場合は、事前にご了承をいただいたものに限りお預かりし、チェックインの際にお渡しいたします。こちらも必ず事前にご連絡ください。',
        en: 'Before check-in, you can leave your luggage in the luggage lockers on the 1st floor of the building where Guesthouse ONE is located (Ebisu Building). Please contact us in advance via [LINE]({line}) or by phone (0980-79-9233, from outside Japan: +81-980-79-9233).\nIf you want to send your luggage ahead by courier, we can only hold it if we have agreed to this in advance. We will hand it to you at check-in. Please be sure to contact us first.'
      },
      kw: { ja: ['荷物', '預か', '預け', 'あずけ', '荷物を預け', '預けること', '預けたい', '預けられ', 'すーつけーす', 'きゃりー', '宅配', '送りたい', '郵送', 'ろっかー', 'えびすびる'], en: ['luggage', 'baggage', 'bag', 'suitcase', 'store', 'storage', 'leave my', 'courier', 'delivery', 'locker'] } },
    { id: 'c4', cat: 'in', top: 1,
      q: { ja: '館内のルールは？', en: 'What are the house rules?' },
      a: {
        ja: '・門限はございません。ご宿泊の方は24時間出入りいただけます。入口はオートロックのため、暗証番号を入力してお入りください。\n・消灯時間は夜11:00〜翌朝6:00です。この時間帯は、大きな声での会話や、ドライヤー・洗濯機・乾燥機のご利用をお控えください。\n・ベッドメイクは、お客様ご自身でお願いしております。\n・ご宿泊の方以外は、客室にお入りいただけません。\n・ゴミは「燃えるゴミ・ペットボトル・缶・瓶」への分別をお願いいたします（ペットボトルのラベルとふたは燃えるゴミです）。',
        en: '・There is no curfew. Guests can come and go 24 hours a day. The entrance has an automatic lock, so please enter your PIN code to get in.\n・Lights-out (quiet hours) is from 23:00 to 6:00. During this time, please avoid loud conversations and do not use hair dryers, washing machines or dryers.\n・Please make your own bed.\n・Only registered guests may enter the guest rooms.\n・Please sort your trash into burnable, PET bottles, cans and glass bottles (PET bottle labels and caps are burnable).'
      },
      kw: { ja: ['るーる', '消灯', '門限', '夜中', '深夜', '出入り', '外出', '暗証番号', '静か', '何時まで', 'ごみ', '分別', 'べっどめいく', 'しーつ', '友達', '友人', '来客', '面会'], en: ['rule', 'curfew', 'quiet', 'noise', 'pin', 'code', 'door', 'trash', 'garbage', 'rubbish', 'bed making', 'make the bed', 'sheet', 'friend', 'visitor'] } },
    { id: 'c5', cat: 'in',
      q: { ja: 'チェックインのときに必要なものは？', en: 'What do I need at check-in?' },
      a: {
        ja: 'チェックインの際に、お名前・年齢・性別・ご住所・ご職業をご記入いただいております。海外からお越しのお客様は、国籍と旅券番号もご記入をお願いいたします。',
        en: 'At check-in, please fill in your name, age, gender, address and occupation. Guests from overseas also need to write their nationality and passport number.'
      },
      kw: { ja: ['必要なもの', '持ち物', '身分証', 'ぱすぽーと', '旅券', '記入', '名簿'], en: ['passport', 'id', 'need', 'bring', 'register', 'document'] } },
    { id: 'c6', cat: 'in',
      q: { ja: '鍵や貴重品の管理は？', en: 'What about keys and valuables?' },
      a: {
        ja: '各お部屋には電子キーロックが付いております。無料のロッカーもございますので、貴重品はお客様ご自身での管理をお願いいたします。',
        en: 'Each room has an electronic lock. Free lockers are available. Please look after your own valuables.'
      },
      kw: { ja: ['鍵', 'かぎ', 'かーどきー', '電子きー', 'ろっかー', '貴重品', 'せきゅりてぃ', '盗難'], en: ['key', 'lock', 'locker', 'valuable', 'safe', 'security'] } },
    { id: 'c7', cat: 'in',
      q: { ja: 'タバコは吸える？', en: 'Can I smoke?' },
      a: { ja: '館内に喫煙スペースがございますので、喫煙の際はそちらをご利用ください。', en: 'Please use the designated smoking area.' },
      kw: { ja: ['たばこ', '煙草', '喫煙', '禁煙', '電子たばこ'], en: ['smok', 'cigarette', 'tobacco', 'vape'] } },

    /* --- お部屋・設備 --- */
    { id: 'r1', cat: 'room', top: 1,
      q: { ja: 'どんなお部屋がある？', en: 'What types of rooms are there?' },
      a: {
        ja: 'お部屋は3タイプございます（全体で19名様までご宿泊いただけます）。\n・男女共用ドミトリー「GAJUMARU（ガジュマル）」：定員11名\n・女性専用ドミトリー「GETTO（月桃）」：定員6名\n・和室の個室「ADAN（アダン）」：セミダブルベッド・定員2名\nすべてのお部屋に電子キーロックが付いております。',
        en: 'We have 3 room types (19 guests in total).\n・Mixed dormitory "GAJUMARU": 11 beds\n・Female-only dormitory "GETTO": 6 beds\n・Japanese-style private room "ADAN": semi-double bed, 2 guests\nAll rooms have electronic locks.'
      },
      kw: { ja: ['部屋', 'へや', '個室', 'どみとりー', '相部屋', 'べっど', '種類', 'たいぷ', '定員', '何人', 'がじゅまる', 'あだん', '和室'], en: ['room', 'dorm', 'private', 'bed', 'type', 'gajumaru', 'adan', 'japanese style'] } },
    { id: 'r2', cat: 'room', top: 1,
      q: { ja: '女性専用ドミトリーについて知りたい', en: 'Tell me about the female-only dormitory' },
      a: {
        ja: '女性専用ドミトリー「GETTO（月桃）」は定員6名のお部屋で、電子キーロックが付いております。女性専用のトイレもございます。なお、シャワーは男女共用です。\n夜間にお困りのことがございましたら、[公式LINE]({line})へご連絡いただければ対応できる場合がございます。\n詳しくは[GETTOのご案内](https://onemiyakojima.jp/posts/womens-dormitory-miyakojima)をご覧ください。',
        en: 'Our female-only dormitory "GETTO" has 6 beds and an electronic lock. There is a women-only toilet. The showers are shared with male guests.\nIf you need help at night, please message our [official LINE]({line}) and we may be able to assist.\nFor details, see [About GETTO (Japanese)](https://onemiyakojima.jp/posts/womens-dormitory-miyakojima).'
      },
      kw: { ja: ['女性', '女子', '女の子', 'げっと', '月桃', 'ひとり旅', '一人旅', '安心', '防犯'], en: ['female', 'women', 'woman', 'girl', 'ladies', 'getto', 'solo', 'safe'] } },
    { id: 'r3', cat: 'room', top: 1,
      q: { ja: 'シャワー・タオル・ドライヤーは？', en: 'What about showers, towels and hair dryers?' },
      a: {
        ja: '共用のシャワーブースが2つ、トイレが4つございます。\nシャンプー・コンディショナー・ボディソープ、ドライヤー、ヘアアイロンは無料でご利用いただけます。\nレンタルミニバスタオルは1枚目は無料、2枚目からは1枚200円で承っております。歯ブラシは100円でご用意しております。',
        en: 'There are 2 shared shower booths and 4 toilets.\nShampoo, conditioner, body soap, hair dryers and a hair straightener are free to use.\nRental small bath towels: the first one is free, and additional ones are 200 yen each. Toothbrushes are 100 yen.'
      },
      kw: { ja: ['しゃわー', '風呂', 'ふろ', '湯船', '温泉', '入浴', 'といれ', 'たおる', 'しゃんぷー', 'ぼでぃそーぷ', '石鹸', 'あめにてぃ', '歯ぶらし', 'はぶらし', 'どらいやー', 'へああいろん'], en: ['shower', 'bath', 'toilet', 'towel', 'shampoo', 'soap', 'amenit', 'toothbrush', 'dryer', 'hair'] } },
    { id: 'r4', cat: 'room', top: 1,
      q: { ja: 'Wi-Fiや仕事ができる場所は？', en: 'Is there Wi-Fi or a place to work?' },
      a: {
        ja: '全室でWi-Fiをご利用いただけます（下り100〜150Mbps程度）。\n宮古島最大級のコワーキングスペースを併設しており、個室ブース・ワークスペースともに、ご宿泊の方は無料でご利用いただけます。オンライン会議に便利な防音室もございます。',
        en: 'Wi-Fi is available in all rooms (about 100-150 Mbps download).\nWe have one of the largest coworking spaces on Miyakojima. Private booths and the workspace are free for guests. There is also a soundproof room for online meetings.'
      },
      kw: { ja: ['wifi', 'わいふぁい', 'ねっと', '電波', 'ぱすわーど', '速度', '仕事', 'わーけーしょん', 'こわーきんぐ', 'てれわーく', 'りもーと', '会議', 'てれかん', 'ぱそこん', 'ぶーす', '作業', '防音'], en: ['wifi', 'wi-fi', 'internet', 'password', 'work', 'cowork', 'remote', 'meeting', 'laptop', 'desk'] } },
    { id: 'r5', cat: 'room',
      q: { ja: 'キッチンや冷蔵庫は使える？', en: 'Can I use the kitchen or fridge?' },
      a: {
        ja: '共用キッチンをご利用いただけます。鍋・フライパン・炊飯器・電子レンジなどの調理用具や食器、ウォーターサーバー、コーヒードリッパーをご用意しております。共用の冷蔵庫もございます。',
        en: 'Yes, you can use the shared kitchen. It has pots, pans, a rice cooker, a microwave, tableware, a water dispenser and a coffee dripper. There is also a shared fridge.'
      },
      kw: { ja: ['きっちん', '台所', '料理', '自炊', '冷蔵庫', '調味料', 'れんじ', '炊飯器', '食器'], en: ['kitchen', 'cook', 'fridge', 'refrigerator', 'microwave', 'rice cooker'] } },
    { id: 'r6', cat: 'room',
      q: { ja: '洗濯はできる？', en: 'Can I do laundry?' },
      a: {
        ja: '洗濯機・乾燥機をご用意しております（洗濯機は1回200円、乾燥機は1回300円です）。消灯時間（夜11:00〜翌朝6:00）中のご利用はお控えください。',
        en: 'We have washing machines (200 yen per use) and dryers (300 yen per use). Please do not use them during quiet hours (11 PM - 6 AM).'
      },
      kw: { ja: ['洗濯', 'せんたく', 'らんどりー', '乾燥'], en: ['laundry', 'wash', 'dryer', 'clothes'] } },
    { id: 'r7', cat: 'room',
      q: { ja: 'エレベーターはある？', en: 'Is there an elevator?' },
      a: {
        ja: '当館は階段で3階まで上がった先にあり、エレベーターはございません。お足の不自由な方や高い所が苦手な方には、ご不便をおかけするかと存じます。\nお荷物をご自身で運ぶのが難しいときや、お子様連れで大変なときは、お気軽にスタッフへお声がけいただくか、お電話（{tel}）ください。',
        en: 'The guesthouse is on the 3rd floor, up two flights of stairs, and there is no elevator. We are sorry for the inconvenience to guests who have difficulty walking or are uncomfortable with heights.\nIf you cannot carry your luggage up, or if climbing the stairs with children is difficult, please ask our staff or call us at 0980-79-9233 (from outside Japan: +81-980-79-9233).'
      },
      kw: { ja: ['えれべーたー', '階段', '3階', '三階', '車いす', '車椅子', 'ばりあふりー', '重い'], en: ['elevator', 'lift', 'stairs', 'floor', 'wheelchair', 'accessib'] } },
    { id: 'r8', cat: 'room',
      q: { ja: 'レンタルや売店はある？', en: 'Do you rent or sell anything?' },
      a: {
        ja: 'レンタルミニバスタオル（1枚目無料、2枚目から1枚200円）・シュノーケルセット・ヨガマットなどの貸し出しを行っております。\nソフトドリンク・お酒・軽食・オリジナルTシャツなどの販売もございます。\n料金の目安：飲み物100円〜、マリングッズ500円〜',
        en: 'We rent small bath towels (the first one is free, then 200 yen each), snorkel sets, yoga mats and more.\nWe also sell soft drinks, alcohol, snacks and original T-shirts.\nPrices start from 100 yen for drinks and 500 yen for marine goods.'
      },
      kw: { ja: ['れんたる', '貸し出し', '貸出', '借り', '売店', '購入', '買え', 'しゅのーける', 'よがまっと', 'お酒', '飲み物', 'tしゃつ', 'まりん'], en: ['rent', 'borrow', 'snorkel', 'yoga', 'shop', 'buy', 'sell', 'drink', 'beer', 't-shirt', 'souvenir'] } },

    /* --- アクセス・駐車場 --- */
    { id: 'a1', cat: 'acc', top: 1,
      q: { ja: '場所・住所は？', en: 'Where are you located?' },
      a: {
        ja: '所在地は〒906-0012 沖縄県宮古島市平良西里329 3Fです。\n宮古島でいちばんの繁華街「西里通り」から徒歩1分の場所にございます。',
        en: '3F, 329 Nishizato, Hirara, Miyakojima City, Okinawa 906-0012, Japan.\nWe are a 1-minute walk from Nishizato Street, the main nightlife area of Miyakojima.'
      },
      kw: { ja: ['住所', '場所', 'どこ', '地図', 'まっぷ', '西里', 'あくせす', '行き方'], en: ['address', 'where', 'location', 'map', 'find you', 'nishizato'] } },
    { id: 'a2', cat: 'acc', top: 1,
      q: { ja: '空港からの行き方は？', en: 'How do I get here from the airport?' },
      a: {
        ja: '宮古空港からは車で約10分、下地島空港からは車で約20分です。\n路線バスでお越しの場合は、宮古協栄バスの「9番 みやこ下地島空港リゾート線」が、宮古空港・下地島空港のどちらからも最寄りの「北小前」バス停に止まります（北小前から徒歩1分）。時刻表は[宮古協栄バスのページ](https://385kyoei.com/route/)でご確認いただけます。\nタクシーをご利用の場合は、[宮古タクシー事業協同組合](https://www.miya-taxi.com/)（0980-72-4123）などをご利用ください。',
        en: 'It is about 10 minutes by car from Miyako Airport and about 20 minutes by car from Shimojishima Airport.\nBy bus, Miyako Kyoei Bus route 9 (Miyako Shimojishima Airport Resort Line) runs from both Miyako Airport and Shimojishima Airport and stops at "Kitasho-mae" (北小前), a 1-minute walk from us. See the timetable on the [Miyako Kyoei Bus website (Japanese)](https://385kyoei.com/route/).\nFor a taxi, you can call [Miyako Taxi Cooperative (Japanese)](https://www.miya-taxi.com/) at 0980-72-4123 (from outside Japan: +81-980-72-4123).'
      },
      kw: { ja: ['空港', 'ばす', 'たくしー', '行き方', '下地島', '北小前', '何分', '協栄', '時刻表', '路線'], en: ['airport', 'bus stop', 'bus', 'taxi', 'get here', 'shimojishima', 'how to get', 'transport', 'timetable', 'cab'] } },
    { id: 'a3', cat: 'acc', top: 1,
      q: { ja: '駐車場はある？', en: 'Is there parking?' },
      a: {
        ja: '駐車場は有料・事前予約制（1日500円）となっております。ご希望の方は[お問い合わせ]({form})ください。\n専用駐車場は建物から徒歩1分の場所にございます（[駐車場の地図](https://maps.app.goo.gl/8QJXbN5EDpYL5RKe8)）。\n※建物のすぐ横は駐車場ではございませんので、駐車はご遠慮ください。\n※建物前の道路は一方通行です。ご注意ください。',
        en: 'Parking is 500 yen per day and must be reserved in advance. Please [contact us]({form}) if you need it.\nOur parking lot is a 1-minute walk from the building ([parking map](https://maps.app.goo.gl/8QJXbN5EDpYL5RKe8)).\n*Please do not park right next to the building - it is not our parking lot.\n*The road in front of the building is one-way.'
      },
      kw: { ja: ['駐車', 'ちゅうしゃ', 'ぱーきんぐ', '車', 'くるま', 'れんたかー', '停め', 'とめ'], en: ['parking', 'park', 'car ', 'cars', 'rental car', 'rent a car'] } },

    /* --- 周辺・おすすめ --- */
    { id: 'o1', cat: 'osusume', top: 1,
      q: { ja: 'おすすめの飲み屋は？', en: 'Any good bars or izakaya nearby?' },
      a: {
        ja: 'ONEは居酒屋が立ち並ぶ西里通りから徒歩1分の場所にございますので、夜のお出かけにも便利です。\nスタッフのちはる（ちーちゃん）が選んだお店の中から、ガチャで1軒を選べるサイトをご用意しました。お店選びに迷ったときは、ぜひお試しください。\n[ちーちゃん厳選！宮古島の飲み屋ガチャ](https://islandexinfo.github.io/miyako-nomiya-gacha/)',
        en: 'ONE is just a 1-minute walk from Nishizato Street, full of izakaya pubs, so it\'s easy to head out for a drink.\nWe made a fun site that picks one place for you from bars chosen by our staff Chiharu. Give it a try!\n[Chii-chan\'s Miyakojima Bar Gacha (Japanese)](https://islandexinfo.github.io/miyako-nomiya-gacha/)'
      },
      kw: { ja: ['飲み屋', '居酒屋', '飲み', 'お酒', 'ばー', '夜ごはん', '夕食', '晩ごはん', 'ごはん', '食事', 'おすすめ', 'がちゃ'], en: ['bar', 'izakaya', 'drink', 'pub', 'dinner', 'eat', 'food', 'restaurant', 'recommend', 'nightlife'] } },
    { id: 'o2', cat: 'osusume', top: 1,
      q: { ja: 'おすすめの観光スポットは？', en: 'What sights do you recommend?' },
      a: {
        ja: '宮古島の史跡や名所をまとめた[宮古島【史跡・名跡MAP】](https://onemiyakojima.jp/posts/XbagxUP9)をご用意しております。散策のおともに、ぜひご活用ください。',
        en: 'We made a [map of historic sites in Miyakojima (Japanese)](https://onemiyakojima.jp/posts/XbagxUP9). Enjoy exploring!'
      },
      kw: { ja: ['観光', 'すぽっと', '名所', '史跡', '見どころ', '行くところ', '散策', 'まっぷ', '遊び'], en: ['sightsee', 'sight', 'spot', 'tour', 'visit', 'attraction', 'see', 'history', 'histor'] } },
    { id: 'o3', cat: 'osusume', top: 1,
      q: { ja: 'カフェやイベントのことを知りたい', en: 'Tell me about the cafe and events' },
      a: {
        ja: '現在、カフェの営業はお休みしております。宿泊されていない方のご利用もお受けしておりませんので、ご了承ください。\nまた、朝食のご用意もございません。\nONEでは定期的にイベントを開催しております。予定は[イベントのページ](https://onemiyakojima.jp/event)や[Instagram]({insta})でご確認いただけます。',
        en: 'Our cafe is currently closed, and we are not accepting visitors who are not staying with us.\nBreakfast is not provided.\nWe hold events regularly. See our [events page (Japanese)](https://onemiyakojima.jp/event) or [Instagram]({insta}) for the schedule.'
      },
      kw: { ja: ['かふぇ', '営業時間', '朝食', '朝ごはん', 'もーにんぐ', 'こーひー', 'らんち', 'いべんと', 'らいぶ', 'わーくしょっぷ'], en: ['cafe', 'coffee', 'breakfast', 'lunch', 'event', 'live', 'workshop', 'open hours'] } },
    { id: 'o4', cat: 'osusume',
      q: { ja: '近くにビーチはある？', en: 'Is there a beach nearby?' },
      a: {
        ja: '徒歩20分ほどでビーチへ行くことができます。お散歩がてら、海辺の景色をお楽しみください。',
        en: 'Yes, the nearest beach is about a 20-minute walk away. Enjoy a relaxing stroll by the sea.'
      },
      kw: { ja: ['びーち', '海', 'うみ', '砂浜', '泳', 'しゅのーける'], en: ['beach', 'sea', 'ocean', 'swim', 'snorkel'] } },
    { id: 'o6', cat: 'osusume', top: 1,
      q: { ja: 'おすすめのマリンショップは？', en: 'Where can I book marine activities?' },
      a: {
        ja: 'シュノーケリングやダイビングなどのお店をお探しの場合は、[宮古島美ら海連絡協議会の加盟ショップ一覧](https://m-chura.com/shops/)をご参考ください。海の環境保護と安全管理のガイドラインを守るお店が掲載されています。\nなお、加盟ショップでは「美ら海協力金」（1日500円）へのご協力が呼びかけられています。',
        en: 'If you are looking for snorkeling, diving or other marine activities, please see the [member shop list of the Miyakojima Marine Council (Japanese)](https://m-chura.com/shops/). The listed shops follow guidelines for marine environmental protection and safety management.\nPlease note that member shops ask visitors to contribute to the "Churaumi" marine conservation fund (500 yen per day).'
      },
      kw: { ja: ['まりん', 'しゅのーけ', 'だいびんぐ', 'ついあー', 'あくてぃびてぃ', '体験', 'ぼーと', 'かやっく', 'さっぷ', 'すきゅーば', 'お店', 'ショップ', '業者', '美ら海', 'まりんしょっぷ', 'マリンショップ'], en: ['marine', 'snorkel', 'diving', 'dive', 'tour', 'activit', 'boat', 'kayak', 'sup', 'scuba'] } },
    { id: 'o5', cat: 'osusume',
      q: { ja: 'スタッフを募集している？', en: 'Are you hiring staff?' },
      a: {
        ja: 'ONEでは、一緒に働いてくださるスタッフを募集しております。詳しくは[スタッフ募集のページ](https://onemiyakojima.jp/staff)をご覧ください。',
        en: 'Yes, we are looking for staff to work with us. For details, see our [recruitment page (Japanese)](https://onemiyakojima.jp/staff).'
      },
      kw: { ja: ['募集', '求人', '働き', '働く', 'ばいと', 'あるばいと', 'へるぱー', '仕事を探', '移住'], en: ['job', 'hiring', 'work here', 'staff wanted', 'helper', 'volunteer', 'recruit'] } }
  ];
  /* ===== 文字の正規化 ===== */
  function normJa(s) {
    s = (s || '').normalize('NFKC').toLowerCase();
    s = s.replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); });
    return s.replace(/[\s\-ー・、。,.!?！？「」『』()（）]/g, '');
  }
  function normEn(s) {
    s = (s || '').normalize('NFKC').toLowerCase().replace(/[^a-z0-9\-]+/g, ' ');
    return ' ' + s.replace(/\s+/g, ' ').trim() + ' ';
  }
  function bigrams(s) {
    var r = {};
    for (var i = 0; i < s.length - 1; i++) r[s.substr(i, 2)] = 1;
    return r;
  }
  var idx = {};
  function index(lang) {
    if (idx[lang]) return idx[lang];
    var en = lang === 'en';
    idx[lang] = QA.map(function (x) {
      var kws = (x.kw[lang] || []).map(function (k) { return en ? normEn(k).trim() + (/ $/.test(k) ? ' ' : '') : normJa(k); })
        .filter(function (k) { return k.length >= 2; });
      return { x: x, kw: kws, nq: en ? normEn(x.q[lang]) : normJa(x.q[lang]) };
    });
    return idx[lang];
  }
  function search(text, lang) {
    var en = lang === 'en';
    var t = en ? normEn(text) : normJa(text);
    if (!t.trim()) return [];
    var tb = bigrams(t);
    var res = index(lang).map(function (o) {
      var sc = 0;
      o.kw.forEach(function (k) {
        var hit = en ? t.indexOf(' ' + k) >= 0 : t.indexOf(k) >= 0;
        if (hit) sc += 2 + Math.min(k.length, 4);
      });
      var qb = bigrams(o.nq), h = 0, n = 0;
      for (var b in qb) { n++; if (tb[b]) h++; }
      if (n) sc += (h / n) * (en ? 4 : 6);
      return { x: o.x, s: sc };
    }).filter(function (r) { return r.s >= 3; });
    res.sort(function (a, b) { return b.s - a.s; });
    return res.slice(0, 3);
  }

  /* ===== 状態 ===== */
  var MODE = (function () {
    var m = (document.currentScript && document.currentScript.getAttribute('data-mode')) || '';
    if (!m) { try { m = new URLSearchParams(location.search).get('mode') || ''; } catch (e) {} }
    return m === 'tablet' ? 'tablet' : 'site';
  })();
  var TAB = MODE === 'tablet';
  var IDLE_MS = 120000; /* タブレット：操作がないと最初の画面に戻るまでの時間 */

  function readyLang(id) { return LANGS.some(function (l) { return l.id === id && l.ready; }); }
  function detectLang() {
    try { var saved = localStorage.getItem('oneChatLang'); if (saved && readyLang(saved)) return saved; } catch (e) {}
    var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'ja').toLowerCase();
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('zh') === 0 && readyLang('zh')) return 'zh';
    if (nav.indexOf('ko') === 0 && readyLang('ko')) return 'ko';
    return 'en';
  }
  var L = TAB ? 'ja' : detectLang();
  function U(key) { return (UI[L] && UI[L][key] !== undefined) ? UI[L][key] : UI.en[key]; }
  function fill(s) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return CONF[k] !== undefined ? CONF[k] : m; });
  }

  /* ===== 画面 ===== */
  var host = document.createElement('div');
  host.id = 'one-chatbot';
  document.body.appendChild(host);
  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  var T = CONF.teal, B = CONF.brown;

  var css = '' +
    ':host{all:initial}' +
    '*{box-sizing:border-box;font-family:"Hiragino Maru Gothic ProN","Hiragino Sans","Noto Sans JP","Noto Sans TC","Noto Sans KR","Yu Gothic",Meiryo,sans-serif;letter-spacing:.02em}' +
    'button{font:inherit}' +
    /* 右下の「チャットで相談」ボタン */
    '.btn{position:fixed;right:20px;bottom:24px;z-index:2147483000;display:flex;align-items:center;gap:10px;height:66px;padding:0 22px 0 8px;border:0;border-radius:64px;background:' + T + ';color:#fff;cursor:pointer;box-shadow:0 6px 18px rgba(48,34,34,.22);transition:transform .2s}' +
    '.btn::after{content:"";position:absolute;right:34px;bottom:-11px;border-style:solid;border-width:12px 0 0 14px;border-color:' + T + ' transparent transparent transparent}' +
    '.btn:hover{transform:translateY(-2px)}' +
    '.btn .av{width:52px;height:52px;border:3px solid #fff}' +
    '.bt{display:flex;flex-direction:column;align-items:flex-start;line-height:1.25;text-shadow:0 1px 2px rgba(0,0,0,.18)}' +
    '.bt b{font-size:17px;font-weight:700}' +
    '.bt small{font-size:11.5px;font-weight:400;letter-spacing:.03em;margin-top:2px;display:flex;align-items:center;gap:4px}' +
    '.gl{width:13px;height:13px;flex:none}.cv{width:12px;height:12px;flex:none}' +
    '.btn.hide{display:none}' +
    'button:focus-visible{outline:3px solid ' + B + ';outline-offset:2px}' +
    /* ウィンドウ */
    '.win{position:fixed;right:20px;bottom:24px;z-index:2147483001;width:370px;height:min(620px,calc(100vh - 48px));background:#fdf9f3;border-radius:16px;box-shadow:0 12px 40px rgba(48,34,34,.28);display:none;flex-direction:column;overflow:hidden}' +
    '.win.open{display:flex}' +
    '.hd{background:' + T + ';color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}' +
    '.hd .tt{font-size:16px;flex:1;font-weight:700;line-height:1.3;min-width:0}' +
    '.hd .tt span,.hd small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.hd small{font-size:11.5px;font-weight:400;opacity:.95}' +
    '.hd .av{width:42px;height:42px}' +
    '.ib{background:rgba(255,255,255,.18);border:0;color:#fff;border-radius:64px;padding:0 10px;height:34px;font-size:12.5px;font-weight:700;cursor:pointer;white-space:nowrap;display:flex;align-items:center;gap:4px;flex:none}' +
    '.ib .gl{width:15px;height:15px}' +
    '.ib:hover{background:rgba(255,255,255,.3)}' +
    '.ib:focus-visible,.x:focus-visible{outline:3px solid #fff;outline-offset:1px}' +
    '.x{background:none;border:0;color:#fff;font-size:26px;line-height:1;cursor:pointer;width:40px;height:40px;margin:-8px -6px -8px 0}' +
    '.log{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:10px}' +
    '.av{flex:none;width:38px;height:38px;border-radius:50%;overflow:hidden;background:' + CONF.beige + ';color:' + B + ';display:flex;align-items:center;justify-content:center;font-weight:700;border:2px solid #fff;box-shadow:0 1px 3px rgba(48,34,34,.15)}' +
    '.av img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.av.hide{visibility:hidden;height:0}' +
    '.row{display:flex;gap:8px;align-items:flex-start;align-self:flex-start;max-width:92%}' +
    '.nm{font-size:11.5px;color:#7a6a62;margin:0 0 2px 2px}' +
    '.m{padding:10px 13px;border-radius:8px;font-size:14.5px;line-height:1.7;white-space:pre-wrap;word-break:break-word;color:' + CONF.ink + '}' +
    '.bot{background:#fff;border:1px solid #efe3d2;border-top-left-radius:2px}' +
    '.me{background:' + T + ';color:#fff;align-self:flex-end;max-width:86%;border-top-right-radius:2px}' +
    '.bot a{color:#1f8f90;font-weight:700}' +
    '.chips{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;margin-left:46px;max-width:calc(96% - 46px)}' +
    '.chip{border:1.5px solid ' + T + ';background:#fff;color:' + B + ';border-radius:64px;padding:8px 14px;font-size:13.5px;cursor:pointer;text-align:left;min-height:38px}' +
    '.chip:not(:disabled):hover{background:' + T + ';color:#fff}' +
    '.chip.sub{border-color:#cdbfae;color:#6b5d55}' +
    '.chip:disabled{opacity:.45;cursor:default}' +
    '.typing{display:flex;gap:5px;align-items:center;padding:14px 16px}' +
    '.typing i{width:7px;height:7px;border-radius:50%;background:' + T + ';opacity:.35;display:block}' +
    '@media(prefers-reduced-motion:no-preference){.typing i{animation:dot 1s infinite}.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}.m,.chips{animation:fi .25s ease}}' +
    '@keyframes dot{0%,60%,100%{opacity:.35;transform:none}30%{opacity:1;transform:translateY(-3px)}}' +
    '@keyframes fi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +
    '.ft{display:flex;gap:8px;padding:10px;background:#fff;border-top:1px solid #efe3d2}' +
    '.nt{margin:0;padding:0 12px 9px;background:#fff;font-size:11px;line-height:1.5;color:#7d8a91}.nt:empty{display:none}.tab .nt{font-size:13px;padding:0 max(24px,calc((100% - 860px)/2)) 12px}' +
    '.in{flex:1;border:1.5px solid #ddd0bf;border-radius:8px;padding:10px 12px;font-size:16px;outline:none;min-width:0;color:' + CONF.ink + '}' +
    '.in:focus{border-color:' + T + '}' +
    '.send{border:0;background:' + T + ';color:#fff;border-radius:64px;padding:0 18px;font-size:14px;font-weight:700;cursor:pointer;min-height:44px}' +
    /* 言語選択画面 */
    '.lang{position:absolute;inset:0;background:#fdf9f3;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;z-index:2}' +
    '.lang.show{display:flex}' +
    '.lang .av{width:96px;height:96px;border-width:4px}' +
    '.lang h2{margin:4px 0 0;font-size:24px;color:' + B + ';line-height:1.3}' +
    '.lang p{margin:0 0 6px;color:#6b5d55;font-size:14px;line-height:1.6}' +
    '.lgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:420px}' +
    '.lb{border:2px solid ' + T + ';background:#fff;color:' + B + ';border-radius:14px;padding:14px 10px;font-size:17px;font-weight:700;cursor:pointer;min-height:64px}' +
    '.lb:not(:disabled):hover,.lb.cur{background:' + T + ';color:#fff}' +
    '.lb small{display:block;font-size:11.5px;font-weight:400;margin-top:2px}' +
    '.lb:disabled{border-color:#ddd0bf;color:#a99a90;cursor:default}' +
    '.lx{position:absolute;top:10px;right:10px;background:none;border:0;font-size:26px;color:#6b5d55;cursor:pointer;width:44px;height:44px}' +
    '.win{position:fixed}' +
    '.body{position:relative;flex:1;display:flex;flex-direction:column;min-height:0}' +
    '@media(max-width:520px){.win{right:0;bottom:0;width:100%;height:100%;border-radius:0}.btn{right:12px;bottom:16px;height:58px;padding:0 16px 0 6px}.btn .av{width:46px;height:46px}.bt b{font-size:15px}.bt small{font-size:11px}}' +
    /* タブレット用（全画面・大きい文字） */
    '.tab .win{inset:0;width:100%;height:100%;border-radius:0;box-shadow:none}' +
    '.tab .hd{padding:16px 24px}' +
    '.tab .hd .tt{font-size:21px}.tab .hd small{font-size:13.5px}.tab .hd .av{width:52px;height:52px}' +
    '.tab .ib{height:42px;font-size:15px;padding:0 16px}' +
    '.tab .log{padding:22px max(24px,calc((100% - 860px)/2));gap:14px}' +
    '.tab .m{font-size:18px;padding:14px 18px}.tab .nm{font-size:13.5px}' +
    '.tab .av{width:48px;height:48px}' +
    '.tab .chips{margin-left:58px;gap:10px}' +
    '.tab .chip{font-size:17px;padding:12px 20px;min-height:52px}' +
    '.tab .ft{padding:14px max(24px,calc((100% - 860px)/2))}' +
    '.tab .in{font-size:18px;padding:14px 16px}.tab .send{font-size:17px;padding:0 26px;min-height:54px}' +
    '.tab .lang .av{width:130px;height:130px}.tab .lang h2{font-size:32px}.tab .lang p{font-size:17px}' +
    '.tab .lgrid{max-width:560px;gap:14px}.tab .lb{font-size:22px;min-height:84px}';

  var GLOBE = '<svg class="gl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>';
  var CHEV = '<svg class="cv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  function avHtml() {
    var safe = String(CONF.avatar).replace(/["<>]/g, '');
    return '<span class="av">' + (safe ? '<img src="' + safe + '" alt="">' : 'ち') + '</span>';
  }

  root.innerHTML = '<style>' + css + '</style><div class="wrap' + (TAB ? ' tab' : '') + '">' +
    (TAB ? '' : '<button class="btn" type="button">' + avHtml() + '<span class="bt"><b class="bl"></b><small class="bs"></small></span></button>') +
    '<div class="win" role="dialog">' +
    '<div class="hd">' + avHtml() + '<div class="tt"><span class="t1"></span><small class="t2"></small></div>' +
    '<button class="ib lbtn" type="button"></button>' +
    (TAB ? '<button class="ib hbtn" type="button"></button>' : '<button class="x" type="button">×</button>') +
    '</div>' +
    '<div class="body"><div class="log" aria-live="polite"></div>' +
    '<form class="ft"><input class="in" type="text"><button class="send" type="submit"></button></form><p class="nt"></p>' +
    '<div class="lang">' + (TAB ? '' : '<button class="lx" type="button">×</button>') + avHtml() +
    '<h2 class="lh"></h2><p class="lp"></p><div class="lgrid"></div></div></div>' +
    '</div></div>';

  var $ = function (s) { return root.querySelector(s); };
  var wrap = $('.wrap'), win = $('.win'), log = $('.log'), inp = $('.in'), btn = $('.btn'), langEl = $('.lang');
  var started = false, lastWho = '', gen = 0;

  function applyText() {
    if (btn) {
      /* 今の言語以外で使える言語を、その言語の文字で並べる（例：日本語の画面なら「English OK」） */
      var others = LANGS.filter(function (l) { return l.ready && l.id !== L; }).map(function (l) { return l.label; });
      var hint = others.length === 1 ? others[0] + ' OK' : others.join('・');
      btn.setAttribute('aria-label', U('launcher') + ' (' + hint + ')');
      $('.bl').textContent = U('launcher');
      $('.bs').innerHTML = GLOBE + '<span></span>';
      $('.bs span').textContent = hint;
    }
    win.setAttribute('aria-label', U('title'));
    $('.t1').textContent = U('title');
    $('.t2').textContent = U('sub');
    var cur = LANGS.filter(function (l) { return l.id === L; })[0];
    $('.lbtn').innerHTML = GLOBE + '<span></span>' + CHEV;
    $('.lbtn span').textContent = cur ? cur.label : U('lang');
    $('.lbtn').setAttribute('aria-label', U('lang') + ': ' + (cur ? cur.label : ''));
    if (TAB) $('.hbtn').textContent = U('home'); else $('.x').setAttribute('aria-label', U('close'));
    inp.placeholder = U('placeholder');
    $('.nt').textContent = U('logNote') || '';
    inp.setAttribute('aria-label', U('placeholder'));
    $('.send').textContent = U('send');
    var ready = LANGS.filter(function (l) { return l.ready; });
    $('.lh').textContent = TAB ? ready.map(function (l) { return l.welcome; }).join(' / ') : U('welcome');
    $('.lp').textContent = TAB ? ready.map(function (l) { return l.choose; }).join('\n') : U('chooseLang');
    $('.lp').style.whiteSpace = 'pre-line';
    var grid = $('.lgrid');
    grid.innerHTML = '';
    ready.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'lb' + (l.id === L && !TAB ? ' cur' : '');
      b.textContent = l.label;
      b.onclick = function () { setLang(l.id); };
      grid.appendChild(b);
    });
  }

  function showLang(on) {
    langEl.classList.toggle('show', on);
    if (TAB) root.querySelectorAll('.hd .ib').forEach(function (b) { b.style.visibility = on ? 'hidden' : ''; });
  }

  function setLang(id) {
    track('lang', (LANGS.filter(function (l) { return l.id === id; })[0] || {}).label || id);
    L = id;
    if (!TAB) { try { localStorage.setItem('oneChatLang', id); } catch (e) {} }
    applyText();
    showLang(false);
    restart();
  }

  function restart() {
    gen++;
    queue = Promise.resolve();
    log.innerHTML = '';
    lastWho = '';
    home();
  }

  function scroll() {
    try { log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' }); } catch (e) { log.scrollTop = log.scrollHeight; }
  }

  /* 表示の順番待ち：ボットの発言は「入力中…」を挟んで1つずつ出す */
  var queue = Promise.resolve();
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function later(fn) {
    var g = gen;
    queue = queue.then(function () { if (g === gen) return fn(); }).catch(function () {});
  }

  function renderText(el, text) {
    text = fill(text);
    var re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, last = 0, m;
    while ((m = re.exec(text))) {
      el.appendChild(document.createTextNode(text.slice(last, m.index)));
      var a = document.createElement('a');
      a.href = m[2]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = m[1];
      el.appendChild(a);
      last = re.lastIndex;
    }
    el.appendChild(document.createTextNode(text.slice(last)));
  }

  function botRow(withName) {
    var el = document.createElement('div');
    el.className = 'row';
    var first = lastWho !== 'bot';
    var tmp = document.createElement('span');
    tmp.innerHTML = avHtml();
    var av = tmp.firstChild;
    if (!first) av.className += ' hide';
    el.appendChild(av);
    var col = document.createElement('div');
    if (first && withName) {
      var nm = document.createElement('div');
      nm.className = 'nm';
      nm.textContent = U('name');
      col.appendChild(nm);
    }
    el.appendChild(col);
    return { el: el, col: col };
  }

  function render(text, who) {
    if (who === 'me') log.querySelectorAll('.chip').forEach(function (x) { x.disabled = true; });
    var d = document.createElement('div');
    d.className = 'm ' + who;
    renderText(d, text);
    if (who === 'bot') {
      var row = botRow(true);
      row.col.appendChild(d);
      log.appendChild(row.el);
    } else {
      log.appendChild(d);
    }
    lastWho = who;
    scroll();
  }

  function say(text, who) {
    who = who || 'bot';
    if (who === 'me') { render(text, 'me'); return; }
    later(function () {
      var row = botRow(false);
      var dots = document.createElement('div');
      dots.className = 'm bot typing';
      dots.innerHTML = '<i></i><i></i><i></i>';
      row.col.appendChild(dots);
      log.appendChild(row.el);
      scroll();
      return wait(550 + Math.min(text.length * 6, 650)).then(function () {
        row.el.remove();
        render(text, 'bot');
      });
    });
  }

  function chips(list) {
    later(function () { return wait(200).then(function () { showChips(list); }); });
  }
  function showChips(list) {
    var w = document.createElement('div');
    w.className = 'chips';
    list.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (c.sub ? ' sub' : '');
      b.textContent = c.label;
      b.onclick = c.go;
      w.appendChild(b);
    });
    log.appendChild(w);
    lastWho = 'chips';
    scroll();
  }

  /* ===== 利用ログ（Googleスプレッドシートへ記録） =====
     CONF.logUrl が空のときは何も送りません。
     電話番号・メールアドレス・長い数字は送る前に「＊＊＊」に置き換えます。 */
  var LOG_MAX = 80, logCount = 0;
  var SID = (function () {
    var s = '';
    try { s = sessionStorage.getItem('scSid') || ''; } catch (e) {}
    if (!s) {
      s = Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 7);
      try { sessionStorage.setItem('scSid', s); } catch (e) {}
    }
    return s;
  })();
  function mask(s) {
    return String(s == null ? '' : s)
      .replace(/[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/g, '＊＊＊')
      .replace(/[0-9０-９][0-9０-９\-－ー‐ 　()（）]{8,}[0-9０-９]/g, '＊＊＊')
      .replace(/[0-9０-９]{7,}/g, '＊＊＊')
      .slice(0, 200);
  }
  function qLabel(id) {
    var x = QA.filter(function (o) { return o.id === id; })[0];
    return x ? id + '｜' + (x.q.ja || x.q.en) : id;
  }
  function track(type, data, result) {
    if (!CONF.logUrl || logCount >= LOG_MAX) return;
    logCount++;
    var demo = /github\.io$|localhost|127\.0\.0\.1/.test(location.hostname);
    var p = {
      site: CONF.siteId || '', place: TAB ? 'タブレット' : (demo ? 'テスト' : 'Webサイト'),   /* タブレット用の画面は、GitHubのページでも「タブレット」として記録する */
      lang: L, sid: SID, type: type, data: mask(data), result: mask(result || ''),
      page: location.hostname + location.pathname
    };
    try {
      fetch(CONF.logUrl, { method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(p) }).catch(function () {});
    } catch (e) {}
  }

  function q(x) { return x.q[L] || x.q.en; }
  function a(x) { return x.a[L] || x.a.en; }
  function qChip(x) { return { label: q(x), go: function () { answer(x); } }; }
  function backChip() { return { label: U('back'), sub: true, go: function () { say(U('back'), 'me'); home(); } }; }

  function menu() {
    chips(CAT_IDS.map(function (id) {
      var label = U('cats')[id];
      return { label: label, go: function () { say(label, 'me'); showCat(id); } };
    }));
  }

  function showCat(id) {
    track('cat', (UI.ja.cats && UI.ja.cats[id]) || id);
    say(U('pick'));
    var inCat = QA.filter(function (x) { return x.cat === id; });
    var list = inCat.filter(function (x) { return x.top; }).map(qChip);
    var rest = inCat.filter(function (x) { return !x.top; });
    if (rest.length) {
      list.push({ label: U('more'), sub: true, go: function () {
        say(U('more'), 'me');
        say(U('morePick'));
        chips(rest.map(qChip).concat([backChip()]));
      } });
    }
    list.push(backChip());
    chips(list);
  }

  function answer(x, silent) {
    if (!silent) say(q(x), 'me');
    if (!silent) track('answer', qLabel(x.id));
    say(a(x));
    say(U('solved'));
    chips([
      { label: U('yes'), go: function () { say(U('yes'), 'me'); track('yes', qLabel(x.id)); say(U('thanks')); menu(); } },
      { label: U('no'), sub: true, go: function () { say(U('no'), 'me'); track('no', qLabel(x.id)); contact(); } }
    ]);
  }

  function contact() {
    say(TAB ? U('contactTablet') : U('contactWeb'));
    menu();
  }

  function home() {
    say(U('greet'));
    menu();
  }

  /* あいさつ・お礼だけの入力には、検索せずに返事をする */
  var GREET_RE = /^(こんにちは|こんにちわ|こんばんは|こんばんわ|おはよう(ございます)?|はじめまして|よろしく(おねがいします|お願いします|おねがいいたします|お願いいたします)?|もしもし|はいさい|hello|hi|hey|hiya|goodmorning|goodafternoon|goodevening)$/;
  var THANKS_RE = /^(ありがとう(ございます|ございました)?|ありがと|どうも(ありがとう(ございます|ございました)?)?|thanks?(alot|so much|somuch)?|thankyou(verymuch|somuch)?|thx|ty)$/;
  function smallTalk(text) {
    var t = normJa(text).replace(/[~〜♪☆★…]+/g, '').replace(/(さん|ちゃん|さま|様)$/, '');
    if (GREET_RE.test(t)) return 'greet';
    if (THANKS_RE.test(t)) return 'thanks';
    return '';
  }
  /* 入力した言葉が、1つの回答のキーワードとまったく同じなら、その回答を返す */
  function exactKw(text, lang) {
    var en = lang === 'en';
    var t = en ? normEn(text).trim() : normJa(text);
    if (!t) return null;
    var hit = index(lang).filter(function (o) { return o.kw.some(function (k) { return k.trim() === t; }); });
    return hit.length === 1 ? hit[0].x : null;
  }

  function ask(text) {
    say(text, 'me');
    var st = smallTalk(text);
    if (st) {
      track('free', text, st === 'greet' ? 'あいさつ' : 'お礼');
      say(U(st === 'greet' ? 'greetReply' : 'thanksReply'));
      menu();
      return;
    }
    var ex = exactKw(text, L);
    if (ex) {
      track('free', text, '回答：' + qLabel(ex.id));
      answer(ex, true);
      return;
    }
    var r = search(text, L);
    /* 今の言語で見つからないときは、ほかの言語の言葉でも探す（英語画面で日本語を入力した場合など） */
    if (!r.length) {
      LANGS.forEach(function (l) { if (!r.length && l.ready && l.id !== L) r = search(text, l.id); });
    }
    if (r.length && (r.length === 1 || r[0].s >= r[1].s * 1.5) && r[0].s >= 6) {
      track('free', text, '回答：' + qLabel(r[0].x.id));
      answer(r[0].x, true);
    } else if (r.length) {
      track('free', text, '候補：' + r.map(function (o) { return o.x.id; }).join(', '));
      say(U('maybe'));
      var list = r.map(function (o) { return qChip(o.x); });
      list.push({ label: U('none'), sub: true, go: function () { say(U('none'), 'me'); track('nohit', text, '候補に該当なし'); contact(); } });
      chips(list);
    } else {
      track('free', text, '答えられなかった');
      say(U('nohit'));
      chips([{ label: U('askStaff'), sub: true, go: function () { say(U('askStaff'), 'me'); contact(); } }]);
      menu();
    }
  }

  function toggle(open) {
    win.classList.toggle('open', open);
    if (btn) btn.classList.toggle('hide', open);
    if (open && !started) { started = true; track('open', ''); home(); }
    if (open && !TAB) setTimeout(function () { inp.focus(); }, 50);
    if (!open && btn) btn.focus();
  }

  /* タブレット：一定時間さわらないと言語選択画面に戻る */
  var idleTimer = null;
  function touch() {
    if (!TAB) return;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      gen++; queue = Promise.resolve(); log.innerHTML = ''; lastWho = ''; inp.value = '';
      showLang(true);
    }, IDLE_MS);
  }

  if (btn) btn.onclick = function () { toggle(true); };
  if (!TAB) {
    $('.x').onclick = function () { toggle(false); };
    $('.lx').onclick = function () { showLang(false); };
    win.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
  } else {
    $('.hbtn').onclick = function () { touch(); restart(); };
  }
  $('.lbtn').onclick = function () { touch(); applyText(); showLang(true); };
  $('.ft').onsubmit = function (e) {
    e.preventDefault();
    touch();
    var v = inp.value.trim();
    if (!v) return;
    inp.value = '';
    ask(v);
  };
  ['pointerdown', 'keydown'].forEach(function (ev) { root.addEventListener(ev, touch, true); });

  applyText();
  if (TAB) {
    win.classList.add('open');
    started = true;
    showLang(true);
  }

  /* デモページ用 */
  window.ONEChatbot = {
    open: function () { toggle(true); }, data: QA, cats: CAT_IDS, ui: UI, langs: LANGS,
    search: function (t, l) { return search(t, l || L); }, setLang: setLang, mode: MODE, fill: fill
  };
})();
