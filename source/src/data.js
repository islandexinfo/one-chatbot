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
