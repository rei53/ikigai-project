// IKIGAIプロジェクト 講座・スケジュール データ
// ここを編集するだけで、トップページの「スケジュール」「募集中の講座」と
// 予約詳細ページ（booking.html）の内容が両方とも更新されます。
//
// bookingType: "internal"（このサイトのフォームで予約）/ "external"（会場に直接申し込み）
// timeOfDay: "morning"（朝ヨガ）/ "evening"（夜ヨガ）/ null（該当なし）
// amount はinternalのみ使用（表示・整合性確認用の数値。決済に使う金額の正はApps Script側のCOURSE_PRICESで、
// 料金を変更するときは両方書き換える必要があります）
// status: "open"（募集中）/ "few"（残りわずか）/ "closed"（締切）

// 法泉寺「大人の隠れ家」の内容（複数日程で共通）
const HOSENJI_TEMPLATE = {
  category: 'tera-yoga',
  target: '個人向け',
  bookingType: 'internal',
  timeOfDay: null,
  oneOff: true,
  name: '寺ヨガ（法泉寺・大人の隠れ家）',
  venue: '法泉寺 座禅堂',
  scheduleText: '動くことからはじまる、心を整える60分',
  time: '9:30〜10:30',
  capacity: '定員10名',
  price: '1回 2,000円',
  amount: 2000,
  videoAddonPrice: 1000,
  image: 'images/hosenji-class.jpg',
  catch: '動くことからはじまる、心を整える60分。',
  description: '静かな座禅堂で、呼吸に意識を向けながら身体を心地よく動かします。\n忙しい毎日でこわばった身体をゆるめ、思考を手放し、本来の自分へと還る時間。\n街なかにありながら、静寂に包まれる特別な朝を過ごしませんか。',
  items: ['体を動かすマインドフルネスヨーガ'],
  belongings: ['ヨガマット または バスタオル', '飲み物'],
  status: 'open'
};

// 西方寺「大人の寺子屋」の内容（複数日程で共通）。開催時刻は回によって変わるため、
// 違う場合は日程の行で time を上書きする。
const SAIHOJI_TEMPLATE = {
  category: 'tera-yoga',
  target: '個人向け',
  bookingType: 'internal',
  timeOfDay: null,
  oneOff: true,
  name: '寺ヨガ（西方寺・大人の寺子屋）',
  venue: '西方寺 ご本堂',
  scheduleText: 'お茶をいただくことからはじまる、心を整える90分',
  time: '9:30〜11:00',
  capacity: '定員10名',
  price: '1回 2,000円',
  amount: 2000,
  videoAddonPrice: 1000,
  image: 'images/saihoji-class.jpg',
  catch: 'お茶をいただくことからはじまる、心を整える90分。',
  description: '季節のお茶を一口いただき、心と身体をゆるやかに日常から離していきます。\n静かなご本堂で、ジョン・カバットジン博士のマインドフルネス瞑想、季節の呼吸法、そして無理のないアーサナを通して、自分自身と丁寧に向き合う時間。\n学び、味わい、整える。そんな大人のための寺子屋です。',
  items: ['季節のお茶', 'ジョン・カバットジン博士のマインドフルネス瞑想', '季節の呼吸法', 'やさしいアーサナ（1〜2ポーズ）'],
  belongings: ['特にありません', '着替え・ヨガマット不要', '普段着のまま、そのままお越しください'],
  status: 'open'
};

// 法泉寺「ママのためのYOGA with kids」の内容（複数日程で共通）。持ち物・金額は大人の寺ヨガと同じ。
const HOSENJI_MAMA_TEMPLATE = {
  category: 'tera-yoga',
  target: '個人向け',
  bookingType: 'internal',
  timeOfDay: null,
  oneOff: true,
  name: 'ママのためのYOGA with kids（法泉寺）',
  // お申し込みフォームで、大人の人数とお子さまの人数・年齢・性別をお聞きする
  withKids: true,
  venue: '法泉寺 座禅堂',
  scheduleText: 'お子さんと一緒に参加できる45分',
  time: '10:45〜11:30',
  capacity: '定員10組',
  price: '1回 2,000円',
  amount: 2000,
  videoAddonPrice: 1000,
  image: 'images/mama-yoga-bear-lawn.jpg',
  catch: 'ママ（パパ）の笑顔は、子どもにとって最高の「安心基地」。',
  description: 'お子さんを連れてご参加いただけるクラスです。\n泣いても、動き回っても大丈夫。静かな座禅堂で、まずはママ自身の呼吸と身体に意識を向ける時間を過ごします。\nお子さんも一緒に楽しめる動きを取り入れながら、無理のないペースで進めます。',
  items: ['ママのためのヨーガ（お子さんと一緒に）'],
  belongings: ['ヨガマット または バスタオル', '飲み物'],
  status: 'open'
};

// 寺ヨガ（法泉寺・西方寺）の日程はここには書かない。スプレッドシートの「日程」タブから読み込む（下の loadCourses）。
const COURSES = [
  {
    id: 'kodomo-yoga-event-summer',
    category: 'kodomo-yoga',
    target: '個人向け',
    bookingType: 'external',
    timeOfDay: 'morning',
    oneOff: true,
    name: 'こどもヨーガ「大きなカブ劇場」（サンサン館みき）',
    venue: 'サンサン館みき 和室大広間（7F）',
    scheduleText: '単発イベント（不定期開催）',
    nextDate: '2026-09-27',
    nextDateText: '2026年9月27日（日）',
    time: '10:00〜11:00',
    capacity: '定員15組',
    price: '1回 880円（お子さま1名につき）',
    image: 'images/kodomo-yoga-kabu-theater.jpg',
    catch: 'なりきり、ひっぱり、つながる！',
    description: '大きなカブの物語になりきって、なりきり・ひっぱり・つながる動きを楽しむ、小学生対象のこどもヨーガ単発イベントです。物語の世界で身体を動かしながら、「自分を感じる」時間と生きる力を育みます。',
    facilityNote: 'サンサン館みき（TEL：<a href="tel:0878910333" style="color:var(--sage-dark); font-weight:700;">087-891-0333</a>）へ直接お申し込みください（講座No.T-73）。',
    status: 'open'
  },
  {
    id: 'isu-yoga-sansan-1004',
    category: 'isu-yoga',
    target: '個人向け',
    bookingType: 'external',
    timeOfDay: 'morning',
    oneOff: true,
    name: 'いすヨーガ（サンサン館みき）季節イベント',
    venue: 'サンサン館みき',
    scheduleText: '季節イベント（単発開催）',
    nextDate: '2026-10-04',
    nextDateText: '2026年10月4日（日）',
    time: '10:00〜11:00',
    capacity: '開催告知にてご案内',
    price: '1,210円',
    image: 'images/isu-yoga.png',
    catch: '姿勢が変われば、未来が変わる',
    description: '脚はからだ全体の土台、背骨は神経や脳にまで影響する大切な部分と言われています。無理のない優しい動きで姿勢を整え、いつまでも元気に歩ける「しなやかな身体」へ。心身ともにスッキリ軽くなる体験を、ぜひ一緒に味わいましょう。膝・腰が気になる方も大歓迎！それぞれのペースで楽しみましょう。',
    facilityNote: 'サンサン館みきの窓口・予約システムより直接お申し込みください（講座No.T-88）。',
    status: 'open'
  },
  {
    id: 'isu-yoga-living-culture',
    category: 'isu-yoga',
    target: '個人向け',
    bookingType: 'external',
    timeOfDay: 'morning',
    name: 'いすヨーガ（リビングカルチャー高松）',
    venue: 'リビングカルチャーセンター 高松校',
    scheduleText: '毎月第1水曜日・10:00〜11:00',
    nextDate: '2027-01-06',
    nextDateText: '2027年1月6日（水）開講',
    time: '10:00〜11:00',
    capacity: '定員はお問い合わせください',
    price: '体験1回 1,650円（教材費なし）',
    image: 'images/isu-yoga-living.jpg',
    catch: '椅子に座って、無理なく心と体を整える。',
    description: 'いすに座ったまま、ゆったりした呼吸に合わせて体を動かします。難しいポーズや激しい動きはないので、体がかたい方、運動が苦手な方も気軽に始められます。\n肩・背中・腰まわりを心地よく伸ばして、こわばりをほぐす時間に。ゆっくり感じながら動くことで、体の内側の感覚「内受容感覚」を育て、ゆらぎにくい心と体へ。\n\n※体験後、そのまま途中入会もできます。\n\n所在地：香川県高松市丸亀町6-1 フェスタ1ビル3階',
    belongings: ['動きやすい服装', 'タオル', '飲み物'],
    facilityNote: 'リビングカルチャーセンター高松校（TEL：<a href="tel:0878111777" style="color:var(--sage-dark); font-weight:700;">087-811-1777</a>）の窓口・カルチャー会員申し込みより直接お申し込みください。詳細は<a href="https://culture.takalivi.com/course" target="_blank" rel="noopener" style="color:var(--sage-dark); font-weight:700;">公式サイト</a>をご確認ください。',
    status: 'open'
  },
  {
    id: 'mindfulness-sansan-thursday',
    category: 'mindfulness-yoga',
    target: '個人向け',
    bookingType: 'external',
    timeOfDay: 'morning',
    name: '朝のマインドフルネスヨーガ ～新しい自分を整える習慣～（サンサン館みき）',
    venue: 'サンサン館みき 健康増進室（3F）',
    scheduleText: '毎週木曜日',
    nextDate: '2026-10-01',
    nextDateText: '毎週木曜日',
    time: '9:00〜10:00',
    capacity: '開催告知にてご案内',
    price: 'サンサン館みきへご確認ください（全11回）',
    image: 'images/sansan-morning-crescent.jpg',
    catch: '新しい自分を整える習慣',
    description: '呼吸に意識を向けながら、ゆったりと身体を動かし、からだと心を整えていくヨガクラスです。ポーズの完成を目指すのではなく、今の自分の状態に気づき、無理なく整えていくことを大切にします。初心者の方や体力に不安のある方も安心してご参加いただけます。\n朝は、からだと心が最もリセットしやすい時間帯。この時間に整えておくことで、一日を美しい姿勢と穏やかな気持ちで過ごしやすくなります。新しい朝の習慣をはじめてみませんか。\n※途中入会も可能です。お気軽にお問い合わせください。\n\n【10月期日程（全11回・決定）】第1回10/1、第2回10/8、第3回10/15、第4回10/22、第5回11/5、第6回11/12、第7回11/19、第8回11/26、第9回12/3、第10回12/10、第11回12/17',
    belongings: ['運動のできる服装', 'タオル', '飲み物'],
    facilityNote: 'サンサン館みき（TEL：<a href="tel:0878910333" style="color:var(--sage-dark); font-weight:700;">087-891-0333</a>）へ直接お申し込みください（講座No.208）。',
    status: 'open'
  },
  {
    id: 'mindfulness-sansan-evening',
    category: 'mindfulness-yoga',
    target: '個人向け',
    bookingType: 'external',
    timeOfDay: 'evening',
    name: '夜のマインドフルネスヨーガ（サンサン館みき）',
    venue: 'サンサン館みき',
    scheduleText: '隔週・第1/3月曜日',
    nextDate: '2026-10-05',
    nextDateText: '2026年10月5日（月）〜',
    time: '18:00〜19:00',
    capacity: '開催告知にてご案内',
    price: '8,470円（全7回）',
    image: 'images/yoru-yoga.jpg',
    catch: '新月を過ぎた静かな夜に。リセットから始まる、新しい自分',
    description: '新月を過ぎて月が満ち始め、新しいことをスタートさせるのに最適なタイミング。夏の間に溜まった疲れや緊張を一度リセットし、心と体に心地よい習慣を取り入れてみませんか？マインドフルネスヨーガはやさしい呼吸と動きで脳の緊張をゆるめ、心地よい深い睡眠へと導きます。\n\n本講座「夜のマインドフルネスヨーガ ～週の始まりを軽やかに。ぐっすり眠れるカラダへ～」は、一週間の始まりにたまった心とからだの緊張を、心地よい動きと呼吸でやさしくゆるめます。隔週開催（第1・3月曜日）で、初めての方も安心してご参加いただけます。\n\n【本講座日程（全7回・決定）】第1回10/5、第2回10/19、第3回11/2、第4回11/16、第5回11/30、第6回12/7、第7回12/14',
    items: ['本講座：隔週・第1/3月曜日 18:00〜19:00・8,470円（全7回・講座No.212）'],
    facilityNote: 'サンサン館みき（TEL：<a href="tel:0878910333" style="color:var(--sage-dark); font-weight:700;">087-891-0333</a>）へ直接お申し込みください。',
    status: 'open'
  },
  {
    id: 'mindfulness-living-culture',
    category: 'mindfulness-yoga',
    target: '個人向け',
    bookingType: 'external',
    timeOfDay: 'morning',
    name: 'マインドフルネスヨーガ（リビングカルチャー高松・朝ヨガ）',
    venue: 'リビングカルチャーセンター 高松校',
    scheduleText: '奇数週の月曜日・10:30〜12:00',
    nextDate: '2026-08-24',
    nextDateText: '日程は公式サイトで「マインドフルネス」を検索してご確認ください',
    time: '10:30〜12:00',
    capacity: '定員12名',
    price: '1回 1,650円',
    image: 'images/mindfulness-side-stretch.jpg',
    catch: '情報があふれる毎日に、心の筋トレを。',
    description: '情報があふれる毎日に、心の筋トレを。\nゆっくり感じながら動き、体の内側の感覚「内受容感覚」を磨き、ゆらぎにくい心と体へ。\n\n所在地：香川県高松市丸亀町6-1 フェスタ1ビル3階',
    facilityNote: 'リビングカルチャーセンター高松校（TEL：<a href="tel:0878111777" style="color:var(--sage-dark); font-weight:700;">087-811-1777</a>）の窓口・カルチャー会員申し込みより直接お申し込みください。詳細は<a href="https://culture.takalivi.com/course" target="_blank" rel="noopener" style="color:var(--sage-dark); font-weight:700;">公式サイト</a>をご確認ください。',
    status: 'few'
  },
  {
    id: 'mindfulness-setouchi-fitness',
    category: 'mindfulness-yoga',
    target: '個人向け',
    bookingType: 'external',
    timeOfDay: 'evening',
    name: 'マインドフルネスヨーガ（瀬戸内フィットネス・夜ヨガ）',
    venue: '瀬戸内フィットネス（瀬戸内スイミングスクール内）',
    scheduleText: '毎週木曜日・18:00〜19:00',
    nextDate: '2026-10-01',
    nextDateText: '毎週木曜日',
    time: '18:00〜19:00',
    capacity: '瀬戸内フィットネスへご確認ください',
    price: '瀬戸内フィットネスへご確認ください',
    image: 'images/yoru-yoga.jpg',
    description: '心身を整えるマインドフルネスを取り入れた、1日の終わりのヨーガです。\n\n※月初・月末は施設休館のためお休みの場合があります。詳しくは瀬戸内フィットネスへご確認ください。\n\n所在地：〒761-1701 香川県高松市香川町大野170番地5',
    facilityNote: '瀬戸内フィットネス（瀬戸内スイミングスクール内／TEL：<a href="tel:0878884341" style="color:var(--sage-dark); font-weight:700;">087-888-4341</a>）の会員申し込み・フロントより直接お申し込みください。',
    status: 'open'
  },
  {
    id: 'mindfulness-takamatsu-school',
    category: 'mindfulness-yoga',
    target: '個人向け',
    bookingType: 'external',
    timeOfDay: 'morning',
    name: 'マインドフルネス・ヨーガ（高松校・本講座）',
    venue: '高松校',
    scheduleText: '第1・3・5週月曜開催（祝日・休館日を除く）・全6回',
    nextDate: '2026-11-02',
    nextDateText: '2026年11月2日（月）〜 次回クール',
    time: '10:30〜12:00',
    capacity: '開催告知にてご案内',
    price: '開催告知にてご案内',
    image: 'images/mindfulness-side-stretch.jpg',
    description: '本講座（全6回）。第1・3・5週の月曜日に開催（祝日・休館日を除く）。\n\n【現行クール（全6回）】7/6、8/3、8/31、9/7、10/5、10/19\n【次回クール】11/2〜',
    facilityNote: '高松校（講座No.7630）へ直接お申し込みください。',
    status: 'open'
  }
];

// セルフケア動画の視聴期間の案内（トップ・予約ページに反映されます）。
// 期限を決めて募集するときは、ここを `現在の視聴期限は10月14日（水）までです。期限はお申し込み時期にかかわらず全員共通です。`
// のように書き換え、メール文面用の SELF_CARE_VIDEO_VIEWING_NOTE（gas/Config.gs）も同じ文に合わせて、
// Apps Scriptを貼り替えて再デプロイしてください。
// 今回の募集の視聴期限。次の募集では、ここと gas/Config.gs の SELF_CARE_VIDEO_DEADLINE を書き換える。
const VIDEO_DEADLINE_DATE = '2027-01-24';
const VIDEO_DEADLINE_TEXT = (function () {
  const [y, m, d] = VIDEO_DEADLINE_DATE.split('-').map(Number);
  const week = ['日', '月', '火', '水', '木', '金', '土'][new Date(y, m - 1, d).getDay()];
  return `${m}月${d}日（${week}）`;
})();
const VIDEO_VIEWING_PERIOD = `視聴期限 ${VIDEO_DEADLINE_TEXT}まで`;
const VIDEO_VIEWING_NOTE = `現在の視聴期限は${VIDEO_DEADLINE_TEXT}までです。期限はお申し込み時期にかかわらず全員共通です。`;

// セルフケア動画の単独お申し込み。
// standalone: true は日付を持たない商品の目印。スケジュール表と募集中カードからは外し、
// トップページの専用セクションと予約ページからのみ申し込めるようにしている。
// priceTiers の金額は表示用で、決済に使う金額の正は Apps Script側の SELF_CARE_VIDEO_TIERS。
COURSES.push({
  id: 'self-care-video',
  category: 'self-care-video',
  target: '個人向け',
  bookingType: 'internal',
  standalone: true,
  timeOfDay: null,
  name: 'セルフケア動画「パパっと姿勢・太陽礼拝・呼吸法」（8分×2本）',
  venue: 'オンライン（動画視聴）',
  scheduleText: 'いつでもお申し込みいただけます',
  nextDate: null,
  nextDateText: 'いつでもお申し込みいただけます',
  time: VIDEO_VIEWING_PERIOD,
  capacity: '定員なし',
  price: '1,000円〜2,500円（受講状況により異なります）',
  priceTiers: [
    { id: 'tera', label: '寺ヨガ（法泉寺・西方寺）を受講中の方', amount: 1000, note: '受講者価格' },
    { id: 'other', label: 'その他のレッスンを受講中の方', amount: 1500 },
    { id: 'none', label: 'レッスンを受講していない方', amount: 2500 }
  ],
  image: 'images/self-care-video-2027-01.jpg',
  catch: '8分で、パパっと整える朝。',
  description: `「パパっと姿勢」「太陽礼拝」「呼吸法」を、8分にまとめました。朝のうちに整えておくと、一日を軽やかに過ごしやすくなります。\n同じ内容を2本ご用意しました。①は斜め向きで動きが見やすく、シャバーサナの姿勢の作り方もお伝えしています。②は正面から、少し短めに。はじめての方は①からどうぞ。お申し込みの方は、2本ともご覧いただけます。\n無理なく、ご自身の呼吸で心地よく動いてくださいね。\n\n${VIDEO_VIEWING_NOTE}\n視聴URLと注意事項は、ご入金の確認後に公式LINEよりお送りします。`,
  items: ['パパっと姿勢', '太陽礼拝', '呼吸法', '8分×2本（①斜め向き・シャバーサナの作り方つき／②正面から短め）', VIDEO_VIEWING_PERIOD],
  belongings: ['ヨガマット または バスタオル（お持ちの方）'],
  status: 'open'
});

// 寺ヨガ（法泉寺・西方寺）の日程は、予約システムのスプレッドシート「日程」タブで管理している。
// Apps Scriptから今日以降の日程を受け取り、会場ごとのテンプレートと組み合わせて COURSES に加える。
const TERA_YOGA_TEMPLATES = {
  hosenji: HOSENJI_TEMPLATE,
  saihoji: SAIHOJI_TEMPLATE,
  'hosenji-mama': HOSENJI_MAMA_TEMPLATE
};

// 回ごとに内容が違うときは、講座ID（tera-yoga-会場-YYYYMMDD）をキーにして上書きする。
// ここに書いた項目だけが差し替わり、書かなかった項目は会場のテンプレートのままになる。
const COURSE_OVERRIDES = {
  'tera-yoga-saihoji-20261107': {
    catch: 'レーズン1粒から始まる、お寺の朝時間。',
    scheduleText: '味わうことからはじまる、心を整える90分',
    description: '「マインドフルネスって、これでいいの？」\nそう感じたことはありませんか。\n\n正解を探さなくていい時間です。眠くなったら「眠くなっているな」、退屈だと思ったら「退屈だと思っているな」。そう気づけることが、マインドフルネスの第一歩です。\n\n秋の朝、お寺で、これまでにない「味わう」体験を。初めての方も安心してご参加いただけます。',
    items: [
      'マインドフルネス・イーティング（レーズン1粒を五感で味わう）',
      '感じたことを分かち合う、寺子屋の時間',
      '秋の呼吸法と、やさしいポーズ'
    ]
  }
};

function formatNextDateText(date) {
  const [y, m, d] = date.split('-').map(Number);
  const week = ['日', '月', '火', '水', '木', '金', '土'][new Date(y, m - 1, d).getDay()];
  return `${y}年${m}月${d}日（${week}）`;
}

// 日程を読み込んで COURSES を完成させる。読み込めなかった場合も寺ヨガ以外の講座は表示できるよう、
// 失敗を投げずに { scheduleLoaded: false } を返す。
function loadCourses(scriptUrl) {
  return fetch(scriptUrl + '?action=schedule')
    .then(r => r.json())
    .then(res => {
      if (!res.ok || !Array.isArray(res.result)) throw new Error('schedule');
      res.result.forEach(item => {
        const template = TERA_YOGA_TEMPLATES[item.venue];
        if (!template) return;
        COURSES.push({
          ...template,
          id: item.id,
          nextDate: item.date,
          nextDateText: formatNextDateText(item.date),
          time: item.time || template.time,
          status: item.status || template.status,
          ...(COURSE_OVERRIDES[item.id] || {})
        });
      });
      return true;
    })
    .catch(() => false)
    .then(scheduleLoaded => {
      finalizeCourses();
      return { scheduleLoaded };
    });
}

function finalizeCourses() {
  // 日付が近い順に並び替え（日付を持たない単独申し込みは末尾へ）
  COURSES.sort((a, b) => {
    if (!a.nextDate) return 1;
    if (!b.nextDate) return -1;
    return new Date(a.nextDate) - new Date(b.nextDate);
  });

  // oneOff（単発開催）の講座は、開催日を過ぎたら自動的にスケジュールから外す
  // （毎週／隔週などの継続講座は nextDate が「次回の目安日」でしかないため対象外）
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = COURSES.length - 1; i >= 0; i--) {
    if (COURSES[i].oneOff && new Date(COURSES[i].nextDate + 'T00:00:00') < today) {
      COURSES.splice(i, 1);
    }
  }
}
