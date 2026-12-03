import { JapaneseSentence } from './types';

export const N4_SENTENCE_BANK: JapaneseSentence[] = [
  {
    "kanji": "日本の春はとても綺麗です",
    "kana": "にほんのはるはとてもきれいです",
    "furigana": "日本[にほん]の春[はる]はとても綺麗[きれい]です",
    "translation": "Spring in Japan is very beautiful.",
    "distractors": ["Autumn in Japan is very beautiful.", "Spring in Japan is not very beautiful."],
    "wordBank": [
      { "ja": "日本", "furigana": "日本[にほん]", "en": "Japan" },
      { "ja": "の", "furigana": "の", "en": "of / 's" },
      { "ja": "春", "furigana": "春[はる]", "en": "Spring" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "とても", "furigana": "とても", "en": "very" },
      { "ja": "綺麗です", "furigana": "綺麗[きれい]です", "en": "is beautiful" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "汚いです", "furigana": "汚[きたな]いです", "en": "is dirty" }
    ]
  },
  {
    "kanji": "明日は友達と映画を見に行きます",
    "kana": "あしたはともだちとえいがをみにいきます",
    "furigana": "明日[あした]は友達[ともだち]と映画[えいが]を見[み]に行[い]きます",
    "translation": "Tomorrow I will go to see a movie with my friend.",
    "distractors": ["Tomorrow I will go to see a movie alone.", "Today I will go to see a movie with my friend."],
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "Tomorrow" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "と", "furigana": "と", "en": "with" },
      { "ja": "映画", "furigana": "映画[えいが]", "en": "movie" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見に", "furigana": "見[み]に", "en": "to see" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "will go" },
      { "ja": "昨日", "furigana": "昨日[きのう]", "en": "yesterday" },
      { "ja": "来ます", "furigana": "来[き]ます", "en": "will come" }
    ]
  },
  {
    "kanji": "少し日本語が話せます",
    "kana": "すこしにほんごがはなせます",
    "furigana": "少[すこ]し日本語[にほんご]が話[はな]せます",
    "translation": "I can speak a little Japanese.",
    "distractors": ["I can speak Japanese fluently.", "I can speak a little Chinese."],
    "wordBank": [
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "話せます", "furigana": "話[はな]せます", "en": "can speak" },
      { "ja": "英語", "furigana": "英語[えいご]", "en": "English" },
      { "ja": "話せません", "furigana": "話[はな]せません", "en": "cannot speak" }
    ]
  },
  {
    "kanji": "駅で友達を待っていました",
    "kana": "えきでともだちをまっていました",
    "furigana": "駅[えき]で友達[ともだち]を待[ま]っていました",
    "translation": "I was waiting for my friend at the station.",
    "distractors": ["I was waiting for my friend at school.", "My friend was waiting for me at the station."],
    "wordBank": [
      { "ja": "駅", "furigana": "駅[えき]", "en": "station" },
      { "ja": "で", "furigana": "で", "en": "at (location)" },
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "待っていました", "furigana": "待[ま]っていました", "en": "was waiting" },
      { "ja": "待ちます", "furigana": "待[ま]ちます", "en": "wait" },
      { "ja": "に", "furigana": "に", "en": "at" }
    ]
  },
  {
    "kanji": "この料理は辛いですが、美味しいです",
    "kana": "このりょうりはからいですが、おいしいです",
    "furigana": "この料理[りょうり]は辛[から]いですが、美味[おい]しいです",
    "translation": "This dish is spicy but delicious.",
    "distractors": ["This dish is spicy and not delicious.", "This dish is sweet but delicious."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "This" },
      { "ja": "料理", "furigana": "料理[りょうり]", "en": "dish" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "辛い", "furigana": "辛[から]い", "en": "spicy" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "美味しい", "furigana": "美味[おい]しい", "en": "delicious" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "甘い", "furigana": "甘[あま]い", "en": "sweet" },
      { "ja": "まずい", "furigana": "まずい", "en": "bad-tasting" }
    ]
  },
  {
    "kanji": "雨が降っているので、家にいます",
    "kana": "あめがふっているので、いえにいます",
    "furigana": "雨[あめ]が降[ふ]っているので、家[いえ]にいます",
    "translation": "Because it is raining, I am at home.",
    "distractors": ["Because it is raining, I am at work.", "Because it stopped raining, I am at home."],
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降っている", "furigana": "降[ふ]っている", "en": "is raining" },
      { "ja": "ので", "furigana": "ので", "en": "because" },
      { "ja": "家", "furigana": "家[いえ]", "en": "home" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "います", "furigana": "います", "en": "am (at home)" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "から", "furigana": "から", "en": "because" }
    ]
  },
  {
    "kanji": "夏休みに国へ帰りたいです",
    "kana": "なつやすみにくにへかえりたいです",
    "furigana": "夏休[なつやす]みに国[くに]へ帰[かえ]りたいです",
    "translation": "I want to return to my country during summer vacation.",
    "distractors": ["I want to return to my country during winter vacation.", "I want to stay in Japan during summer vacation."],
    "wordBank": [
      { "ja": "夏休み", "furigana": "夏休[なつやす]み", "en": "summer vacation" },
      { "ja": "に", "furigana": "に", "en": "during" },
      { "ja": "国", "furigana": "国[くに]", "en": "country" },
      { "ja": "へ", "furigana": "へ", "en": "to" },
      { "ja": "帰りたい", "furigana": "帰[かえ]りたい", "en": "want to return" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "冬休み", "furigana": "冬休[ふゆやす]み", "en": "winter vacation" },
      { "ja": "帰りたくない", "furigana": "帰[かえ]りたくない", "en": "don't want to return" }
    ]
  },
  {
    "kanji": "毎日日本語を勉強しています",
    "kana": "まいにちにほんごをべんきょうしています",
    "furigana": "毎日[まいにち]日本語[にほんご]を勉強[べんきょう]しています",
    "translation": "I am studying Japanese every day.",
    "distractors": ["I am studying Japanese every week.", "I am teaching Japanese every day."],
    "wordBank": [
      { "ja": "毎日", "furigana": "毎日[まいにち]", "en": "Every day" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "勉強しています", "furigana": "勉強[べんきょう]しています", "en": "am studying" },
      { "ja": "英語", "furigana": "英語[えいご]", "en": "English" },
      { "ja": "勉強しました", "furigana": "勉強[べんきょう]しました", "en": "studied" }
    ]
  },
  {
    "kanji": "このレストランは安いし、美味しいです",
    "kana": "このレストランはやすいし、おいしいです",
    "furigana": "このレストランは安[やす]いし、美味[おい]しいです",
    "translation": "This restaurant is cheap and delicious.",
    "distractors": ["This restaurant is cheap and not delicious.", "This restaurant is expensive and delicious."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "This" },
      { "ja": "レストラン", "furigana": "レストラン", "en": "restaurant" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" },
      { "ja": "し", "furigana": "し", "en": "and (listing reasons)" },
      { "ja": "美味しい", "furigana": "美味[おい]しい", "en": "delicious" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "まずい", "furigana": "まずい", "en": "bad-tasting" }
    ]
  },
  {
    "kanji": "先生に漢字の読み方を聞きました",
    "kana": "せんせいにかんじのよみかたをききました",
    "furigana": "先生[せんせい]に漢字[かんじ]の読[よ]み方[かた]を聞[き]きました",
    "translation": "I asked the teacher how to read the kanji.",
    "distractors": ["I asked the teacher how to write the kanji.", "The teacher asked me how to read the kanji."],
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "漢字", "furigana": "漢字[かんじ]", "en": "kanji" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "読み方", "furigana": "読[よ]み方[かた]", "en": "how to read" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "聞きました", "furigana": "聞[き]きました", "en": "asked" },
      { "ja": "書き方", "furigana": "書[か]き方[かた]", "en": "how to write" },
      { "ja": "教えました", "furigana": "教[おし]えました", "en": "taught" }
    ]
  },
  {
    "kanji": "子供の時、よく公園で遊びました",
    "kana": "こどものとき、よくこうえんであそびました",
    "furigana": "子供[こども]の時[とき]、よく公園[こうえん]で遊[あそ]びました",
    "translation": "When I was a child, I often played in the park.",
    "distractors": ["When I was a child, I rarely played in the park.", "When I was a child, I often studied in the park."],
    "wordBank": [
      { "ja": "子供", "furigana": "子供[こども]", "en": "child" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "時", "furigana": "時[とき]", "en": "time" },
      { "ja": "よく", "furigana": "よく", "en": "often" },
      { "ja": "公園", "furigana": "公園[こうえん]", "en": "park" },
      { "ja": "で", "furigana": "で", "en": "in" },
      { "ja": "遊びました", "furigana": "遊[あそ]びました", "en": "played" },
      { "ja": "遊びます", "furigana": "遊[あそ]びます", "en": "play" },
      { "ja": "学校", "furigana": "学校[がっこう]", "en": "school" }
    ]
  },
  {
    "kanji": "財布を忘れたので、お金がありません",
    "kana": "さいふをわすれたので、おかねがありません",
    "furigana": "財布[さいふ]を忘[わす]れたので、お金[かね]がありません",
    "translation": "I forgot my wallet, so I have no money.",
    "distractors": ["I forgot my wallet, so I have no card.", "I forgot my key, so I have no money."],
    "wordBank": [
      { "ja": "財布", "furigana": "財布[さいふ]", "en": "wallet" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "忘れた", "furigana": "忘[わす]れた", "en": "forgot" },
      { "ja": "ので", "furigana": "ので", "en": "because" },
      { "ja": "お金", "furigana": "お金[かね]", "en": "money" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ありません", "furigana": "ありません", "en": "there is not" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "から", "furigana": "から", "en": "because" }
    ]
  },
  {
    "kanji": "図書館では静かにしてください",
    "kana": "としょかんではしずかにしてください",
    "furigana": "図書館[としょかん]では静[しず]かにしてください",
    "translation": "Please be quiet in the library.",
    "distractors": ["Please be quiet in the classroom.", "Please talk in the library."],
    "wordBank": [
      { "ja": "図書館", "furigana": "図書館[としょかん]", "en": "library" },
      { "ja": "では", "furigana": "では", "en": "in (location)" },
      { "ja": "静かに", "furigana": "静[しず]かに", "en": "quietly" },
      { "ja": "してください", "furigana": "してください", "en": "please do" },
      { "ja": "賑やかに", "furigana": "賑[にぎ]やかに", "en": "loudly" },
      { "ja": "しないで", "furigana": "しないで", "en": "don't do" }
    ]
  },
  {
    "kanji": "昨日は雨だったが、今日は晴れです",
    "kana": "きのうはあめだったが、きょうははれです",
    "furigana": "昨日[きのう]は雨[あめ]だったが、今日[きょう]は晴[は]れです",
    "translation": "Yesterday it was raining, but today it is sunny.",
    "distractors": ["Yesterday it was sunny, but today it is raining.", "Yesterday it was raining, but today it is snowing."],
    "wordBank": [
      { "ja": "昨日", "furigana": "昨日[きのう]", "en": "Yesterday" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "だった", "furigana": "だった", "en": "was" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "今日", "furigana": "今日[きょう]", "en": "today" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "晴れ", "furigana": "晴[は]れ", "en": "sunny" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "曇り", "furigana": "曇[くも]り", "en": "cloudy" }
    ]
  },
  {
    "kanji": "この靴は少し大きいので、別のをください",
    "kana": "このくつはすこしおおきいので、べつのをください",
    "furigana": "この靴[くつ]は少[すこ]し大[おお]きいので、別[べつ]のをください",
    "translation": "These shoes are a little big, so please give me another pair.",
    "distractors": ["These shoes are a little small, so please give me another pair.", "These shoes are a little big, so I'll take them."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "This" },
      { "ja": "靴", "furigana": "靴[くつ]", "en": "shoes" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "大きい", "furigana": "大[おお]きい", "en": "big" },
      { "ja": "ので", "furigana": "ので", "en": "because" },
      { "ja": "別の", "furigana": "別[べつ]の", "en": "another" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "ください", "furigana": "ください", "en": "please give me" },
      { "ja": "小さい", "furigana": "小[ちい]さい", "en": "small" },
      { "ja": "同じ", "furigana": "同[おな]じ", "en": "same" }
    ]
  },
  {
    "kanji": "日本の生活に慣れましたか",
    "kana": "にほんのせいかつになれましたか",
    "furigana": "日本[にほん]の生活[せいかつ]に慣[な]れましたか",
    "translation": "Have you gotten used to life in Japan?",
    "distractors": ["Have you gotten used to life in America?", "Have you gotten used to the food in Japan?"],
    "wordBank": [
      { "ja": "日本", "furigana": "日本[にほん]", "en": "Japan" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "生活", "furigana": "生活[せいかつ]", "en": "life" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "慣れました", "furigana": "慣[な]れました", "en": "got used to" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "慣れませんでした", "furigana": "慣[な]れませんでした", "en": "didn't get used to" },
      { "ja": "文化", "furigana": "文化[ぶんか]", "en": "culture" }
    ]
  },
  {
    "kanji": "一緒に昼ご飯を食べませんか",
    "kana": "いっしょにひるごはんをたべませんか",
    "furigana": "一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べませんか",
    "translation": "Won't you eat lunch together with me?",
    "distractors": ["Won't you eat dinner together with me?", "Will you eat lunch alone?"],
    "wordBank": [
      { "ja": "一緒に", "furigana": "一緒[いっしょ]に", "en": "together" },
      { "ja": "昼ご飯", "furigana": "昼[ひる]ご飯[はん]", "en": "lunch" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べませんか", "furigana": "食[た]べませんか", "en": "won't you eat" },
      { "ja": "一人で", "furigana": "一人[ひとり]で", "en": "alone" },
      { "ja": "晩ご飯", "furigana": "晩[ばん]ご飯[はん]", "en": "dinner" }
    ]
  },
  {
    "kanji": "母は私にセーターを送ってくれました",
    "kana": "はははわたしにセーターをおくってくれました",
    "furigana": "母[はは]は私[わたし]にセーターを送[おく]ってくれました",
    "translation": "My mother sent me a sweater.",
    "distractors": ["I sent my mother a sweater.", "My mother sent me a shirt."],
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "私", "furigana": "私[わたし]", "en": "me" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "セーター", "furigana": "セーター", "en": "sweater" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "送ってくれました", "furigana": "送[おく]ってくれました", "en": "sent (to me) as a favor" },
      { "ja": "送ってもらいました", "furigana": "送[おく]ってもらいました", "en": "had (someone) send" },
      { "ja": "父", "furigana": "父[ちち]", "en": "father" }
    ]
  },
  {
    "kanji": "明日の朝は早く起きなければなりません",
    "kana": "あしたのあさははやくおきなければなりません",
    "furigana": "明日[あした]の朝[あさ]は早[はや]く起[お]きなければなりません",
    "translation": "I have to wake up early tomorrow morning.",
    "distractors": ["I don't have to wake up early tomorrow morning.", "I have to wake up early tomorrow evening."],
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "朝", "furigana": "朝[あさ]", "en": "morning" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "起きなければなりません", "furigana": "起[お]きなければなりません", "en": "have to wake up" },
      { "ja": "起きてはいけません", "furigana": "起[お]きてはいけません", "en": "must not wake up" },
      { "ja": "遅く", "furigana": "遅[おそ]く", "en": "late" }
    ]
  },
  {
    "kanji": "彼は歌が上手ですが、私は下手です",
    "kana": "かれはうたがじょうずですが、わたしはへたです",
    "furigana": "彼[かれ]は歌[うた]が上手[じょうず]ですが、私[わたし]は下手[へた]です",
    "translation": "He is good at singing, but I am bad at it.",
    "distractors": ["He is bad at singing, but I am good at it.", "He is good at singing, and I am good at it too."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "He" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "歌", "furigana": "歌[うた]", "en": "singing" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "上手", "furigana": "上手[じょうず]", "en": "good at" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "下手", "furigana": "下手[へた]", "en": "bad at" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "ダンス", "furigana": "ダンス", "en": "dance" },
      { "ja": "得意", "furigana": "得意[とくい]", "en": "good at" }
    ]
  },
  {
    "kanji": "新しい携帯を買おうと思っています",
    "kana": "あたらしいけいたいをかおうとおもっています",
    "furigana": "新[あたら]しい携帯[けいたい]を買[か]おうと思[おも]っています",
    "translation": "I am thinking about buying a new mobile phone.",
    "distractors": ["I am thinking about buying a new computer.", "I am thinking about selling my mobile phone."],
    "wordBank": [
      { "ja": "新しい", "furigana": "新[あたら]しい", "en": "new" },
      { "ja": "携帯", "furigana": "携帯[けいたい]", "en": "mobile phone" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買おう", "furigana": "買[か]おう", "en": "intending to buy" },
      { "ja": "と", "furigana": "と", "en": "quotation particle" },
      { "ja": "思っています", "furigana": "思[おも]っています", "en": "am thinking" },
      { "ja": "古い", "furigana": "古[ふる]い", "en": "old" },
      { "ja": "パソコン", "furigana": "パソコン", "en": "computer" }
    ]
  },
  {
    "kanji": "先週から風邪を引いています",
    "kana": "せんしゅうからかぜをひいています",
    "furigana": "先週[せんしゅう]から風邪[かぜ]を引[ひ]いています",
    "translation": "I have had a cold since last week.",
    "distractors": ["I have had a cold since last month.", "I had a cold last week but I'm fine now."],
    "wordBank": [
      { "ja": "先週", "furigana": "先週[せんしゅう]", "en": "last week" },
      { "ja": "から", "furigana": "から", "en": "since" },
      { "ja": "風邪", "furigana": "風邪[かぜ]", "en": "a cold" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "引いています", "furigana": "引[ひ]いています", "en": "have had (a cold)" },
      { "ja": "治りました", "furigana": "治[なお]りました", "en": "got better" },
      { "ja": "まで", "furigana": "まで", "en": "until" }
    ]
  },
  {
    "kanji": "少し休んだほうがいいですよ",
    "kana": "すこしやすんだほうがいいですよ",
    "furigana": "少[すこ]し休[やす]んだほうがいいですよ",
    "translation": "You should rest a little.",
    "distractors": ["You shouldn't rest.", "You should work a little."],
    "wordBank": [
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "休んだ", "furigana": "休[やす]んだ", "en": "rested" },
      { "ja": "ほうが", "furigana": "ほうが", "en": "should" },
      { "ja": "いいですよ", "furigana": "いいですよ", "en": "it's better to" },
      { "ja": "働いた", "furigana": "働[はたら]いた", "en": "worked" },
      { "ja": "悪いですよ", "furigana": "悪[わる]いですよ", "en": "is bad" }
    ]
  },
  {
    "kanji": "駅まで歩いて十分かかります",
    "kana": "えきまであるいてじゅっぷんかかります",
    "furigana": "駅[えき]まで歩[ある]いて十分[じゅっぷん]かかります",
    "translation": "It takes 10 minutes to walk to the station.",
    "distractors": ["It takes 20 minutes to walk to the station.", "It takes 10 minutes to walk to the school."],
    "wordBank": [
      { "ja": "駅", "furigana": "駅[えき]", "en": "station" },
      { "ja": "まで", "furigana": "まで", "en": "to" },
      { "ja": "歩いて", "furigana": "歩[ある]いて", "en": "walk" },
      { "ja": "十分", "furigana": "十分[じゅっぷん]", "en": "10 minutes" },
      { "ja": "かかります", "furigana": "かかります", "en": "takes (time)" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "五分", "furigana": "五分[ごふん]", "en": "five minutes" }
    ]
  },
  {
    "kanji": "この店のケーキはとても人気があります",
    "kana": "このみせのケーキはとてもにんきがあります",
    "furigana": "この店[みせ]のケーキはとても人気[にんき]があります",
    "translation": "This shop's cake is very popular.",
    "distractors": ["This shop's bread is very popular.", "This shop's cake is not popular at all."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "This" },
      { "ja": "店", "furigana": "店[みせ]", "en": "shop" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "ケーキ", "furigana": "ケーキ", "en": "cake" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "とても", "furigana": "とても", "en": "very" },
      { "ja": "人気", "furigana": "人気[にんき]", "en": "popularity" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is / has" },
      { "ja": "不人気", "furigana": "不人気[ふにんき]", "en": "unpopular" },
      { "ja": "パン", "furigana": "パン", "en": "bread" }
    ]
  },
  {
    "kanji": "日本語の試験に合格したいです",
    "kana": "にほんごのしけんにごうかくしたいです",
    "furigana": "日本語[にほんご]の試験[しけん]に合格[ごうかく]したいです",
    "translation": "I want to pass the Japanese language exam.",
    "distractors": ["I want to fail the Japanese language exam.", "I want to pass the English exam."],
    "wordBank": [
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese language" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "試験", "furigana": "試験[しけん]", "en": "exam" },
      { "ja": "に", "furigana": "に", "en": "for" },
      { "ja": "合格したい", "furigana": "合格[ごうかく]したい", "en": "want to pass" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "不合格したい", "furigana": "不合格[ふごうかく]したい", "en": "want to fail" },
      { "ja": "英語", "furigana": "英語[えいご]", "en": "English" }
    ]
  },
  {
    "kanji": "電気を消すのを忘れないでください",
    "kana": "でんきをけすのをわすれないでください",
    "furigana": "電気[でんき]を消[け]すのを忘[わす]れないでください",
    "translation": "Please don't forget to turn off the lights.",
    "distractors": ["Please don't forget to turn on the lights.", "Please don't forget to close the window."],
    "wordBank": [
      { "ja": "電気", "furigana": "電気[でんき]", "en": "lights" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "消す", "furigana": "消[け]す", "en": "turn off" },
      { "ja": "の", "furigana": "の", "en": "nominalizer" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "忘れないでください", "furigana": "忘[わす]れないでください", "en": "Please don't forget" },
      { "ja": "つける", "furigana": "つける", "en": "turn on" },
      { "ja": "忘れてください", "furigana": "忘[わす]れてください", "en": "please forget" }
    ]
  },
  {
    "kanji": "窓を開けてもいいですか",
    "kana": "まどをあけてもいいですか",
    "furigana": "窓[まど]を開[あ]けてもいいですか",
    "translation": "May I open the window?",
    "distractors": ["May I close the window?", "May I open the door?"],
    "wordBank": [
      { "ja": "窓", "furigana": "窓[まど]", "en": "window" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "開けても", "furigana": "開[あ]けても", "en": "open (even if)" },
      { "ja": "いいですか", "furigana": "いいですか", "en": "is it okay? / may I?" },
      { "ja": "閉めても", "furigana": "閉[し]めても", "en": "close" },
      { "ja": "いけませんか", "furigana": "いけませんか", "en": "is it not allowed?" }
    ]
  },
  {
    "kanji": "すみません、写真を撮ってもらえませんか",
    "kana": "すみません、しゃしんをとってもらえませんか",
    "furigana": "すみません、写真[しゃしん]を撮[と]ってもらえませんか",
    "translation": "Excuse me, could you take a picture for me?",
    "distractors": ["Excuse me, could I take a picture of you?", "Excuse me, could you take my bag?"],
    "wordBank": [
      { "ja": "すみません", "furigana": "すみません", "en": "Excuse me" },
      { "ja": "写真", "furigana": "写真[しゃしん]", "en": "a picture" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "撮って", "furigana": "撮[と]って", "en": "take (a picture)" },
      { "ja": "もらえませんか", "furigana": "もらえませんか", "en": "could you do for me?" },
      { "ja": "撮ってあげます", "furigana": "撮[と]ってあげます", "en": "will take for you" },
      { "ja": "動画", "furigana": "動画[どうが]", "en": "video" }
    ]
  },
  {
    "kanji": "田中さんは来週アメリカへ出張します",
    "kana": "たなかさんはらいしゅうアメリカへしゅっちょうします",
    "furigana": "田中[たなか]さんは来週[らいしゅう]アメリカへ出張[しゅっちょう]します",
    "translation": "Mr. Tanaka will go on a business trip to America next week.",
    "distractors": ["Mr. Tanaka will go on a business trip to America next month.", "Mr. Tanaka will go on a trip to America next week."],
    "wordBank": [
      { "ja": "田中さん", "furigana": "田中[たなか]さん", "en": "Mr. Tanaka" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "来週", "furigana": "来週[らいしゅう]", "en": "next week" },
      { "ja": "アメリカ", "furigana": "アメリカ", "en": "America" },
      { "ja": "へ", "furigana": "へ", "en": "to" },
      { "ja": "出張します", "furigana": "出張[しゅっちょう]します", "en": "will go on a business trip" },
      { "ja": "先週", "furigana": "先週[せんしゅう]", "en": "last week" },
      { "ja": "旅行します", "furigana": "旅行[りょこう]します", "en": "will travel" }
    ]
  },
  {
    "kanji": "薬を飲んだら、早く寝てください",
    "kana": "くすりをのんだら、はやくねてください",
    "furigana": "薬[くすり]を飲[の]んだら、早[はや]く寝[ね]てください",
    "translation": "After taking the medicine, please go to bed early.",
    "distractors": ["Before taking the medicine, please go to bed early.", "After taking the medicine, please go to work."],
    "wordBank": [
      { "ja": "薬", "furigana": "薬[くすり]", "en": "medicine" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "飲んだら", "furigana": "飲[の]んだら", "en": "after taking" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "寝てください", "furigana": "寝[ね]てください", "en": "please go to bed" },
      { "ja": "起きてください", "furigana": "起[お]きてください", "en": "please wake up" },
      { "ja": "遅く", "furigana": "遅[おそ]く", "en": "late" }
    ]
  },
  {
    "kanji": "この漢字の意味が分かりません",
    "kana": "このかんじのいみがわかりません",
    "furigana": "この漢字[かんじ]の意味[いみ]が分[わ]かりません",
    "translation": "I don't understand the meaning of this kanji.",
    "distractors": ["I don't understand the reading of this kanji.", "I understand the meaning of this kanji."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "漢字", "furigana": "漢字[かんじ]", "en": "kanji" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "意味", "furigana": "意味[いみ]", "en": "meaning" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "分かりません", "furigana": "分[わ]かりません", "en": "don't understand" },
      { "ja": "分かります", "furigana": "分[わ]かります", "en": "understand" },
      { "ja": "読み方", "furigana": "読[よ]み方[かた]", "en": "how to read" }
    ]
  },
  {
    "kanji": "友達に貸した本をまだ返してもらっていません",
    "kana": "ともだちにかしたほんをまだかえしてもらっていません",
    "furigana": "友達[ともだち]に貸[か]した本[ほん]をまだ返[かえ]してもらっていません",
    "translation": "I haven't gotten back the book I lent to my friend yet.",
    "distractors": ["I have already gotten back the book I lent to my friend.", "I haven't gotten back the book I borrowed from my friend."],
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "貸した", "furigana": "貸[か]した", "en": "lent" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "まだ", "furigana": "まだ", "en": "yet" },
      { "ja": "返して", "furigana": "返[かえ]して", "en": "to return" },
      { "ja": "もらっていません", "furigana": "もらっていません", "en": "haven't gotten back" },
      { "ja": "借りた", "furigana": "借[か]りた", "en": "borrowed" },
      { "ja": "もう", "furigana": "もう", "en": "already" }
    ]
  },
  {
    "kanji": "部屋を掃除するのが嫌です",
    "kana": "へやをそうじするのがいやです",
    "furigana": "部屋[へや]を掃除[そうじ]するのが嫌[いや]です",
    "translation": "I hate cleaning the room.",
    "distractors": ["I like cleaning the room.", "I hate cleaning the kitchen."],
    "wordBank": [
      { "ja": "部屋", "furigana": "部屋[へや]", "en": "room" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "掃除する", "furigana": "掃除[そうじ]する", "en": "cleaning" },
      { "ja": "の", "furigana": "の", "en": "nominalizer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "嫌です", "furigana": "嫌[いや]です", "en": "hate / dislike" },
      { "ja": "好きです", "furigana": "好[す]きです", "en": "like" },
      { "ja": "台所", "furigana": "台所[だいどころ]", "en": "kitchen" }
    ]
  },
  {
    "kanji": "天気がいいから、散歩しませんか",
    "kana": "てんきがいいから、さんぽしませんか",
    "furigana": "天気[てんき]がいいから、散歩[さんぽ]しませんか",
    "translation": "Since the weather is nice, shall we take a walk?",
    "distractors": ["Since the weather is bad, shall we take a walk?", "Since the weather is nice, shall we stay home?"],
    "wordBank": [
      { "ja": "天気", "furigana": "天気[てんき]", "en": "weather" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "から", "furigana": "から", "en": "because" },
      { "ja": "散歩しませんか", "furigana": "散歩[さんぽ]しませんか", "en": "shall we take a walk?" },
      { "ja": "悪い", "furigana": "悪[わる]い", "en": "bad" },
      { "ja": "買い物しませんか", "furigana": "買[か]い物[もの]しませんか", "en": "shall we go shopping?" }
    ]
  },
  {
    "kanji": "旅行の写真をたくさん撮りました",
    "kana": "りょこうのしゃしんをたくさんとりました",
    "furigana": "旅行[りょこう]の写真[しゃしん]をたくさん撮[と]りました",
    "translation": "I took a lot of pictures on my trip.",
    "distractors": ["I took a few pictures on my trip.", "I took a lot of pictures at the party."],
    "wordBank": [
      { "ja": "旅行", "furigana": "旅行[りょこう]", "en": "trip" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "写真", "furigana": "写真[しゃしん]", "en": "pictures" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "たくさん", "furigana": "たくさん", "en": "a lot" },
      { "ja": "撮りました", "furigana": "撮[と]りました", "en": "took (pictures)" },
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "捨てました", "furigana": "捨[す]てました", "en": "threw away" }
    ]
  },
  {
    "kanji": "会議は三時から始まります",
    "kana": "かいぎはさんじからはじまります",
    "furigana": "会議[かいぎ]は三時[さんじ]から始[はじ]まります",
    "translation": "The meeting starts at 3 o'clock.",
    "distractors": ["The meeting starts at 4 o'clock.", "The meeting ends at 3 o'clock."],
    "wordBank": [
      { "ja": "会議", "furigana": "会議[かいぎ]", "en": "meeting" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "三時", "furigana": "三時[さんじ]", "en": "3 o'clock" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "始まります", "furigana": "始[はじ]まります", "en": "starts" },
      { "ja": "終わります", "furigana": "終[お]わります", "en": "ends" },
      { "ja": "まで", "furigana": "まで", "en": "until" }
    ]
  },
  {
    "kanji": "私は肉より魚のほうが好きです",
    "kana": "わたしはにくよりさかなのほうがすきです",
    "furigana": "私[わたし]は肉[にく]より魚[さかな]のほうが好[す]きです",
    "translation": "I like fish more than meat.",
    "distractors": ["I like meat more than fish.", "I like neither meat nor fish."],
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "肉", "furigana": "肉[にく]", "en": "meat" },
      { "ja": "より", "furigana": "より", "en": "than" },
      { "ja": "魚", "furigana": "魚[さかな]", "en": "fish" },
      { "ja": "のほうが", "furigana": "のほうが", "en": "is more" },
      { "ja": "好き", "furigana": "好[す]き", "en": "like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "嫌い", "furigana": "嫌[きら]い", "en": "dislike" },
      { "ja": "ほど", "furigana": "ほど", "en": "to the extent of" }
    ]
  },
  {
    "kanji": "先生は英語も日本語も話せます",
    "kana": "せんせいはえいごもにほんごもはなせます",
    "furigana": "先生[せんせい]は英語[えいご]も日本語[にほんご]も話[はな]せます",
    "translation": "The teacher can speak both English and Japanese.",
    "distractors": ["The teacher can speak English but not Japanese.", "The student can speak both English and Japanese."],
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "英語", "furigana": "英語[えいご]", "en": "English" },
      { "ja": "も", "furigana": "も", "en": "also" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "も", "furigana": "も", "en": "also" },
      { "ja": "話せます", "furigana": "話[はな]せます", "en": "can speak" },
      { "ja": "話せません", "furigana": "話[はな]せません", "en": "cannot speak" },
      { "ja": "中国語", "furigana": "中国語[ちゅうごくご]", "en": "Chinese" }
    ]
  },
  {
    "kanji": "宿題が多くて、遊ぶ時間がありません",
    "kana": "しゅくだいがおおくて、あそぶじかんがありません",
    "furigana": "宿題[しゅくだい]が多[おお]くて、遊[あそ]ぶ時間[じかん]がありません",
    "translation": "I have a lot of homework, so I don't have time to play.",
    "distractors": ["I have little homework, so I have time to play.", "I have a lot of homework, so I don't have time to sleep."],
    "wordBank": [
      { "ja": "宿題", "furigana": "宿題[しゅくだい]", "en": "homework" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "多くて", "furigana": "多[おお]くて", "en": "a lot (and so)" },
      { "ja": "遊ぶ", "furigana": "遊[あそ]ぶ", "en": "play" },
      { "ja": "時間", "furigana": "時間[じかん]", "en": "time" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ありません", "furigana": "ありません", "en": "don't have" },
      { "ja": "少なくて", "furigana": "少[すく]なくて", "en": "few/little" },
      { "ja": "あります", "furigana": "あります", "en": "have" }
    ]
  },
  {
    "kanji": "駅の前に新しいパン屋ができました",
    "kana": "えきのまえにあたらしいパンやができました",
    "furigana": "駅[えき]の前[まえ]に新[あたら]しいパン屋[や]ができました",
    "translation": "A new bakery opened in front of the station.",
    "distractors": ["A new bakery opened behind the station.", "A new bookshop opened in front of the station."],
    "wordBank": [
      { "ja": "駅", "furigana": "駅[えき]", "en": "station" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "前", "furigana": "前[まえ]", "en": "front" },
      { "ja": "に", "furigana": "に", "en": "in front of" },
      { "ja": "新しい", "furigana": "新[あたら]しい", "en": "new" },
      { "ja": "パン屋", "furigana": "パン屋[や]", "en": "bakery" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "できました", "furigana": "できました", "en": "opened" },
      { "ja": "後ろ", "furigana": "後[うし]ろ", "en": "behind" },
      { "ja": "古い", "furigana": "古[ふる]い", "en": "old" }
    ]
  },
  {
    "kanji": "昨日の夜、地震がありました",
    "kana": "きのうのよる、じしんがありました",
    "furigana": "昨日[きのう]の夜[よる]、地震[じしん]がありました",
    "translation": "There was an earthquake last night.",
    "distractors": ["There was an earthquake yesterday morning.", "There was a typhoon last night."],
    "wordBank": [
      { "ja": "昨日", "furigana": "昨日[きのう]", "en": "yesterday" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "夜", "furigana": "夜[よる]", "en": "night" },
      { "ja": "地震", "furigana": "地震[じしん]", "en": "earthquake" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ありました", "furigana": "ありました", "en": "there was" },
      { "ja": "火事", "furigana": "火事[かじ]", "en": "fire" },
      { "ja": "ありませんでした", "furigana": "ありませんでした", "en": "there was not" }
    ]
  },
  {
    "kanji": "母に手紙を書こうと思います",
    "kana": "ははにてがみをかこうとおもいます",
    "furigana": "母[はは]に手紙[てがみ]を書[か]こうと思[おも]います",
    "translation": "I think I will write a letter to my mother.",
    "distractors": ["I think I will write a letter to my father.", "I think I will send a package to my mother."],
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "手紙", "furigana": "手紙[てがみ]", "en": "letter" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "書こう", "furigana": "書[か]こう", "en": "intending to write" },
      { "ja": "と", "furigana": "と", "en": "quotation particle" },
      { "ja": "思います", "furigana": "思[おも]います", "en": "think" },
      { "ja": "読もう", "furigana": "読[よ]もう", "en": "intending to read" },
      { "ja": "父", "furigana": "父[ちち]", "en": "father" }
    ]
  },
  {
    "kanji": "そこに座ってもいいですか",
    "kana": "そこにすわってもいいですか",
    "furigana": "そこに座[すわ]ってもいいですか",
    "translation": "May I sit there?",
    "distractors": ["May I sit here?", "May I stand there?"],
    "wordBank": [
      { "ja": "そこ", "furigana": "そこ", "en": "there" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "座っても", "furigana": "座[すわ]っても", "en": "sit (even if)" },
      { "ja": "いいですか", "furigana": "いいですか", "en": "is it okay? / may I?" },
      { "ja": "立っても", "furigana": "立[た]っても", "en": "stand" },
      { "ja": "いけませんか", "furigana": "いけませんか", "en": "is it not allowed?" }
    ]
  },
  {
    "kanji": "この辺に銀行はありませんか",
    "kana": "このへんにぎんこうはありませんか",
    "furigana": "この辺[へん]に銀行[ぎんこう]はありませんか",
    "translation": "Is there a bank around here?",
    "distractors": ["Is there a post office around here?", "Is there a bank near the station?"],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "辺", "furigana": "辺[へん]", "en": "area" },
      { "ja": "に", "furigana": "に", "en": "around" },
      { "ja": "銀行", "furigana": "銀行[ぎんこう]", "en": "bank" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ありませんか", "furigana": "ありませんか", "en": "isn't there?" },
      { "ja": "郵便局", "furigana": "郵便局[ゆうびんきょく]", "en": "post office" },
      { "ja": "ありますか", "furigana": "ありますか", "en": "is there?" }
    ]
  },
  {
    "kanji": "来週の日曜日にパーティーを開きます",
    "kana": "らいしゅうのにちようびにパーティーをひらきます",
    "furigana": "来週[らいしゅう]の日曜日[にちようび]にパーティーを開[ひら]きます",
    "translation": "I will hold a party next Sunday.",
    "distractors": ["I will hold a party this Sunday.", "I will attend a party next Sunday."],
    "wordBank": [
      { "ja": "来週", "furigana": "来週[らいしゅう]", "en": "next week" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "日曜日", "furigana": "日曜日[にちようび]", "en": "Sunday" },
      { "ja": "に", "furigana": "に", "en": "on" },
      { "ja": "パーティー", "furigana": "パーティー", "en": "party" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "開きます", "furigana": "開[ひら]きます", "en": "will hold" },
      { "ja": "先週", "furigana": "先週[せんしゅう]", "en": "last week" },
      { "ja": "土曜日", "furigana": "土曜日[どようび]", "en": "Saturday" }
    ]
  },
  {
    "kanji": "彼女はピアノを弾くことができます",
    "kana": "かのじょはピアノをひくことができます",
    "furigana": "彼女[かのじょ]はピアノを弾[ひ]くことができます",
    "translation": "She can play the piano.",
    "distractors": ["She can't play the piano.", "He can play the piano."],
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "She" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ピアノ", "furigana": "ピアノ", "en": "piano" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "弾く", "furigana": "弾[ひ]く", "en": "to play" },
      { "ja": "こと", "furigana": "こと", "en": "nominalizer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "できます", "furigana": "できます", "en": "can do" },
      { "ja": "ギター", "furigana": "ギター", "en": "guitar" },
      { "ja": "できません", "furigana": "できません", "en": "cannot do" }
    ]
  },
  {
    "kanji": "先月から日本語の勉強を始めました",
    "kana": "せんげつからにほんごのべんきょうをはじめました",
    "furigana": "先月[せんげつ]から日本語[にほんご]の勉強[べんきょう]を始[はじ]めました",
    "translation": "I started studying Japanese last month.",
    "distractors": ["I started studying Japanese last week.", "I stopped studying Japanese last month."],
    "wordBank": [
      { "ja": "先月", "furigana": "先月[せんげつ]", "en": "last month" },
      { "ja": "から", "furigana": "から", "en": "since" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "勉強", "furigana": "勉強[べんきょう]", "en": "studying" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "始めました", "furigana": "始[はじ]めました", "en": "started" },
      { "ja": "終わりました", "furigana": "終[お]わりました", "en": "finished" },
      { "ja": "来月", "furigana": "来月[らいげつ]", "en": "next month" }
    ]
  },
  {
    "kanji": "このカメラは使い方が簡単です",
    "kana": "このカメラはつかいかたがかんたんです",
    "furigana": "このカメラは使[つか]い方[かた]が簡単[かんたん]です",
    "translation": "This camera is easy to use.",
    "distractors": ["This camera is difficult to use.", "This phone is easy to use."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "This" },
      { "ja": "カメラ", "furigana": "カメラ", "en": "camera" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "使い方", "furigana": "使[つか]い方[かた]", "en": "how to use" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "簡単", "furigana": "簡単[かんたん]", "en": "easy" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "難しい", "furigana": "難[むずか]しい", "en": "difficult" },
      { "ja": "見方", "furigana": "見方[みかた]", "en": "how to view" }
    ]
  },
  {
    "kanji": "ここに入ってもいいですか",
    "kana": "ここにはいってもいいですか",
    "furigana": "ここに入[はい]ってもいいですか",
    "translation": "May I come in?",
    "distractors": ["May I go out?", "May I sit here?"],
    "pattern": "p12",
    "wordBank": [
      { "ja": "ここ", "furigana": "ここ", "en": "here" },
      { "ja": "に", "furigana": "に", "en": "into" },
      { "ja": "入って", "furigana": "入[はい]って", "en": "enter" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "いい", "furigana": "いい", "en": "okay" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "出て", "furigana": "出[で]て", "en": "leave" },
      { "ja": "使って", "furigana": "使[つか]って", "en": "use" }
    ]
  },
  {
    "kanji": "この本を借りてもいいですか",
    "kana": "このほんをかりてもいいですか",
    "furigana": "この本[ほん]を借[か]りてもいいですか",
    "translation": "May I borrow this book?",
    "distractors": ["May I return this book?", "May I borrow this pen?"],
    "pattern": "p12",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "借りて", "furigana": "借[か]りて", "en": "borrow" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "いい", "furigana": "いい", "en": "okay" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "返して", "furigana": "返[かえ]して", "en": "return (something)" },
      { "ja": "読んで", "furigana": "読[よ]んで", "en": "read" }
    ]
  },
  {
    "kanji": "ドアを開けてもいいですか",
    "kana": "ドアをあけてもいいですか",
    "furigana": "ドアを開[あ]けてもいいですか",
    "translation": "May I open the door?",
    "distractors": ["May I close the door?", "May I open the window?"],
    "pattern": "p12",
    "wordBank": [
      { "ja": "ドア", "furigana": "ドア", "en": "door" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "開けて", "furigana": "開[あ]けて", "en": "open" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "いい", "furigana": "いい", "en": "okay" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "閉めて", "furigana": "閉[し]めて", "en": "close" },
      { "ja": "入って", "furigana": "入[はい]って", "en": "enter" }
    ]
  },
  {
    "kanji": "写真を見てもいいですか",
    "kana": "しゃしんをみてもいいですか",
    "furigana": "写真[しゃしん]を見[み]てもいいですか",
    "translation": "May I look at the photograph?",
    "distractors": ["May I take a photograph?", "May I look at the letter?"],
    "pattern": "p12",
    "wordBank": [
      { "ja": "写真", "furigana": "写真[しゃしん]", "en": "photograph" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見て", "furigana": "見[み]て", "en": "look" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "いい", "furigana": "いい", "en": "okay" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "読んで", "furigana": "読[よ]んで", "en": "read" },
      { "ja": "取って", "furigana": "取[と]って", "en": "take" }
    ]
  },
  {
    "kanji": "ここで待ってもいいですか",
    "kana": "ここでまってもいいですか",
    "furigana": "ここで待[ま]ってもいいですか",
    "translation": "May I wait here?",
    "distractors": ["May I wait outside?", "May I park here?"],
    "pattern": "p12",
    "wordBank": [
      { "ja": "ここ", "furigana": "ここ", "en": "here" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "待って", "furigana": "待[ま]って", "en": "wait" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "いい", "furigana": "いい", "en": "okay" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "帰って", "furigana": "帰[かえ]って", "en": "go home" },
      { "ja": "休んで", "furigana": "休[やす]んで", "en": "rest" }
    ]
  },
  {
    "kanji": "ここで食べてはいけません",
    "kana": "ここでたべてはいけません",
    "furigana": "ここで食[た]べてはいけません",
    "translation": "You must not eat here.",
    "distractors": ["You may eat here.", "You must not drink here."],
    "pattern": "p13",
    "wordBank": [
      { "ja": "ここ", "furigana": "ここ", "en": "here" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "食べて", "furigana": "食[た]べて", "en": "eat" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いけません", "furigana": "いけません", "en": "must not" },
      { "ja": "飲んで", "furigana": "飲[の]んで", "en": "drink" },
      { "ja": "話して", "furigana": "話[はな]して", "en": "talk" }
    ]
  },
  {
    "kanji": "この水を飲んではいけません",
    "kana": "このみずをのんではいけません",
    "furigana": "この水[みず]を飲[の]んではいけません",
    "translation": "You must not drink this water.",
    "distractors": ["You may drink this water.", "You must not drink this juice."],
    "pattern": "p13",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "水", "furigana": "水[みず]", "en": "water" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "飲んで", "furigana": "飲[の]んで", "en": "drink" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いけません", "furigana": "いけません", "en": "must not" },
      { "ja": "食べて", "furigana": "食[た]べて", "en": "eat" },
      { "ja": "使って", "furigana": "使[つか]って", "en": "use" }
    ]
  },
  {
    "kanji": "教室で走ってはいけません",
    "kana": "きょうしつではしってはいけません",
    "furigana": "教室[きょうしつ]で走[はし]ってはいけません",
    "translation": "You must not run in the classroom.",
    "distractors": ["You must not run in the corridor.", "You may run in the classroom."],
    "pattern": "p13",
    "wordBank": [
      { "ja": "教室", "furigana": "教室[きょうしつ]", "en": "classroom" },
      { "ja": "で", "furigana": "で", "en": "in" },
      { "ja": "走って", "furigana": "走[はし]って", "en": "run" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いけません", "furigana": "いけません", "en": "must not" },
      { "ja": "歩いて", "furigana": "歩[ある]いて", "en": "walk" },
      { "ja": "食べて", "furigana": "食[た]べて", "en": "eat" }
    ]
  },
  {
    "kanji": "このボタンを押してはいけません",
    "kana": "このボタンをおしてはいけません",
    "furigana": "このボタンを押[お]してはいけません",
    "translation": "You must not press this button.",
    "distractors": ["You may press this button.", "You must not press that button."],
    "pattern": "p13",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "ボタン", "furigana": "ボタン", "en": "button" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "押して", "furigana": "押[お]して", "en": "press" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いけません", "furigana": "いけません", "en": "must not" },
      { "ja": "回して", "furigana": "回[まわ]して", "en": "turn" },
      { "ja": "触って", "furigana": "触[さわ]って", "en": "touch" }
    ]
  },
  {
    "kanji": "人の物を使ってはいけません",
    "kana": "ひとのものをつかってはいけません",
    "furigana": "人[ひと]の物[もの]を使[つか]ってはいけません",
    "translation": "You must not use other people's things.",
    "distractors": ["You may use other people's things.", "You must not take other people's things."],
    "pattern": "p13",
    "wordBank": [
      { "ja": "人", "furigana": "人[ひと]", "en": "person" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "物", "furigana": "物[もの]", "en": "thing" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "使って", "furigana": "使[つか]って", "en": "use" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いけません", "furigana": "いけません", "en": "must not" },
      { "ja": "借りて", "furigana": "借[か]りて", "en": "borrow" },
      { "ja": "売って", "furigana": "売[う]って", "en": "sell" }
    ]
  },
  {
    "kanji": "日本へ行ったことがあります",
    "kana": "にほんへいったことがあります",
    "furigana": "日本[にほん]へ行[い]ったことがあります",
    "translation": "I have been to Japan.",
    "distractors": ["I have never been to Japan.", "I have been to America."],
    "pattern": "p14",
    "wordBank": [
      { "ja": "日本", "furigana": "日本[にほん]", "en": "Japan" },
      { "ja": "へ", "furigana": "へ", "en": "to" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "来た", "furigana": "来[き]た", "en": "came" },
      { "ja": "帰った", "furigana": "帰[かえ]った", "en": "returned" }
    ]
  },
  {
    "kanji": "この料理を食べたことがあります",
    "kana": "このりょうりをたべたことがあります",
    "furigana": "この料理[りょうり]を食[た]べたことがあります",
    "translation": "I have eaten this dish.",
    "distractors": ["I have never eaten this dish.", "I have eaten this dessert."],
    "pattern": "p14",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "料理", "furigana": "料理[りょうり]", "en": "dish" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べた", "furigana": "食[た]べた", "en": "ate" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "作った", "furigana": "作[つく]った", "en": "made" },
      { "ja": "買った", "furigana": "買[か]った", "en": "bought" }
    ]
  },
  {
    "kanji": "この映画を見たことがあります",
    "kana": "このえいがをみたことがあります",
    "furigana": "この映画[えいが]を見[み]たことがあります",
    "translation": "I have seen this film.",
    "distractors": ["I have never seen this film.", "I have seen this play."],
    "pattern": "p14",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "映画", "furigana": "映画[えいが]", "en": "film" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見た", "furigana": "見[み]た", "en": "saw" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "聞いた", "furigana": "聞[き]いた", "en": "heard" },
      { "ja": "読んだ", "furigana": "読[よ]んだ", "en": "read" }
    ]
  },
  {
    "kanji": "一度も休んだことがありません",
    "kana": "いちどもやすんだことがありません",
    "furigana": "一度[いちど]も休[やす]んだことがありません",
    "translation": "I have never taken a day off.",
    "distractors": ["I have taken a day off once.", "I have never been late."],
    "pattern": "p14",
    "wordBank": [
      { "ja": "一度", "furigana": "一度[いちど]", "en": "once" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "休んだ", "furigana": "休[やす]んだ", "en": "rested" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ありません", "furigana": "ありません", "en": "there is not" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" },
      { "ja": "遅れた", "furigana": "遅[おく]れた", "en": "was late" }
    ]
  },
  {
    "kanji": "その話を聞いたことがあります",
    "kana": "そのはなしをきいたことがあります",
    "furigana": "その話[はなし]を聞[き]いたことがあります",
    "translation": "I have heard that story.",
    "distractors": ["I have never heard that story.", "I have heard that rumour."],
    "pattern": "p14",
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "that" },
      { "ja": "話", "furigana": "話[はなし]", "en": "story" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "聞いた", "furigana": "聞[き]いた", "en": "heard" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "読んだ", "furigana": "読[よ]んだ", "en": "read" },
      { "ja": "話した", "furigana": "話[はな]した", "en": "told" }
    ]
  },
  {
    "kanji": "薬を飲んだほうがいいです",
    "kana": "くすりをのんだほうがいいです",
    "furigana": "薬[くすり]を飲[の]んだほうがいいです",
    "translation": "You had better take your medicine.",
    "distractors": ["You had better not take your medicine.", "You had better see the doctor."],
    "pattern": "p15",
    "wordBank": [
      { "ja": "薬", "furigana": "薬[くすり]", "en": "medicine" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "飲んだ", "furigana": "飲[の]んだ", "en": "drank" },
      { "ja": "ほう", "furigana": "ほう", "en": "side" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "食べた", "furigana": "食[た]べた", "en": "ate" },
      { "ja": "買った", "furigana": "買[か]った", "en": "bought" }
    ]
  },
  {
    "kanji": "今日は早く帰ったほうがいいです",
    "kana": "きょうははやくかえったほうがいいです",
    "furigana": "今日[きょう]は早[はや]く帰[かえ]ったほうがいいです",
    "translation": "You had better go home early today.",
    "distractors": ["You had better go home late today.", "You had better go home early tomorrow."],
    "pattern": "p15",
    "wordBank": [
      { "ja": "今日", "furigana": "今日[きょう]", "en": "today" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "帰った", "furigana": "帰[かえ]った", "en": "went home" },
      { "ja": "ほう", "furigana": "ほう", "en": "side" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" },
      { "ja": "休んだ", "furigana": "休[やす]んだ", "en": "rested" }
    ]
  },
  {
    "kanji": "もう少し待ったほうがいいです",
    "kana": "もうすこしまったほうがいいです",
    "furigana": "もう少[すこ]し待[ま]ったほうがいいです",
    "translation": "You had better wait a little longer.",
    "distractors": ["You had better not wait any longer.", "You had better come back a little later."],
    "pattern": "p15",
    "wordBank": [
      { "ja": "もう", "furigana": "もう", "en": "more" },
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "待った", "furigana": "待[ま]った", "en": "waited" },
      { "ja": "ほう", "furigana": "ほう", "en": "side" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "帰った", "furigana": "帰[かえ]った", "en": "went home" },
      { "ja": "聞いた", "furigana": "聞[き]いた", "en": "asked" }
    ]
  },
  {
    "kanji": "先生に聞いたほうがいいです",
    "kana": "せんせいにきいたほうがいいです",
    "furigana": "先生[せんせい]に聞[き]いたほうがいいです",
    "translation": "You had better ask the teacher.",
    "distractors": ["You had better not ask the teacher.", "You had better ask your friend."],
    "pattern": "p15",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "聞いた", "furigana": "聞[き]いた", "en": "asked" },
      { "ja": "ほう", "furigana": "ほう", "en": "side" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "話した", "furigana": "話[はな]した", "en": "talked" },
      { "ja": "電話した", "furigana": "電話[でんわ]した", "en": "telephoned" }
    ]
  },
  {
    "kanji": "その本を読んだほうがいいです",
    "kana": "そのほんをよんだほうがいいです",
    "furigana": "その本[ほん]を読[よ]んだほうがいいです",
    "translation": "You had better read that book.",
    "distractors": ["You had better not read that book.", "You had better read this book."],
    "pattern": "p15",
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "that" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "読んだ", "furigana": "読[よ]んだ", "en": "read" },
      { "ja": "ほう", "furigana": "ほう", "en": "side" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "書いた", "furigana": "書[か]いた", "en": "wrote" },
      { "ja": "買った", "furigana": "買[か]った", "en": "bought" }
    ]
  },
  {
    "kanji": "手を洗ってから食べます",
    "kana": "てをあらってからたべます",
    "furigana": "手[て]を洗[あら]ってから食[た]べます",
    "translation": "I eat after washing my hands.",
    "distractors": ["I eat before washing my hands.", "I wash my hands after eating."],
    "pattern": "p16",
    "wordBank": [
      { "ja": "手", "furigana": "手[て]", "en": "hand" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "洗って", "furigana": "洗[あら]って", "en": "wash" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "食べます", "furigana": "食[た]べます", "en": "eat" },
      { "ja": "飲みます", "furigana": "飲[の]みます", "en": "drink" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" }
    ]
  },
  {
    "kanji": "仕事が終わってから帰ります",
    "kana": "しごとがおわってからかえります",
    "furigana": "仕事[しごと]が終[お]わってから帰[かえ]ります",
    "translation": "I go home after work finishes.",
    "distractors": ["I go home before work finishes.", "I go home after lunch."],
    "pattern": "p16",
    "wordBank": [
      { "ja": "仕事", "furigana": "仕事[しごと]", "en": "work" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "終わって", "furigana": "終[お]わって", "en": "finish" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" },
      { "ja": "始まって", "furigana": "始[はじ]まって", "en": "begin" },
      { "ja": "休んで", "furigana": "休[やす]んで", "en": "rest" }
    ]
  },
  {
    "kanji": "ご飯を食べてから出かけます",
    "kana": "ごはんをたべてからでかけます",
    "furigana": "ご飯[はん]を食[た]べてから出[で]かけます",
    "translation": "I go out after eating a meal.",
    "distractors": ["I go out before eating a meal.", "I go out after taking a bath."],
    "pattern": "p16",
    "wordBank": [
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べて", "furigana": "食[た]べて", "en": "eat" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "出かけます", "furigana": "出[で]かけます", "en": "go out" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" },
      { "ja": "洗って", "furigana": "洗[あら]って", "en": "wash" }
    ]
  },
  {
    "kanji": "家に帰ってから勉強します",
    "kana": "いえにかえってからべんきょうします",
    "furigana": "家[いえ]に帰[かえ]ってから勉強[べんきょう]します",
    "translation": "I study after getting home.",
    "distractors": ["I study before getting home.", "I study after dinner."],
    "pattern": "p16",
    "wordBank": [
      { "ja": "家", "furigana": "家[いえ]", "en": "house" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "帰って", "furigana": "帰[かえ]って", "en": "go home" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "勉強します", "furigana": "勉強[べんきょう]します", "en": "study" },
      { "ja": "仕事", "furigana": "仕事[しごと]", "en": "work" },
      { "ja": "食べます", "furigana": "食[た]べます", "en": "eat" }
    ]
  },
  {
    "kanji": "よく考えてから答えます",
    "kana": "よくかんがえてからこたえます",
    "furigana": "よく考[かんが]えてから答[こた]えます",
    "translation": "I answer after thinking carefully.",
    "distractors": ["I answer without thinking.", "I think after answering carefully."],
    "pattern": "p16",
    "wordBank": [
      { "ja": "よく", "furigana": "よく", "en": "carefully" },
      { "ja": "考えて", "furigana": "考[かんが]えて", "en": "think" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "答えます", "furigana": "答[こた]えます", "en": "answer" },
      { "ja": "聞きます", "furigana": "聞[き]きます", "en": "ask" },
      { "ja": "話します", "furigana": "話[はな]します", "en": "speak" }
    ]
  },
  {
    "kanji": "音楽を聞きながら勉強します",
    "kana": "おんがくをききながらべんきょうします",
    "furigana": "音楽[おんがく]を聞[き]きながら勉強[べんきょう]します",
    "translation": "I study while listening to music.",
    "distractors": ["I study while watching TV.", "I listen to music after studying."],
    "pattern": "p17",
    "wordBank": [
      { "ja": "音楽", "furigana": "音楽[おんがく]", "en": "music" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "聞きながら", "furigana": "聞[き]きながら", "en": "while listening" },
      { "ja": "勉強します", "furigana": "勉強[べんきょう]します", "en": "study" },
      { "ja": "見ながら", "furigana": "見[み]ながら", "en": "while watching" },
      { "ja": "飲みながら", "furigana": "飲[の]みながら", "en": "while drinking" }
    ]
  },
  {
    "kanji": "テレビを見ながらご飯を食べます",
    "kana": "テレビをみながらごはんをたべます",
    "furigana": "テレビを見[み]ながらご飯[はん]を食[た]べます",
    "translation": "I eat while watching television.",
    "distractors": ["I eat while listening to the radio.", "I watch television after eating."],
    "pattern": "p17",
    "wordBank": [
      { "ja": "テレビ", "furigana": "テレビ", "en": "television" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見ながら", "furigana": "見[み]ながら", "en": "while watching" },
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "食べます", "furigana": "食[た]べます", "en": "eat" },
      { "ja": "聞きながら", "furigana": "聞[き]きながら", "en": "while listening" },
      { "ja": "飲みます", "furigana": "飲[の]みます", "en": "drink" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "歩きながら話しましょう",
    "kana": "あるきながらはなしましょう",
    "furigana": "歩[ある]きながら話[はな]しましょう",
    "translation": "Let's talk while we walk.",
    "distractors": ["Let's talk after we walk.", "Let's walk without talking."],
    "pattern": "p17",
    "wordBank": [
      { "ja": "歩きながら", "furigana": "歩[ある]きながら", "en": "while walking" },
      { "ja": "話しましょう", "furigana": "話[はな]しましょう", "en": "let's talk" },
      { "ja": "走りながら", "furigana": "走[はし]りながら", "en": "while running" },
      { "ja": "食べながら", "furigana": "食[た]べながら", "en": "while eating" }
    ]
  },
  {
    "kanji": "コーヒーを飲みながら待ちます",
    "kana": "コーヒーをのみながらまちます",
    "furigana": "コーヒーを飲[の]みながら待[ま]ちます",
    "translation": "I'll wait while drinking coffee.",
    "distractors": ["I'll wait while drinking tea.", "I'll drink coffee after waiting."],
    "pattern": "p17",
    "wordBank": [
      { "ja": "コーヒー", "furigana": "コーヒー", "en": "coffee" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "飲みながら", "furigana": "飲[の]みながら", "en": "while drinking" },
      { "ja": "待ちます", "furigana": "待[ま]ちます", "en": "wait" },
      { "ja": "食べながら", "furigana": "食[た]べながら", "en": "while eating" },
      { "ja": "読みながら", "furigana": "読[よ]みながら", "en": "while reading" }
    ]
  },
  {
    "kanji": "先生の話を聞きながらメモを取ります",
    "kana": "せんせいのはなしをききながらメモをとります",
    "furigana": "先生[せんせい]の話[はなし]を聞[き]きながらメモを取[と]ります",
    "translation": "I take notes while listening to the teacher.",
    "distractors": ["I take notes while listening to music.", "I take notes after listening to the teacher."],
    "pattern": "p17",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "話", "furigana": "話[はなし]", "en": "talk" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "聞きながら", "furigana": "聞[き]きながら", "en": "while listening" },
      { "ja": "メモ", "furigana": "メモ", "en": "notes" },
      { "ja": "取ります", "furigana": "取[と]ります", "en": "take" },
      { "ja": "書きます", "furigana": "書[か]きます", "en": "write" },
      { "ja": "読みます", "furigana": "読[よ]みます", "en": "read" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "来年日本へ行くつもりです",
    "kana": "らいねんにほんへいくつもりです",
    "furigana": "来年[らいねん]日本[にほん]へ行[い]くつもりです",
    "translation": "I intend to go to Japan next year.",
    "distractors": ["I intend to go to Japan this year.", "I don't intend to go to Japan next year."],
    "pattern": "p19",
    "wordBank": [
      { "ja": "来年", "furigana": "来年[らいねん]", "en": "next year" },
      { "ja": "日本", "furigana": "日本[にほん]", "en": "Japan" },
      { "ja": "へ", "furigana": "へ", "en": "to" },
      { "ja": "行く", "furigana": "行[い]く", "en": "go" },
      { "ja": "つもり", "furigana": "つもり", "en": "intention" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "帰る", "furigana": "帰[かえ]る", "en": "return" },
      { "ja": "来る", "furigana": "来[く]る", "en": "come" }
    ]
  },
  {
    "kanji": "週末は家で休むつもりです",
    "kana": "しゅうまつはいえでやすむつもりです",
    "furigana": "週末[しゅうまつ]は家[いえ]で休[やす]むつもりです",
    "translation": "I intend to rest at home this weekend.",
    "distractors": ["I intend to work at home this weekend.", "I intend to rest at home next weekend."],
    "pattern": "p19",
    "wordBank": [
      { "ja": "週末", "furigana": "週末[しゅうまつ]", "en": "weekend" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "家", "furigana": "家[いえ]", "en": "house" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "休む", "furigana": "休[やす]む", "en": "rest" },
      { "ja": "つもり", "furigana": "つもり", "en": "intention" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "働く", "furigana": "働[はたら]く", "en": "work" },
      { "ja": "遊ぶ", "furigana": "遊[あそ]ぶ", "en": "play" }
    ]
  },
  {
    "kanji": "日本語を勉強するつもりです",
    "kana": "にほんごをべんきょうするつもりです",
    "furigana": "日本語[にほんご]を勉強[べんきょう]するつもりです",
    "translation": "I intend to study Japanese.",
    "distractors": ["I intend to study Chinese.", "I don't intend to study Japanese."],
    "pattern": "p19",
    "wordBank": [
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "勉強する", "furigana": "勉強[べんきょう]する", "en": "study" },
      { "ja": "つもり", "furigana": "つもり", "en": "intention" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "教える", "furigana": "教[おし]える", "en": "teach" },
      { "ja": "使う", "furigana": "使[つか]う", "en": "use" }
    ]
  },
  {
    "kanji": "来月車を買うつもりです",
    "kana": "らいげつくるまをかうつもりです",
    "furigana": "来月[らいげつ]車[くるま]を買[か]うつもりです",
    "translation": "I intend to buy a car next month.",
    "distractors": ["I intend to buy a car next week.", "I intend to sell my car next month."],
    "pattern": "p19",
    "wordBank": [
      { "ja": "来月", "furigana": "来月[らいげつ]", "en": "next month" },
      { "ja": "車", "furigana": "車[くるま]", "en": "car" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買う", "furigana": "買[か]う", "en": "buy" },
      { "ja": "つもり", "furigana": "つもり", "en": "intention" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "売る", "furigana": "売[う]る", "en": "sell" },
      { "ja": "借りる", "furigana": "借[か]りる", "en": "borrow" }
    ]
  },
  {
    "kanji": "毎日運動するつもりです",
    "kana": "まいにちうんどうするつもりです",
    "furigana": "毎日[まいにち]運動[うんどう]するつもりです",
    "translation": "I intend to exercise every day.",
    "distractors": ["I intend to exercise every week.", "I don't intend to exercise every day."],
    "pattern": "p19",
    "wordBank": [
      { "ja": "毎日", "furigana": "毎日[まいにち]", "en": "every day" },
      { "ja": "運動する", "furigana": "運動[うんどう]する", "en": "exercise" },
      { "ja": "つもり", "furigana": "つもり", "en": "intention" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "休む", "furigana": "休[やす]む", "en": "rest" },
      { "ja": "食べる", "furigana": "食[た]べる", "en": "eat" }
    ]
  },
  {
    "kanji": "食事の前に手を洗います",
    "kana": "しょくじのまえにてをあらいます",
    "furigana": "食事[しょくじ]の前[まえ]に手[て]を洗[あら]います",
    "translation": "I wash my hands before meals.",
    "distractors": ["I wash my hands after meals.", "I wash my face before meals."],
    "pattern": "p20",
    "wordBank": [
      { "ja": "食事", "furigana": "食事[しょくじ]", "en": "meal" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "前に", "furigana": "前[まえ]に", "en": "before" },
      { "ja": "手", "furigana": "手[て]", "en": "hand" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "洗います", "furigana": "洗[あら]います", "en": "wash" },
      { "ja": "食べます", "furigana": "食[た]べます", "en": "eat" },
      { "ja": "後で", "furigana": "後[あと]で", "en": "afterwards" }
    ]
  },
  {
    "kanji": "出かける前に電話します",
    "kana": "でかけるまえにでんわします",
    "furigana": "出[で]かける前[まえ]に電話[でんわ]します",
    "translation": "I telephone before going out.",
    "distractors": ["I telephone after going out.", "I telephone before going to bed."],
    "pattern": "p20",
    "wordBank": [
      { "ja": "出かける", "furigana": "出[で]かける", "en": "go out" },
      { "ja": "前に", "furigana": "前[まえ]に", "en": "before" },
      { "ja": "電話します", "furigana": "電話[でんわ]します", "en": "telephone" },
      { "ja": "帰って", "furigana": "帰[かえ]って", "en": "go home" },
      { "ja": "会います", "furigana": "会[あ]います", "en": "meet" }
    ]
  },
  {
    "kanji": "買う前に考えます",
    "kana": "かうまえにかんがえます",
    "furigana": "買[か]う前[まえ]に考[かんが]えます",
    "translation": "I think before buying.",
    "distractors": ["I think after buying.", "I buy without thinking."],
    "pattern": "p20",
    "wordBank": [
      { "ja": "買う", "furigana": "買[か]う", "en": "buy" },
      { "ja": "前に", "furigana": "前[まえ]に", "en": "before" },
      { "ja": "考えます", "furigana": "考[かんが]えます", "en": "think" },
      { "ja": "売る", "furigana": "売[う]る", "en": "sell" },
      { "ja": "決めます", "furigana": "決[き]めます", "en": "decide" }
    ]
  },
  {
    "kanji": "家を出る前にドアを閉めます",
    "kana": "いえをでるまえにドアをしめます",
    "furigana": "家[いえ]を出[で]る前[まえ]にドアを閉[し]めます",
    "translation": "I close the door before leaving the house.",
    "distractors": ["I close the door after leaving the house.", "I open the door before leaving the house."],
    "pattern": "p20",
    "wordBank": [
      { "ja": "家", "furigana": "家[いえ]", "en": "house" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "出る", "furigana": "出[で]る", "en": "leave" },
      { "ja": "前に", "furigana": "前[まえ]に", "en": "before" },
      { "ja": "ドア", "furigana": "ドア", "en": "door" },
      { "ja": "閉めます", "furigana": "閉[し]めます", "en": "close" },
      { "ja": "開けます", "furigana": "開[あ]けます", "en": "open" },
      { "ja": "入ります", "furigana": "入[はい]ります", "en": "enter" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "旅行の前に地図を買います",
    "kana": "りょこうのまえにちずをかいます",
    "furigana": "旅行[りょこう]の前[まえ]に地図[ちず]を買[か]います",
    "translation": "I buy a map before the trip.",
    "distractors": ["I buy a map after the trip.", "I buy a ticket before the trip."],
    "pattern": "p20",
    "wordBank": [
      { "ja": "旅行", "furigana": "旅行[りょこう]", "en": "trip" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "前に", "furigana": "前[まえ]に", "en": "before" },
      { "ja": "地図", "furigana": "地図[ちず]", "en": "map" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買います", "furigana": "買[か]います", "en": "buy" },
      { "ja": "売ります", "furigana": "売[う]ります", "en": "sell" },
      { "ja": "持ちます", "furigana": "持[も]ちます", "en": "carry" }
    ]
  },
  {
    "kanji": "日本で働きたいと思います",
    "kana": "にほんではたらきたいとおもいます",
    "furigana": "日本[にほん]で働[はたら]きたいと思[おも]います",
    "translation": "I think I'd like to work in Japan.",
    "distractors": ["I think I'd like to study in Japan.", "I don't think I'd like to work in Japan."],
    "pattern": "p21",
    "wordBank": [
      { "ja": "日本", "furigana": "日本[にほん]", "en": "Japan" },
      { "ja": "で", "furigana": "で", "en": "in" },
      { "ja": "働きたい", "furigana": "働[はたら]きたい", "en": "want to work" },
      { "ja": "と", "furigana": "と", "en": "quoting particle" },
      { "ja": "思います", "furigana": "思[おも]います", "en": "think" },
      { "ja": "住みたい", "furigana": "住[す]みたい", "en": "want to live" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" }
    ]
  },
  {
    "kanji": "もっと日本語を勉強したいと思います",
    "kana": "もっとにほんごをべんきょうしたいとおもいます",
    "furigana": "もっと日本語[にほんご]を勉強[べんきょう]したいと思[おも]います",
    "translation": "I think I want to study Japanese more.",
    "distractors": ["I think I want to study Japanese less.", "I think I want to study Chinese more."],
    "pattern": "p21",
    "wordBank": [
      { "ja": "もっと", "furigana": "もっと", "en": "more" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "勉強したい", "furigana": "勉強[べんきょう]したい", "en": "want to study" },
      { "ja": "と", "furigana": "と", "en": "quoting particle" },
      { "ja": "思います", "furigana": "思[おも]います", "en": "think" },
      { "ja": "教えたい", "furigana": "教[おし]えたい", "en": "want to teach" },
      { "ja": "話します", "furigana": "話[はな]します", "en": "speak" }
    ]
  },
  {
    "kanji": "早く家に帰りたいと思います",
    "kana": "はやくいえにかえりたいとおもいます",
    "furigana": "早[はや]く家[いえ]に帰[かえ]りたいと思[おも]います",
    "translation": "I think I want to go home soon.",
    "distractors": ["I think I want to go home later.", "I think I want to go to work soon."],
    "pattern": "p21",
    "wordBank": [
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "家", "furigana": "家[いえ]", "en": "house" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "帰りたい", "furigana": "帰[かえ]りたい", "en": "want to go home" },
      { "ja": "と", "furigana": "と", "en": "quoting particle" },
      { "ja": "思います", "furigana": "思[おも]います", "en": "think" },
      { "ja": "行きたい", "furigana": "行[い]きたい", "en": "want to go" },
      { "ja": "来たい", "furigana": "来[き]たい", "en": "want to come" }
    ]
  },
  {
    "kanji": "少し休みたいと思います",
    "kana": "すこしやすみたいとおもいます",
    "furigana": "少[すこ]し休[やす]みたいと思[おも]います",
    "translation": "I think I want to rest a little.",
    "distractors": ["I think I want to work a little.", "I don't think I want to rest."],
    "pattern": "p21",
    "wordBank": [
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "休みたい", "furigana": "休[やす]みたい", "en": "want to rest" },
      { "ja": "と", "furigana": "と", "en": "quoting particle" },
      { "ja": "思います", "furigana": "思[おも]います", "en": "think" },
      { "ja": "働きたい", "furigana": "働[はたら]きたい", "en": "want to work" },
      { "ja": "食べたい", "furigana": "食[た]べたい", "en": "want to eat" }
    ]
  },
  {
    "kanji": "新しい車を買いたいと思います",
    "kana": "あたらしいくるまをかいたいとおもいます",
    "furigana": "新[あたら]しい車[くるま]を買[か]いたいと思[おも]います",
    "translation": "I think I want to buy a new car.",
    "distractors": ["I think I want to buy a new bike.", "I don't think I want to buy a new car."],
    "pattern": "p21",
    "wordBank": [
      { "ja": "新しい", "furigana": "新[あたら]しい", "en": "new" },
      { "ja": "車", "furigana": "車[くるま]", "en": "car" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買いたい", "furigana": "買[か]いたい", "en": "want to buy" },
      { "ja": "と", "furigana": "と", "en": "quoting particle" },
      { "ja": "思います", "furigana": "思[おも]います", "en": "think" },
      { "ja": "売りたい", "furigana": "売[う]りたい", "en": "want to sell" },
      { "ja": "使いたい", "furigana": "使[つか]いたい", "en": "want to use" }
    ]
  },
  {
    "kanji": "友達に本を貸してあげました",
    "kana": "ともだちにほんをかしてあげました",
    "furigana": "友達[ともだち]に本[ほん]を貸[か]してあげました",
    "translation": "I lent my friend a book.",
    "distractors": ["My friend lent me a book.", "I lent my friend a pen."],
    "pattern": "p25",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "貸して", "furigana": "貸[か]して", "en": "lend" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" },
      { "ja": "借りて", "furigana": "借[か]りて", "en": "borrow" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" }
    ]
  },
  {
    "kanji": "母に花を買ってあげました",
    "kana": "ははにはなをかってあげました",
    "furigana": "母[はは]に花[はな]を買[か]ってあげました",
    "translation": "I bought flowers for my mother.",
    "distractors": ["My mother bought flowers for me.", "I bought a present for my mother."],
    "pattern": "p25",
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "花", "furigana": "花[はな]", "en": "flower" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買って", "furigana": "買[か]って", "en": "buy" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" }
    ]
  },
  {
    "kanji": "子供に靴を洗ってあげました",
    "kana": "こどもにくつをあらってあげました",
    "furigana": "子供[こども]に靴[くつ]を洗[あら]ってあげました",
    "translation": "I washed my child's shoes for him.",
    "distractors": ["I washed my own shoes.", "I bought shoes for my child."],
    "pattern": "p25",
    "wordBank": [
      { "ja": "子供", "furigana": "子供[こども]", "en": "child" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "靴", "furigana": "靴[くつ]", "en": "shoes" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "洗って", "furigana": "洗[あら]って", "en": "wash" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" },
      { "ja": "あげます", "furigana": "あげます", "en": "do (for someone)" }
    ]
  },
  {
    "kanji": "友達に日本語を教えてあげました",
    "kana": "ともだちににほんごをおしえてあげました",
    "furigana": "友達[ともだち]に日本語[にほんご]を教[おし]えてあげました",
    "translation": "I taught my friend some Japanese.",
    "distractors": ["My friend taught me some Japanese.", "I taught my friend some English."],
    "pattern": "p25",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "teach" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" },
      { "ja": "習って", "furigana": "習[なら]って", "en": "learn" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" }
    ]
  },
  {
    "kanji": "駅まで送ってあげましょうか",
    "kana": "えきまでおくってあげましょうか",
    "furigana": "駅[えき]まで送[おく]ってあげましょうか",
    "translation": "Shall I take you to the station?",
    "distractors": ["Shall I take you to the airport?", "Shall I take you home?"],
    "pattern": "p25",
    "wordBank": [
      { "ja": "駅", "furigana": "駅[えき]", "en": "station" },
      { "ja": "まで", "furigana": "まで", "en": "as far as" },
      { "ja": "送って", "furigana": "送[おく]って", "en": "see off" },
      { "ja": "あげましょうか", "furigana": "あげましょうか", "en": "shall I do (for you)" },
      { "ja": "待って", "furigana": "待[ま]って", "en": "wait" },
      { "ja": "もらいましょうか", "furigana": "もらいましょうか", "en": "shall I receive" }
    ]
  },
  {
    "kanji": "友達が本を貸してくれました",
    "kana": "ともだちがほんをかしてくれました",
    "furigana": "友達[ともだち]が本[ほん]を貸[か]してくれました",
    "translation": "My friend lent me a book.",
    "distractors": ["I lent my friend a book.", "My friend lent me a pen."],
    "pattern": "p26",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "貸して", "furigana": "貸[か]して", "en": "lend" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" },
      { "ja": "借りて", "furigana": "借[か]りて", "en": "borrow" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" }
    ]
  },
  {
    "kanji": "母が朝ご飯を作ってくれました",
    "kana": "ははがあさごはんをつくってくれました",
    "furigana": "母[はは]が朝[あさ]ご飯[はん]を作[つく]ってくれました",
    "translation": "My mother made breakfast for me.",
    "distractors": ["I made breakfast for my mother.", "My mother made dinner for me."],
    "pattern": "p26",
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "朝", "furigana": "朝[あさ]", "en": "morning" },
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" },
      { "ja": "買って", "furigana": "買[か]って", "en": "buy" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" }
    ]
  },
  {
    "kanji": "先生が日本語を教えてくれました",
    "kana": "せんせいがにほんごをおしえてくれました",
    "furigana": "先生[せんせい]が日本語[にほんご]を教[おし]えてくれました",
    "translation": "The teacher taught me Japanese.",
    "distractors": ["I taught the teacher Japanese.", "The teacher taught me English."],
    "pattern": "p26",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "teach" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" },
      { "ja": "習って", "furigana": "習[なら]って", "en": "learn" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" }
    ]
  },
  {
    "kanji": "友達が駅まで送ってくれました",
    "kana": "ともだちがえきまでおくってくれました",
    "furigana": "友達[ともだち]が駅[えき]まで送[おく]ってくれました",
    "translation": "My friend took me to the station.",
    "distractors": ["I took my friend to the station.", "My friend took me to the airport."],
    "pattern": "p26",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "駅", "furigana": "駅[えき]", "en": "station" },
      { "ja": "まで", "furigana": "まで", "en": "as far as" },
      { "ja": "送って", "furigana": "送[おく]って", "en": "see off" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" },
      { "ja": "待って", "furigana": "待[ま]って", "en": "wait" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" }
    ]
  },
  {
    "kanji": "誰が手伝ってくれましたか",
    "kana": "だれがてつだってくれましたか",
    "furigana": "誰[だれ]が手伝[てつだ]ってくれましたか",
    "translation": "Who helped you?",
    "distractors": ["Who did you help?", "Did someone help your friend?"],
    "pattern": "p26",
    "wordBank": [
      { "ja": "誰", "furigana": "誰[だれ]", "en": "who" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "手伝って", "furigana": "手伝[てつだ]って", "en": "help" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" },
      { "ja": "か", "furigana": "か", "en": "question marker" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "teach" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" }
    ]
  },
  {
    "kanji": "友達に本を貸してもらいました",
    "kana": "ともだちにほんをかしてもらいました",
    "furigana": "友達[ともだち]に本[ほん]を貸[か]してもらいました",
    "translation": "I had my friend lend me a book.",
    "distractors": ["I lent my friend a book.", "I had my teacher lend me a book."],
    "pattern": "p27",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "from" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "貸して", "furigana": "貸[か]して", "en": "lend" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" }
    ]
  },
  {
    "kanji": "先生に日本語を教えてもらいました",
    "kana": "せんせいににほんごをおしえてもらいました",
    "furigana": "先生[せんせい]に日本語[にほんご]を教[おし]えてもらいました",
    "translation": "I had the teacher teach me Japanese.",
    "distractors": ["I taught the teacher Japanese.", "I had the teacher teach me English."],
    "pattern": "p27",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "from" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "teach" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "習って", "furigana": "習[なら]って", "en": "learn" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" }
    ]
  },
  {
    "kanji": "母に朝ご飯を作ってもらいました",
    "kana": "ははにあさごはんをつくってもらいました",
    "furigana": "母[はは]に朝[あさ]ご飯[はん]を作[つく]ってもらいました",
    "translation": "I had my mother make breakfast for me.",
    "distractors": ["I made breakfast for my mother.", "I had my mother make dinner for me."],
    "pattern": "p27",
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "に", "furigana": "に", "en": "from" },
      { "ja": "朝", "furigana": "朝[あさ]", "en": "morning" },
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "買って", "furigana": "買[か]って", "en": "buy" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" }
    ]
  },
  {
    "kanji": "友達に駅まで送ってもらいました",
    "kana": "ともだちにえきまでおくってもらいました",
    "furigana": "友達[ともだち]に駅[えき]まで送[おく]ってもらいました",
    "translation": "My friend took me to the station.",
    "distractors": ["I took my friend to the station.", "My friend took me to the airport."],
    "pattern": "p27",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "from" },
      { "ja": "駅", "furigana": "駅[えき]", "en": "station" },
      { "ja": "まで", "furigana": "まで", "en": "as far as" },
      { "ja": "送って", "furigana": "送[おく]って", "en": "see off" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "待って", "furigana": "待[ま]って", "en": "wait" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" }
    ]
  },
  {
    "kanji": "誰に手伝ってもらいましたか",
    "kana": "だれにてつだってもらいましたか",
    "furigana": "誰[だれ]に手伝[てつだ]ってもらいましたか",
    "translation": "Who did you have help you?",
    "distractors": ["Who did you help?", "Who helped your friend?"],
    "pattern": "p27",
    "wordBank": [
      { "ja": "誰", "furigana": "誰[だれ]", "en": "who" },
      { "ja": "に", "furigana": "に", "en": "from" },
      { "ja": "手伝って", "furigana": "手伝[てつだ]って", "en": "help" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "か", "furigana": "か", "en": "question marker" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "teach" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" }
    ]
  },
  {
    "kanji": "明日は雨かもしれない",
    "kana": "あしたはあめかもしれない",
    "furigana": "明日[あした]は雨[あめ]かもしれない",
    "translation": "It might rain tomorrow.",
    "distractors": ["It might rain today.", "It won't rain tomorrow."],
    "pattern": "p28",
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "かもしれない", "furigana": "かもしれない", "en": "might be" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "でしょう", "furigana": "でしょう", "en": "probably" }
    ]
  },
  {
    "kanji": "田中さんはもう帰ったかもしれない",
    "kana": "たなかさんはもうかえったかもしれない",
    "furigana": "田中[たなか]さんはもう帰[かえ]ったかもしれない",
    "translation": "Mr Tanaka might have gone home already.",
    "distractors": ["Mr Tanaka has definitely gone home already.", "Mr Tanaka might have gone to work already."],
    "pattern": "p28",
    "wordBank": [
      { "ja": "田中", "furigana": "田中[たなか]", "en": "Tanaka" },
      { "ja": "さん", "furigana": "さん", "en": "Mr./Ms." },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "もう", "furigana": "もう", "en": "already" },
      { "ja": "帰った", "furigana": "帰[かえ]った", "en": "went home" },
      { "ja": "かもしれない", "furigana": "かもしれない", "en": "might" },
      { "ja": "来た", "furigana": "来[き]た", "en": "came" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" }
    ]
  },
  {
    "kanji": "この料理は辛いかもしれない",
    "kana": "このりょうりはからいかもしれない",
    "furigana": "この料理[りょうり]は辛[から]いかもしれない",
    "translation": "This dish might be spicy.",
    "distractors": ["This dish might be sweet.", "This dish is definitely spicy."],
    "pattern": "p28",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "料理", "furigana": "料理[りょうり]", "en": "dish" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "辛い", "furigana": "辛[から]い", "en": "spicy" },
      { "ja": "かもしれない", "furigana": "かもしれない", "en": "might be" },
      { "ja": "甘い", "furigana": "甘[あま]い", "en": "sweet" },
      { "ja": "美味しい", "furigana": "美味[おい]しい", "en": "delicious" }
    ]
  },
  {
    "kanji": "明日は忙しいかもしれない",
    "kana": "あしたはいそがしいかもしれない",
    "furigana": "明日[あした]は忙[いそが]しいかもしれない",
    "translation": "I might be busy tomorrow.",
    "distractors": ["I am definitely busy tomorrow.", "I might be busy today."],
    "pattern": "p28",
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "忙しい", "furigana": "忙[いそが]しい", "en": "busy" },
      { "ja": "かもしれない", "furigana": "かもしれない", "en": "might be" },
      { "ja": "暇", "furigana": "暇[ひま]", "en": "free" },
      { "ja": "大丈夫", "furigana": "大丈夫[だいじょうぶ]", "en": "all right" }
    ]
  },
  {
    "kanji": "その話は本当かもしれない",
    "kana": "そのはなしはほんとうかもしれない",
    "furigana": "その話[はなし]は本当[ほんとう]かもしれない",
    "translation": "That story might be true.",
    "distractors": ["That story is definitely true.", "That story might be a lie."],
    "pattern": "p28",
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "that" },
      { "ja": "話", "furigana": "話[はなし]", "en": "story" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "本当", "furigana": "本当[ほんとう]", "en": "true" },
      { "ja": "かもしれない", "furigana": "かもしれない", "en": "might be" },
      { "ja": "嘘", "furigana": "嘘[うそ]", "en": "lie" },
      { "ja": "違う", "furigana": "違[ちが]う", "en": "differ" }
    ]
  },
  {
    "kanji": "田中さんはもう着いたはずです",
    "kana": "たなかさんはもうついたはずです",
    "furigana": "田中[たなか]さんはもう着[つ]いたはずです",
    "translation": "Mr Tanaka should have arrived already.",
    "distractors": ["Mr Tanaka should arrive tomorrow.", "Mr Tanaka might have arrived already."],
    "pattern": "p29",
    "wordBank": [
      { "ja": "田中", "furigana": "田中[たなか]", "en": "Tanaka" },
      { "ja": "さん", "furigana": "さん", "en": "Mr./Ms." },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "もう", "furigana": "もう", "en": "already" },
      { "ja": "着いた", "furigana": "着[つ]いた", "en": "arrived" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "出発した", "furigana": "出発[しゅっぱつ]した", "en": "departed" },
      { "ja": "来た", "furigana": "来[き]た", "en": "came" }
    ]
  },
  {
    "kanji": "明日は晴れるはずです",
    "kana": "あしたははれるはずです",
    "furigana": "明日[あした]は晴[は]れるはずです",
    "translation": "It should clear up tomorrow.",
    "distractors": ["It should rain tomorrow.", "It might clear up tomorrow."],
    "pattern": "p29",
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "晴れる", "furigana": "晴[は]れる", "en": "clear up" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "降る", "furigana": "降[ふ]る", "en": "fall" }
    ]
  },
  {
    "kanji": "先生はもう知っているはずです",
    "kana": "せんせいはもうしっているはずです",
    "furigana": "先生[せんせい]はもう知[し]っているはずです",
    "translation": "The teacher should know already.",
    "distractors": ["The teacher shouldn't know yet.", "The teacher might know already."],
    "pattern": "p29",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "もう", "furigana": "もう", "en": "already" },
      { "ja": "知って", "furigana": "知[し]って", "en": "know" },
      { "ja": "いる", "furigana": "いる", "en": "be" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "聞いた", "furigana": "聞[き]いた", "en": "heard" },
      { "ja": "言った", "furigana": "言[い]った", "en": "said" }
    ]
  },
  {
    "kanji": "電車は八時に来るはずです",
    "kana": "でんしゃははちじにくるはずです",
    "furigana": "電車[でんしゃ]は八時[はちじ]に来[く]るはずです",
    "translation": "The train should come at eight.",
    "distractors": ["The train should come at nine.", "The bus should come at eight."],
    "pattern": "p29",
    "wordBank": [
      { "ja": "電車", "furigana": "電車[でんしゃ]", "en": "train" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "八時", "furigana": "八時[はちじ]", "en": "eight o'clock" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "来る", "furigana": "来[く]る", "en": "come" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "出る", "furigana": "出[で]る", "en": "leave" },
      { "ja": "遅れる", "furigana": "遅[おく]れる", "en": "be late" }
    ]
  },
  {
    "kanji": "この店は日曜日は休みのはずです",
    "kana": "このみせはにちようびはやすみのはずです",
    "furigana": "この店[みせ]は日曜日[にちようび]は休[やす]みのはずです",
    "translation": "This shop should be closed on Sundays.",
    "distractors": ["This shop should be open on Sundays.", "This shop should be closed on Saturdays."],
    "pattern": "p29",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "店", "furigana": "店[みせ]", "en": "shop" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "日曜日", "furigana": "日曜日[にちようび]", "en": "Sunday" },
      { "ja": "休み", "furigana": "休[やす]み", "en": "closed" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "開いて", "furigana": "開[あ]いて", "en": "open" },
      { "ja": "営業", "furigana": "営業[えいぎょう]", "en": "business" },
      { "ja": "は", "furigana": "は", "en": "topic marker" }
    ]
  },
  {
    "kanji": "このペンを使ってもいいですか",
    "kana": "このペンをつかってもいいですか",
    "furigana": "このペンを使[つか]ってもいいですか",
    "translation": "May I use this pen?",
    "distractors": ["May I use this phone?", "May I use that pen?"],
    "pattern": "p12",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "ペン", "furigana": "ペン", "en": "pen" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "使って", "furigana": "使[つか]って", "en": "use" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "いい", "furigana": "いい", "en": "okay" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "書いて", "furigana": "書[か]いて", "en": "write" },
      { "ja": "入って", "furigana": "入[はい]って", "en": "enter" }
    ]
  },
  {
    "kanji": "電気を消してもいいですか",
    "kana": "でんきをけしてもいいですか",
    "furigana": "電気[でんき]を消[け]してもいいですか",
    "translation": "May I turn off the light?",
    "distractors": ["May I turn on the light?", "May I turn off the TV?"],
    "pattern": "p12",
    "wordBank": [
      { "ja": "電気", "furigana": "電気[でんき]", "en": "electricity / light" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "消して", "furigana": "消[け]して", "en": "turn off" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "いい", "furigana": "いい", "en": "okay" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "つけて", "furigana": "つ[つ]けて", "en": "turn on" },
      { "ja": "開けて", "furigana": "開[あ]けて", "en": "turn on" }
    ]
  },
  {
    "kanji": "ちょっと休んでもいいですか",
    "kana": "ちょっとやすんでもいいですか",
    "furigana": "ちょっと休[やす]んでもいいですか",
    "translation": "May I rest for a moment?",
    "distractors": ["May I work for a moment?", "May I leave for a moment?"],
    "pattern": "p12",
    "wordBank": [
      { "ja": "ちょっと", "furigana": "ちょっと", "en": "a little" },
      { "ja": "休んで", "furigana": "休[やす]んで", "en": "rest" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "いい", "furigana": "いい", "en": "okay" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "寝て", "furigana": "寝[ね]て", "en": "sleep" },
      { "ja": "書いて", "furigana": "書[か]いて", "en": "write" }
    ]
  },
  {
    "kanji": "音楽を聞いてもいいですか",
    "kana": "おんがくをきいてもいいですか",
    "furigana": "音楽[おんがく]を聞[き]いてもいいですか",
    "translation": "May I listen to music?",
    "distractors": ["May I watch TV?", "May I listen to the radio?"],
    "pattern": "p12",
    "wordBank": [
      { "ja": "音楽", "furigana": "音楽[おんがく]", "en": "music" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "listen" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "いい", "furigana": "いい", "en": "okay" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "見て", "furigana": "見[み]て", "en": "watch" },
      { "ja": "書いて", "furigana": "書[か]いて", "en": "write" }
    ]
  },
  {
    "kanji": "この本を読んでもいいですか",
    "kana": "このほんをよんでもいいですか",
    "furigana": "この本[ほん]を読[よ]んでもいいですか",
    "translation": "May I read this book?",
    "distractors": ["May I borrow this book?", "May I read that magazine?"],
    "pattern": "p12",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "読んで", "furigana": "読[よ]んで", "en": "read" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "いい", "furigana": "いい", "en": "okay" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "書いて", "furigana": "書[か]いて", "en": "write" },
      { "ja": "入って", "furigana": "入[はい]って", "en": "enter" }
    ]
  },
  {
    "kanji": "トイレに行ってもいいですか",
    "kana": "トイレにいってもいいですか",
    "furigana": "トイレに行[い]ってもいいですか",
    "translation": "May I go to the toilet?",
    "distractors": ["May I go home?", "May I go outside?"],
    "pattern": "p12",
    "wordBank": [
      { "ja": "トイレ", "furigana": "トイレ", "en": "toilet" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "行って", "furigana": "行[い]って", "en": "go" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "いい", "furigana": "いい", "en": "okay" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "帰って", "furigana": "帰[かえ]って", "en": "go home" },
      { "ja": "書いて", "furigana": "書[か]いて", "en": "write" }
    ]
  },
  {
    "kanji": "ここに車を止めてはいけません",
    "kana": "ここにくるまをとめてはいけません",
    "furigana": "ここに車[くるま]を止[と]めてはいけません",
    "translation": "You must not park a car here.",
    "distractors": ["You may park a car here.", "You must not park a bicycle here."],
    "pattern": "p13",
    "wordBank": [
      { "ja": "ここ", "furigana": "ここ", "en": "here" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "車", "furigana": "車[くるま]", "en": "car" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "止めて", "furigana": "止[と]めて", "en": "stop" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いけません", "furigana": "いけません", "en": "must not" },
      { "ja": "走って", "furigana": "走[はし]って", "en": "run" },
      { "ja": "話して", "furigana": "話[はな]して", "en": "talk" }
    ]
  },
  {
    "kanji": "教室で話してはいけません",
    "kana": "きょうしつではなしてはいけません",
    "furigana": "教室[きょうしつ]で話[はな]してはいけません",
    "translation": "You must not talk in the classroom.",
    "distractors": ["You may talk in the classroom.", "You must not talk in the library."],
    "pattern": "p13",
    "wordBank": [
      { "ja": "教室", "furigana": "教室[きょうしつ]", "en": "classroom" },
      { "ja": "で", "furigana": "で", "en": "in" },
      { "ja": "話して", "furigana": "話[はな]して", "en": "talk" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いけません", "furigana": "いけません", "en": "must not" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "listen" },
      { "ja": "走って", "furigana": "走[はし]って", "en": "run" }
    ]
  },
  {
    "kanji": "このドアを開けてはいけません",
    "kana": "このドアをあけてはいけません",
    "furigana": "このドアを開[あ]けてはいけません",
    "translation": "You must not open this door.",
    "distractors": ["You may open this door.", "You must not open that window."],
    "pattern": "p13",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "ドア", "furigana": "ドア", "en": "door" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "開けて", "furigana": "開[あ]けて", "en": "open" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いけません", "furigana": "いけません", "en": "must not" },
      { "ja": "閉めて", "furigana": "閉[し]めて", "en": "close" },
      { "ja": "走って", "furigana": "走[はし]って", "en": "run" }
    ]
  },
  {
    "kanji": "人の日記を読んではいけません",
    "kana": "ひとのにっきをよんではいけません",
    "furigana": "人[ひと]の日記[にっき]を読[よ]んではいけません",
    "translation": "You must not read someone's diary.",
    "distractors": ["You may read someone's diary.", "You must not read someone's letter."],
    "pattern": "p13",
    "wordBank": [
      { "ja": "人", "furigana": "人[ひと]", "en": "person" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "日記", "furigana": "日記[にっき]", "en": "diary" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "読んで", "furigana": "読[よ]んで", "en": "read" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いけません", "furigana": "いけません", "en": "must not" },
      { "ja": "書いて", "furigana": "書[か]いて", "en": "write" },
      { "ja": "走って", "furigana": "走[はし]って", "en": "run" }
    ]
  },
  {
    "kanji": "ここで遊んではいけません",
    "kana": "ここであそんではいけません",
    "furigana": "ここで遊[あそ]んではいけません",
    "translation": "You must not play here.",
    "distractors": ["You may play here.", "You must not run here."],
    "pattern": "p13",
    "wordBank": [
      { "ja": "ここ", "furigana": "ここ", "en": "here" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "遊んで", "furigana": "遊[あそ]んで", "en": "play" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いけません", "furigana": "いけません", "en": "must not" },
      { "ja": "走って", "furigana": "走[はし]って", "en": "run" },
      { "ja": "話して", "furigana": "話[はな]して", "en": "talk" }
    ]
  },
  {
    "kanji": "ここでタバコを吸ってはいけません",
    "kana": "ここでタバコをすってはいけません",
    "furigana": "ここでタバコを吸[す]ってはいけません",
    "translation": "You must not smoke here.",
    "distractors": ["You may smoke here.", "You must not eat here."],
    "pattern": "p13",
    "wordBank": [
      { "ja": "ここ", "furigana": "ここ", "en": "here" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "タバコ", "furigana": "タバコ", "en": "cigarette" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "吸って", "furigana": "吸[す]って", "en": "smoke" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いけません", "furigana": "いけません", "en": "must not" },
      { "ja": "飲んで", "furigana": "飲[の]んで", "en": "drink" },
      { "ja": "走って", "furigana": "走[はし]って", "en": "run" }
    ]
  },
  {
    "kanji": "京都へ行ったことがあります",
    "kana": "きょうとへいったことがあります",
    "furigana": "京都[きょうと]へ行[い]ったことがあります",
    "translation": "I have been to Kyoto.",
    "distractors": ["I have never been to Kyoto.", "I have been to Osaka."],
    "pattern": "p14",
    "wordBank": [
      { "ja": "京都", "furigana": "京都[きょうと]", "en": "Kyoto" },
      { "ja": "へ", "furigana": "へ", "en": "to" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "来た", "furigana": "来[き]た", "en": "came" },
      { "ja": "帰った", "furigana": "帰[かえ]った", "en": "returned" }
    ]
  },
  {
    "kanji": "この歌を聞いたことがあります",
    "kana": "このうたをきいたことがあります",
    "furigana": "この歌[うた]を聞[き]いたことがあります",
    "translation": "I have heard this song.",
    "distractors": ["I have never heard this song.", "I have sung this song."],
    "pattern": "p14",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "歌", "furigana": "歌[うた]", "en": "song" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "聞いた", "furigana": "聞[き]いた", "en": "heard" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "歌った", "furigana": "歌[うた]った", "en": "sang" },
      { "ja": "見た", "furigana": "見[み]た", "en": "saw" }
    ]
  },
  {
    "kanji": "日本料理を食べたことがあります",
    "kana": "にほんりょうりをたべたことがあります",
    "furigana": "日本料理[にほんりょうり]を食[た]べたことがあります",
    "translation": "I have eaten Japanese food.",
    "distractors": ["I have never eaten Japanese food.", "I have eaten Chinese food."],
    "pattern": "p14",
    "wordBank": [
      { "ja": "日本料理", "furigana": "日本料理[にほんりょうり]", "en": "Japanese food" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べた", "furigana": "食[た]べた", "en": "ate" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "作った", "furigana": "作[つく]った", "en": "made" },
      { "ja": "見た", "furigana": "見[み]た", "en": "saw" }
    ]
  },
  {
    "kanji": "海で泳いだことがあります",
    "kana": "うみでおよいだことがあります",
    "furigana": "海[うみ]で泳[およ]いだことがあります",
    "translation": "I have swum in the sea.",
    "distractors": ["I have never swum in the sea.", "I have swum in the river."],
    "pattern": "p14",
    "wordBank": [
      { "ja": "海", "furigana": "海[うみ]", "en": "sea" },
      { "ja": "で", "furigana": "で", "en": "in" },
      { "ja": "泳いだ", "furigana": "泳[およ]いだ", "en": "swam" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "走った", "furigana": "走[はし]った", "en": "ran" },
      { "ja": "見た", "furigana": "見[み]た", "en": "saw" }
    ]
  },
  {
    "kanji": "その店に行ったことがあります",
    "kana": "そのみせにいったことがあります",
    "furigana": "その店[みせ]に行[い]ったことがあります",
    "translation": "I have been to that shop.",
    "distractors": ["I have never been to that shop.", "I have been to that restaurant."],
    "pattern": "p14",
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "that" },
      { "ja": "店", "furigana": "店[みせ]", "en": "shop" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "買った", "furigana": "買[か]った", "en": "bought" },
      { "ja": "見た", "furigana": "見[み]た", "en": "saw" }
    ]
  },
  {
    "kanji": "この歌を歌ったことがあります",
    "kana": "このうたをうたったことがあります",
    "furigana": "この歌[うた]を歌[うた]ったことがあります",
    "translation": "I have sung this song.",
    "distractors": ["I have heard this song.", "I have never sung this song."],
    "pattern": "p14",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "歌", "furigana": "歌[うた]", "en": "song" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "歌った", "furigana": "歌[うた]った", "en": "sang" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "聞いた", "furigana": "聞[き]いた", "en": "heard" },
      { "ja": "見た", "furigana": "見[み]た", "en": "saw" }
    ]
  },
  {
    "kanji": "早く病院へ行ったほうがいいです",
    "kana": "はやくびょういんへいったほうがいいです",
    "furigana": "早[はや]く病院[びょういん]へ行[い]ったほうがいいです",
    "translation": "You had better go to hospital soon.",
    "distractors": ["You had better go to hospital later.", "You had better go to the dentist soon."],
    "pattern": "p15",
    "wordBank": [
      { "ja": "早く", "furigana": "早[はや]く", "en": "soon" },
      { "ja": "病院", "furigana": "病院[びょういん]", "en": "hospital" },
      { "ja": "へ", "furigana": "へ", "en": "to" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" },
      { "ja": "ほう", "furigana": "ほう", "en": "side" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "帰った", "furigana": "帰[かえ]った", "en": "went home" },
      { "ja": "飲んだ", "furigana": "飲[の]んだ", "en": "drank" }
    ]
  },
  {
    "kanji": "先生に相談したほうがいいです",
    "kana": "せんせいにそうだんしたほうがいいです",
    "furigana": "先生[せんせい]に相談[そうだん]したほうがいいです",
    "translation": "You had better talk it over with the teacher.",
    "distractors": ["You had better not talk it over with the teacher.", "You had better talk it over with your friend."],
    "pattern": "p15",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "with" },
      { "ja": "相談した", "furigana": "相談[そうだん]した", "en": "consulted" },
      { "ja": "ほう", "furigana": "ほう", "en": "side" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "話した", "furigana": "話[はな]した", "en": "talked" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" }
    ]
  },
  {
    "kanji": "もっと運動したほうがいいです",
    "kana": "もっとうんどうしたほうがいいです",
    "furigana": "もっと運動[うんどう]したほうがいいです",
    "translation": "You had better exercise more.",
    "distractors": ["You had better exercise less.", "You had better sleep more."],
    "pattern": "p15",
    "wordBank": [
      { "ja": "もっと", "furigana": "もっと", "en": "more" },
      { "ja": "運動した", "furigana": "運動[うんどう]した", "en": "exercised" },
      { "ja": "ほう", "furigana": "ほう", "en": "side" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "食べた", "furigana": "食[た]べた", "en": "ate" },
      { "ja": "飲んだ", "furigana": "飲[の]んだ", "en": "drank" }
    ]
  },
  {
    "kanji": "今日は休んだほうがいいです",
    "kana": "きょうはやすんだほうがいいです",
    "furigana": "今日[きょう]は休[やす]んだほうがいいです",
    "translation": "You had better rest today.",
    "distractors": ["You had better work today.", "You had better rest tomorrow."],
    "pattern": "p15",
    "wordBank": [
      { "ja": "今日", "furigana": "今日[きょう]", "en": "today" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "休んだ", "furigana": "休[やす]んだ", "en": "rested" },
      { "ja": "ほう", "furigana": "ほう", "en": "side" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "働いた", "furigana": "働[はたら]いた", "en": "worked" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" }
    ]
  },
  {
    "kanji": "バスで行ったほうがいいです",
    "kana": "バスでいったほうがいいです",
    "furigana": "バスで行[い]ったほうがいいです",
    "translation": "You had better go by bus.",
    "distractors": ["You had better go by train.", "You had better not go by bus."],
    "pattern": "p15",
    "wordBank": [
      { "ja": "バス", "furigana": "バス", "en": "bus" },
      { "ja": "で", "furigana": "で", "en": "by" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" },
      { "ja": "ほう", "furigana": "ほう", "en": "side" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "歩いた", "furigana": "歩[ある]いた", "en": "walked" },
      { "ja": "帰った", "furigana": "帰[かえ]った", "en": "went home" }
    ]
  },
  {
    "kanji": "早く寝たほうがいいです",
    "kana": "はやくねたほうがいいです",
    "furigana": "早[はや]く寝[ね]たほうがいいです",
    "translation": "You had better go to bed early.",
    "distractors": ["You had better go to bed late.", "You had better get up early."],
    "pattern": "p15",
    "wordBank": [
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "寝た", "furigana": "寝[ね]た", "en": "slept" },
      { "ja": "ほう", "furigana": "ほう", "en": "side" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "起きた", "furigana": "起[お]きた", "en": "got up" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" }
    ]
  },
  {
    "kanji": "宿題をしてから遊びます",
    "kana": "しゅくだいをしてからあそびます",
    "furigana": "宿題[しゅくだい]をしてから遊[あそ]びます",
    "translation": "I play after doing my homework.",
    "distractors": ["I play before doing my homework.", "I study after doing my homework."],
    "pattern": "p16",
    "wordBank": [
      { "ja": "宿題", "furigana": "宿題[しゅくだい]", "en": "homework" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "遊びます", "furigana": "遊[あそ]びます", "en": "play" },
      { "ja": "勉強します", "furigana": "勉強[べんきょう]します", "en": "study" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" }
    ]
  },
  {
    "kanji": "顔を洗ってから朝ご飯を食べます",
    "kana": "かおをあらってからあさごはんをたべます",
    "furigana": "顔[かお]を洗[あら]ってから朝[あさ]ご飯[はん]を食[た]べます",
    "translation": "I eat breakfast after washing my face.",
    "distractors": ["I eat breakfast before washing my face.", "I eat dinner after washing my face."],
    "pattern": "p16",
    "wordBank": [
      { "ja": "顔", "furigana": "顔[かお]", "en": "face" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "洗って", "furigana": "洗[あら]って", "en": "wash" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "朝", "furigana": "朝[あさ]", "en": "morning" },
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "食べます", "furigana": "食[た]べます", "en": "eat" },
      { "ja": "飲みます", "furigana": "飲[の]みます", "en": "drink" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" },
      { "ja": "待ちます", "furigana": "待[ま]ちます", "en": "wait" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" },
      { "ja": "休みます", "furigana": "休[やす]みます", "en": "rest" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "電話してから行きます",
    "kana": "でんわしてからいきます",
    "furigana": "電話[でんわ]してから行[い]きます",
    "translation": "I'll go after telephoning.",
    "distractors": ["I'll go before telephoning.", "I'll telephone after going."],
    "pattern": "p16",
    "wordBank": [
      { "ja": "電話", "furigana": "電話[でんわ]", "en": "telephone" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" },
      { "ja": "待ちます", "furigana": "待[ま]ちます", "en": "wait" }
    ]
  },
  {
    "kanji": "買い物をしてから帰ります",
    "kana": "かいものをしてからかえります",
    "furigana": "買[か]い物[もの]をしてから帰[かえ]ります",
    "translation": "I go home after shopping.",
    "distractors": ["I go home before shopping.", "I go shopping after going home."],
    "pattern": "p16",
    "wordBank": [
      { "ja": "買い物", "furigana": "買[か]い物[もの]", "en": "shopping" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" },
      { "ja": "待ちます", "furigana": "待[ま]ちます", "en": "wait" }
    ]
  },
  {
    "kanji": "少し休んでから続けます",
    "kana": "すこしやすんでからつづけます",
    "furigana": "少[すこ]し休[やす]んでから続[つづ]けます",
    "translation": "I continue after resting a little.",
    "distractors": ["I stop after resting a little.", "I continue without resting."],
    "pattern": "p16",
    "wordBank": [
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "休んで", "furigana": "休[やす]んで", "en": "rest" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "続けます", "furigana": "続[つづ]けます", "en": "continue" },
      { "ja": "始めます", "furigana": "始[はじ]めます", "en": "begin" },
      { "ja": "止めます", "furigana": "止[と]めます", "en": "stop" }
    ]
  },
  {
    "kanji": "ご飯を食べてから薬を飲みます",
    "kana": "ごはんをたべてからくすりをのみます",
    "furigana": "ご飯[はん]を食[た]べてから薬[くすり]を飲[の]みます",
    "translation": "I take medicine after eating.",
    "distractors": ["I take medicine before eating.", "I take medicine after drinking."],
    "pattern": "p16",
    "wordBank": [
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べて", "furigana": "食[た]べて", "en": "eat" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "薬", "furigana": "薬[くすり]", "en": "medicine" },
      { "ja": "飲みます", "furigana": "飲[の]みます", "en": "drink" },
      { "ja": "休みます", "furigana": "休[やす]みます", "en": "rest" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" },
      { "ja": "待ちます", "furigana": "待[ま]ちます", "en": "wait" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "音楽を聞きながら走ります",
    "kana": "おんがくをききながらはしります",
    "furigana": "音楽[おんがく]を聞[き]きながら走[はし]ります",
    "translation": "I run while listening to music.",
    "distractors": ["I walk while listening to music.", "I run while listening to the radio."],
    "pattern": "p17",
    "wordBank": [
      { "ja": "音楽", "furigana": "音楽[おんがく]", "en": "music" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "聞きながら", "furigana": "聞[き]きながら", "en": "while listening" },
      { "ja": "走ります", "furigana": "走[はし]ります", "en": "run" },
      { "ja": "見ながら", "furigana": "見[み]ながら", "en": "while watching" },
      { "ja": "歩きます", "furigana": "歩[ある]きます", "en": "walk" }
    ]
  },
  {
    "kanji": "歌を歌いながら帰ります",
    "kana": "うたをうたいながらかえります",
    "furigana": "歌[うた]を歌[うた]いながら帰[かえ]ります",
    "translation": "I go home singing a song.",
    "distractors": ["I go home listening to a song.", "I go home without singing."],
    "pattern": "p17",
    "wordBank": [
      { "ja": "歌", "furigana": "歌[うた]", "en": "song" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "歌いながら", "furigana": "歌[うた]いながら", "en": "while singing" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" },
      { "ja": "歩きながら", "furigana": "歩[ある]きながら", "en": "while walking" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" }
    ]
  },
  {
    "kanji": "コーヒーを飲みながら話します",
    "kana": "コーヒーをのみながらはなします",
    "furigana": "コーヒーを飲[の]みながら話[はな]します",
    "translation": "We talk while drinking coffee.",
    "distractors": ["We talk while drinking tea.", "We talk after drinking coffee."],
    "pattern": "p17",
    "wordBank": [
      { "ja": "コーヒー", "furigana": "コーヒー", "en": "coffee" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "飲みながら", "furigana": "飲[の]みながら", "en": "while drinking" },
      { "ja": "話します", "furigana": "話[はな]します", "en": "talk" },
      { "ja": "食べながら", "furigana": "食[た]べながら", "en": "while eating" },
      { "ja": "聞きます", "furigana": "聞[き]きます", "en": "listen" }
    ]
  },
  {
    "kanji": "友達と話しながら駅まで歩きます",
    "kana": "ともだちとはなしながらえきまであるきます",
    "furigana": "友達[ともだち]と話[はな]しながら駅[えき]まで歩[ある]きます",
    "translation": "I walk to the station talking with my friend.",
    "distractors": ["I walk to the station talking with my teacher.", "I walk to school talking with my friend."],
    "pattern": "p17",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "と", "furigana": "と", "en": "with" },
      { "ja": "話しながら", "furigana": "話[はな]しながら", "en": "while talking" },
      { "ja": "駅", "furigana": "駅[えき]", "en": "station" },
      { "ja": "まで", "furigana": "まで", "en": "as far as" },
      { "ja": "歩きます", "furigana": "歩[ある]きます", "en": "walk" },
      { "ja": "走ります", "furigana": "走[はし]ります", "en": "run" },
      { "ja": "聞きながら", "furigana": "聞[き]きながら", "en": "while listening" }
    ]
  },
  {
    "kanji": "ラジオを聞きながら運転します",
    "kana": "ラジオをききながらうんてんします",
    "furigana": "ラジオを聞[き]きながら運転[うんてん]します",
    "translation": "I drive while listening to the radio.",
    "distractors": ["I drive while listening to music.", "I drive after listening to the radio."],
    "pattern": "p17",
    "wordBank": [
      { "ja": "ラジオ", "furigana": "ラジオ", "en": "radio" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "聞きながら", "furigana": "聞[き]きながら", "en": "while listening" },
      { "ja": "運転します", "furigana": "運転[うんてん]します", "en": "drive" },
      { "ja": "見ながら", "furigana": "見[み]ながら", "en": "while watching" },
      { "ja": "休みます", "furigana": "休[やす]みます", "en": "rest" }
    ]
  },
  {
    "kanji": "来週から運動するつもりです",
    "kana": "らいしゅうからうんどうするつもりです",
    "furigana": "来週[らいしゅう]から運動[うんどう]するつもりです",
    "translation": "I intend to exercise from next week.",
    "distractors": ["I intend to exercise from next month.", "I don't intend to exercise from next week."],
    "pattern": "p19",
    "wordBank": [
      { "ja": "来週", "furigana": "来週[らいしゅう]", "en": "next week" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "運動する", "furigana": "運動[うんどう]する", "en": "exercise" },
      { "ja": "つもり", "furigana": "つもり", "en": "intention" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "休む", "furigana": "休[やす]む", "en": "rest" },
      { "ja": "始める", "furigana": "始[はじ]める", "en": "begin" }
    ]
  },
  {
    "kanji": "夏休みに海へ行くつもりです",
    "kana": "なつやすみにうみへいくつもりです",
    "furigana": "夏休[なつやす]みに海[うみ]へ行[い]くつもりです",
    "translation": "I intend to go to the sea in the summer holidays.",
    "distractors": ["I intend to go to the mountains in the summer holidays.", "I intend to go to the sea in the winter holidays."],
    "pattern": "p19",
    "wordBank": [
      { "ja": "夏休み", "furigana": "夏休[なつやす]み", "en": "summer holidays" },
      { "ja": "に", "furigana": "に", "en": "in" },
      { "ja": "海", "furigana": "海[うみ]", "en": "sea" },
      { "ja": "へ", "furigana": "へ", "en": "to" },
      { "ja": "行く", "furigana": "行[い]く", "en": "go" },
      { "ja": "つもり", "furigana": "つもり", "en": "intention" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "山", "furigana": "山[やま]", "en": "mountain" },
      { "ja": "帰る", "furigana": "帰[かえ]る", "en": "return" }
    ]
  },
  {
    "kanji": "新しい仕事を探すつもりです",
    "kana": "あたらしいしごとをさがすつもりです",
    "furigana": "新[あたら]しい仕事[しごと]を探[さが]すつもりです",
    "translation": "I intend to look for a new job.",
    "distractors": ["I intend to quit my job.", "I intend to look for a new house."],
    "pattern": "p19",
    "wordBank": [
      { "ja": "新しい", "furigana": "新[あたら]しい", "en": "new" },
      { "ja": "仕事", "furigana": "仕事[しごと]", "en": "job" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "探す", "furigana": "探[さが]す", "en": "look for" },
      { "ja": "つもり", "furigana": "つもり", "en": "intention" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "決める", "furigana": "決[き]める", "en": "decide" },
      { "ja": "辞める", "furigana": "辞[や]める", "en": "quit" }
    ]
  },
  {
    "kanji": "家族と旅行するつもりです",
    "kana": "かぞくとりょこうするつもりです",
    "furigana": "家族[かぞく]と旅行[りょこう]するつもりです",
    "translation": "I intend to travel with my family.",
    "distractors": ["I intend to travel alone.", "I intend to travel with my friends."],
    "pattern": "p19",
    "wordBank": [
      { "ja": "家族", "furigana": "家族[かぞく]", "en": "family" },
      { "ja": "と", "furigana": "と", "en": "with" },
      { "ja": "旅行する", "furigana": "旅行[りょこう]する", "en": "travel" },
      { "ja": "つもり", "furigana": "つもり", "en": "intention" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "働く", "furigana": "働[はたら]く", "en": "work" },
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" }
    ]
  },
  {
    "kanji": "毎朝走るつもりです",
    "kana": "まいあさはしるつもりです",
    "furigana": "毎朝[まいあさ]走[はし]るつもりです",
    "translation": "I intend to run every morning.",
    "distractors": ["I intend to run every evening.", "I intend to walk every morning."],
    "pattern": "p19",
    "wordBank": [
      { "ja": "毎朝", "furigana": "毎朝[まいあさ]", "en": "every morning" },
      { "ja": "走る", "furigana": "走[はし]る", "en": "run" },
      { "ja": "つもり", "furigana": "つもり", "en": "intention" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "歩く", "furigana": "歩[ある]く", "en": "walk" },
      { "ja": "寝る", "furigana": "寝[ね]る", "en": "sleep" }
    ]
  },
  {
    "kanji": "来年家を買うつもりです",
    "kana": "らいねんいえをかうつもりです",
    "furigana": "来年[らいねん]家[いえ]を買[か]うつもりです",
    "translation": "I intend to buy a house next year.",
    "distractors": ["I intend to buy a car next year.", "I intend to rent a house next year."],
    "pattern": "p19",
    "wordBank": [
      { "ja": "来年", "furigana": "来年[らいねん]", "en": "next year" },
      { "ja": "家", "furigana": "家[いえ]", "en": "house" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買う", "furigana": "買[か]う", "en": "buy" },
      { "ja": "つもり", "furigana": "つもり", "en": "intention" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "売る", "furigana": "売[う]る", "en": "sell" },
      { "ja": "借りる", "furigana": "借[か]りる", "en": "borrow" }
    ]
  },
  {
    "kanji": "寝る前に本を読みます",
    "kana": "ねるまえにほんをよみます",
    "furigana": "寝[ね]る前[まえ]に本[ほん]を読[よ]みます",
    "translation": "I read a book before sleeping.",
    "distractors": ["I read a book before breakfast.", "I read a newspaper before sleeping."],
    "pattern": "p20",
    "wordBank": [
      { "ja": "寝る", "furigana": "寝[ね]る", "en": "sleep" },
      { "ja": "前に", "furigana": "前[まえ]に", "en": "before" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "読みます", "furigana": "読[よ]みます", "en": "read" },
      { "ja": "起きます", "furigana": "起[お]きます", "en": "get up" },
      { "ja": "書きます", "furigana": "書[か]きます", "en": "write" }
    ]
  },
  {
    "kanji": "仕事の前にコーヒーを飲みます",
    "kana": "しごとのまえにコーヒーをのみます",
    "furigana": "仕事[しごと]の前[まえ]にコーヒーを飲[の]みます",
    "translation": "I drink coffee before work.",
    "distractors": ["I drink coffee after work.", "I drink tea before work."],
    "pattern": "p20",
    "wordBank": [
      { "ja": "仕事", "furigana": "仕事[しごと]", "en": "work" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "前に", "furigana": "前[まえ]に", "en": "before" },
      { "ja": "コーヒー", "furigana": "コーヒー", "en": "coffee" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "飲みます", "furigana": "飲[の]みます", "en": "drink" },
      { "ja": "食べます", "furigana": "食[た]べます", "en": "eat" },
      { "ja": "休みます", "furigana": "休[やす]みます", "en": "rest" }
    ]
  },
  {
    "kanji": "旅行の前に切符を買います",
    "kana": "りょこうのまえにきっぷをかいます",
    "furigana": "旅行[りょこう]の前[まえ]に切符[きっぷ]を買[か]います",
    "translation": "I buy tickets before the trip.",
    "distractors": ["I buy tickets after the trip.", "I buy a map before the trip."],
    "pattern": "p20",
    "wordBank": [
      { "ja": "旅行", "furigana": "旅行[りょこう]", "en": "trip" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "前に", "furigana": "前[まえ]に", "en": "before" },
      { "ja": "切符", "furigana": "切符[きっぷ]", "en": "ticket" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買います", "furigana": "買[か]います", "en": "buy" },
      { "ja": "売ります", "furigana": "売[う]ります", "en": "sell" },
      { "ja": "使います", "furigana": "使[つか]います", "en": "use" }
    ]
  },
  {
    "kanji": "映画を見る前に食事をします",
    "kana": "えいがをみるまえにしょくじをします",
    "furigana": "映画[えいが]を見[み]る前[まえ]に食事[しょくじ]をします",
    "translation": "I eat before seeing a film.",
    "distractors": ["I eat after seeing a film.", "I eat before going to bed."],
    "pattern": "p20",
    "wordBank": [
      { "ja": "映画", "furigana": "映画[えいが]", "en": "film" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見る", "furigana": "見[み]る", "en": "see" },
      { "ja": "前に", "furigana": "前[まえ]に", "en": "before" },
      { "ja": "食事", "furigana": "食事[しょくじ]", "en": "meal" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "食べます", "furigana": "食[た]べます", "en": "eat" },
      { "ja": "見ます", "furigana": "見[み]ます", "en": "watch" },
      { "ja": "出る", "furigana": "出[で]る", "en": "leave" },
      { "ja": "買います", "furigana": "買[か]います", "en": "buy" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" },
      { "ja": "読みます", "furigana": "読[よ]みます", "en": "read" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "テストの前に復習します",
    "kana": "テストのまえにふくしゅうします",
    "furigana": "テストの前[まえ]に復習[ふくしゅう]します",
    "translation": "I revise before the test.",
    "distractors": ["I revise after the test.", "I sleep before the test."],
    "pattern": "p20",
    "wordBank": [
      { "ja": "テスト", "furigana": "テスト", "en": "test" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "前に", "furigana": "前[まえ]に", "en": "before" },
      { "ja": "復習", "furigana": "復習[ふくしゅう]", "en": "revision" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "勉強", "furigana": "勉強[べんきょう]", "en": "study" },
      { "ja": "終わります", "furigana": "終[お]わります", "en": "finish" }
    ]
  },
  {
    "kanji": "いつか海外で働きたいと思います",
    "kana": "いつかかいがいではたらきたいとおもいます",
    "furigana": "いつか海外[かいがい]で働[はたら]きたいと思[おも]います",
    "translation": "I think I'd like to work abroad someday.",
    "distractors": ["I think I'd like to work in Japan someday.", "I don't think I'd like to work abroad."],
    "pattern": "p21",
    "wordBank": [
      { "ja": "いつか", "furigana": "いつか", "en": "someday" },
      { "ja": "海外", "furigana": "海外[かいがい]", "en": "abroad" },
      { "ja": "で", "furigana": "で", "en": "in" },
      { "ja": "働きたい", "furigana": "働[はたら]きたい", "en": "want to work" },
      { "ja": "と", "furigana": "と", "en": "quoting particle" },
      { "ja": "思います", "furigana": "思[おも]います", "en": "think" },
      { "ja": "住みたい", "furigana": "住[す]みたい", "en": "want to live" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" }
    ]
  },
  {
    "kanji": "日本語の先生になりたいと思います",
    "kana": "にほんごのせんせいになりたいとおもいます",
    "furigana": "日本語[にほんご]の先生[せんせい]になりたいと思[おも]います",
    "translation": "I think I'd like to become a Japanese teacher.",
    "distractors": ["I think I'd like to become an English teacher.", "I think I'd like to become a doctor."],
    "pattern": "p21",
    "wordBank": [
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "into" },
      { "ja": "なりたい", "furigana": "なりたい", "en": "want to become" },
      { "ja": "と", "furigana": "と", "en": "quoting particle" },
      { "ja": "思います", "furigana": "思[おも]います", "en": "think" },
      { "ja": "教えたい", "furigana": "教[おし]えたい", "en": "want to teach" },
      { "ja": "行きたい", "furigana": "行[い]きたい", "en": "want to go" }
    ]
  },
  {
    "kanji": "もっと早く起きたいと思います",
    "kana": "もっとはやくおきたいとおもいます",
    "furigana": "もっと早[はや]く起[お]きたいと思[おも]います",
    "translation": "I think I want to get up earlier.",
    "distractors": ["I think I want to get up later.", "I think I want to go to bed earlier."],
    "pattern": "p21",
    "wordBank": [
      { "ja": "もっと", "furigana": "もっと", "en": "more" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "起きたい", "furigana": "起[お]きたい", "en": "want to get up" },
      { "ja": "と", "furigana": "と", "en": "quoting particle" },
      { "ja": "思います", "furigana": "思[おも]います", "en": "think" },
      { "ja": "寝たい", "furigana": "寝[ね]たい", "en": "want to sleep" },
      { "ja": "休みたい", "furigana": "休[やす]みたい", "en": "want to rest" }
    ]
  },
  {
    "kanji": "家族と一緒に旅行したいと思います",
    "kana": "かぞくといっしょにりょこうしたいとおもいます",
    "furigana": "家族[かぞく]と一緒[いっしょ]に旅行[りょこう]したいと思[おも]います",
    "translation": "I think I want to travel with my family.",
    "distractors": ["I think I want to travel alone.", "I think I want to travel with my friends."],
    "pattern": "p21",
    "wordBank": [
      { "ja": "家族", "furigana": "家族[かぞく]", "en": "family" },
      { "ja": "と", "furigana": "と", "en": "with" },
      { "ja": "一緒", "furigana": "一緒[いっしょ]", "en": "together" },
      { "ja": "に", "furigana": "に", "en": "with" },
      { "ja": "旅行したい", "furigana": "旅行[りょこう]したい", "en": "want to travel" },
      { "ja": "と", "furigana": "と", "en": "quoting particle" },
      { "ja": "思います", "furigana": "思[おも]います", "en": "think" },
      { "ja": "働きたい", "furigana": "働[はたら]きたい", "en": "want to work" },
      { "ja": "行きたい", "furigana": "行[い]きたい", "en": "want to go" }
    ]
  },
  {
    "kanji": "新しいパソコンを買いたいと思います",
    "kana": "あたらしいパソコンをかいたいとおもいます",
    "furigana": "新[あたら]しいパソコンを買[か]いたいと思[おも]います",
    "translation": "I think I want to buy a new computer.",
    "distractors": ["I think I want to buy a new phone.", "I don't think I want to buy a new computer."],
    "pattern": "p21",
    "wordBank": [
      { "ja": "新しい", "furigana": "新[あたら]しい", "en": "new" },
      { "ja": "パソコン", "furigana": "パソコン", "en": "computer" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買いたい", "furigana": "買[か]いたい", "en": "want to buy" },
      { "ja": "と", "furigana": "と", "en": "quoting particle" },
      { "ja": "思います", "furigana": "思[おも]います", "en": "think" },
      { "ja": "使いたい", "furigana": "使[つか]いたい", "en": "want to use" },
      { "ja": "売りたい", "furigana": "売[う]りたい", "en": "want to sell" }
    ]
  },
  {
    "kanji": "妹に本を貸してあげました",
    "kana": "いもうとにほんをかしてあげました",
    "furigana": "妹[いもうと]に本[ほん]を貸[か]してあげました",
    "translation": "I lent my little sister a book.",
    "distractors": ["My little sister lent me a book.", "I lent my little sister a pen."],
    "pattern": "p25",
    "wordBank": [
      { "ja": "妹", "furigana": "妹[いもうと]", "en": "little sister" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "貸して", "furigana": "貸[か]して", "en": "lend" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" },
      { "ja": "借りて", "furigana": "借[か]りて", "en": "borrow" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" }
    ]
  },
  {
    "kanji": "母の荷物を持ってあげました",
    "kana": "ははのにもつをもってあげました",
    "furigana": "母[はは]の荷物[にもつ]を持[も]ってあげました",
    "translation": "I carried my mother's luggage for her.",
    "distractors": ["My mother carried my luggage for me.", "I carried my friend's luggage for him."],
    "pattern": "p25",
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "荷物", "furigana": "荷物[にもつ]", "en": "luggage" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "持って", "furigana": "持[も]って", "en": "carry" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" },
      { "ja": "運んで", "furigana": "運[はこ]んで", "en": "transport" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" }
    ]
  },
  {
    "kanji": "友達に道を教えてあげました",
    "kana": "ともだちにみちをおしえてあげました",
    "furigana": "友達[ともだち]に道[みち]を教[おし]えてあげました",
    "translation": "I showed my friend the way.",
    "distractors": ["My friend showed me the way.", "I showed my teacher the way."],
    "pattern": "p25",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "道", "furigana": "道[みち]", "en": "way" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "show" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "ask" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" }
    ]
  },
  {
    "kanji": "子供と一緒に遊んであげました",
    "kana": "こどもといっしょにあそんであげました",
    "furigana": "子供[こども]と一緒[いっしょ]に遊[あそ]んであげました",
    "translation": "I played with my child.",
    "distractors": ["I played with my friend.", "I studied with my child."],
    "pattern": "p25",
    "wordBank": [
      { "ja": "子供", "furigana": "子供[こども]", "en": "child" },
      { "ja": "と", "furigana": "と", "en": "with" },
      { "ja": "一緒", "furigana": "一緒[いっしょ]", "en": "together" },
      { "ja": "に", "furigana": "に", "en": "with" },
      { "ja": "遊んで", "furigana": "遊[あそ]んで", "en": "play" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" },
      { "ja": "働いて", "furigana": "働[はたら]いて", "en": "work" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" }
    ]
  },
  {
    "kanji": "祖父に新聞を読んであげました",
    "kana": "そふにしんぶんをよんであげました",
    "furigana": "祖父[そふ]に新聞[しんぶん]を読[よ]んであげました",
    "translation": "I read the newspaper to my grandfather.",
    "distractors": ["My grandfather read the newspaper to me.", "I read the newspaper to my grandmother."],
    "pattern": "p25",
    "wordBank": [
      { "ja": "祖父", "furigana": "祖父[そふ]", "en": "grandfather" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "新聞", "furigana": "新聞[しんぶん]", "en": "newspaper" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "読んで", "furigana": "読[よ]んで", "en": "read" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" },
      { "ja": "書いて", "furigana": "書[か]いて", "en": "write" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" }
    ]
  },
  {
    "kanji": "先生に花をあげました",
    "kana": "せんせいにはなをあげました",
    "furigana": "先生[せんせい]に花[はな]をあげました",
    "translation": "I gave flowers to the teacher.",
    "distractors": ["The teacher gave me flowers.", "I gave flowers to my friend."],
    "pattern": "p25",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "花", "furigana": "花[はな]", "en": "flower" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "あげました", "furigana": "あげました", "en": "gave" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "くれました", "furigana": "くれました", "en": "gave me" }
    ]
  },
  {
    "kanji": "姉がケーキを作ってくれました",
    "kana": "あねがケーキをつくってくれました",
    "furigana": "姉[あね]がケーキを作[つく]ってくれました",
    "translation": "My older sister made a cake for me.",
    "distractors": ["I made a cake for my older sister.", "My older sister made a pie for me."],
    "pattern": "p26",
    "wordBank": [
      { "ja": "姉", "furigana": "姉[あね]", "en": "older sister" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ケーキ", "furigana": "ケーキ", "en": "cake" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" },
      { "ja": "買って", "furigana": "買[か]って", "en": "buy" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" }
    ]
  },
  {
    "kanji": "友達が駅まで迎えに来てくれました",
    "kana": "ともだちがえきまでむかえにきてくれました",
    "furigana": "友達[ともだち]が駅[えき]まで迎[むか]えに来[き]てくれました",
    "translation": "My friend came to meet me at the station.",
    "distractors": ["I came to meet my friend at the station.", "My friend came to meet me at the airport."],
    "pattern": "p26",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "駅", "furigana": "駅[えき]", "en": "station" },
      { "ja": "まで", "furigana": "まで", "en": "as far as" },
      { "ja": "迎えに来て", "furigana": "迎[むか]えに来[き]て", "en": "come to meet" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" },
      { "ja": "送って", "furigana": "送[おく]って", "en": "see off" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" }
    ]
  },
  {
    "kanji": "先生が宿題を見てくれました",
    "kana": "せんせいがしゅくだいをみてくれました",
    "furigana": "先生[せんせい]が宿題[しゅくだい]を見[み]てくれました",
    "translation": "The teacher looked at my homework for me.",
    "distractors": ["I looked at the teacher's homework.", "My friend looked at my homework."],
    "pattern": "p26",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "宿題", "furigana": "宿題[しゅくだい]", "en": "homework" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見て", "furigana": "見[み]て", "en": "look at" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "teach" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" }
    ]
  },
  {
    "kanji": "母が新しい服を買ってくれました",
    "kana": "ははがあたらしいふくをかってくれました",
    "furigana": "母[はは]が新[あたら]しい服[ふく]を買[か]ってくれました",
    "translation": "My mother bought me new clothes.",
    "distractors": ["I bought my mother new clothes.", "My mother bought me new shoes."],
    "pattern": "p26",
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "新しい", "furigana": "新[あたら]しい", "en": "new" },
      { "ja": "服", "furigana": "服[ふく]", "en": "clothes" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買って", "furigana": "買[か]って", "en": "buy" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" }
    ]
  },
  {
    "kanji": "誰かがドアを開けてくれました",
    "kana": "だれかがドアをあけてくれました",
    "furigana": "誰[だれ]かがドアを開[あ]けてくれました",
    "translation": "Someone opened the door for me.",
    "distractors": ["Someone closed the door.", "I opened the door for someone."],
    "pattern": "p26",
    "wordBank": [
      { "ja": "誰か", "furigana": "誰[だれ]か", "en": "someone" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ドア", "furigana": "ドア", "en": "door" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "開けて", "furigana": "開[あ]けて", "en": "open" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" },
      { "ja": "閉めて", "furigana": "閉[し]めて", "en": "close" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" }
    ]
  },
  {
    "kanji": "友達が写真を送ってくれました",
    "kana": "ともだちがしゃしんをおくってくれました",
    "furigana": "友達[ともだち]が写真[しゃしん]を送[おく]ってくれました",
    "translation": "My friend sent me a photo.",
    "distractors": ["I sent my friend a photo.", "My friend sent me a letter."],
    "pattern": "p26",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "写真", "furigana": "写真[しゃしん]", "en": "photo" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "送って", "furigana": "送[おく]って", "en": "send" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" },
      { "ja": "見せて", "furigana": "見[み]せて", "en": "show" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" }
    ]
  },
  {
    "kanji": "姉にケーキを作ってもらいました",
    "kana": "あねにケーキをつくってもらいました",
    "furigana": "姉[あね]にケーキを作[つく]ってもらいました",
    "translation": "I had my older sister make a cake.",
    "distractors": ["I made a cake for my older sister.", "I had my mother make a cake."],
    "pattern": "p27",
    "wordBank": [
      { "ja": "姉", "furigana": "姉[あね]", "en": "older sister" },
      { "ja": "に", "furigana": "に", "en": "from" },
      { "ja": "ケーキ", "furigana": "ケーキ", "en": "cake" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "買って", "furigana": "買[か]って", "en": "buy" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" }
    ]
  },
  {
    "kanji": "友達に道を教えてもらいました",
    "kana": "ともだちにみちをおしえてもらいました",
    "furigana": "友達[ともだち]に道[みち]を教[おし]えてもらいました",
    "translation": "I asked my friend the way.",
    "distractors": ["I told my friend the way.", "I asked my teacher the way."],
    "pattern": "p27",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "from" },
      { "ja": "道", "furigana": "道[みち]", "en": "way" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "teach" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "ask" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" }
    ]
  },
  {
    "kanji": "先生に宿題を見てもらいました",
    "kana": "せんせいにしゅくだいをみてもらいました",
    "furigana": "先生[せんせい]に宿題[しゅくだい]を見[み]てもらいました",
    "translation": "I had the teacher look at my homework.",
    "distractors": ["I looked at the teacher's homework.", "I had my friend look at my homework."],
    "pattern": "p27",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "from" },
      { "ja": "宿題", "furigana": "宿題[しゅくだい]", "en": "homework" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見て", "furigana": "見[み]て", "en": "look at" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "teach" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" }
    ]
  },
  {
    "kanji": "母に服を買ってもらいました",
    "kana": "ははにふくをかってもらいました",
    "furigana": "母[はは]に服[ふく]を買[か]ってもらいました",
    "translation": "I had my mother buy me clothes.",
    "distractors": ["I bought clothes for my mother.", "I had my mother buy me shoes."],
    "pattern": "p27",
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "に", "furigana": "に", "en": "from" },
      { "ja": "服", "furigana": "服[ふく]", "en": "clothes" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買って", "furigana": "買[か]って", "en": "buy" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" }
    ]
  },
  {
    "kanji": "友達に写真を送ってもらいました",
    "kana": "ともだちにしゃしんをおくってもらいました",
    "furigana": "友達[ともだち]に写真[しゃしん]を送[おく]ってもらいました",
    "translation": "I had my friend send me a photo.",
    "distractors": ["I sent my friend a photo.", "I had my friend send me a letter."],
    "pattern": "p27",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "from" },
      { "ja": "写真", "furigana": "写真[しゃしん]", "en": "photo" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "送って", "furigana": "送[おく]って", "en": "send" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "見せて", "furigana": "見[み]せて", "en": "show" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" }
    ]
  },
  {
    "kanji": "祖父に新聞を読んでもらいました",
    "kana": "そふにしんぶんをよんでもらいました",
    "furigana": "祖父[そふ]に新聞[しんぶん]を読[よ]んでもらいました",
    "translation": "I had my grandfather read the newspaper to me.",
    "distractors": ["I read the newspaper to my grandfather.", "I had my grandmother read the newspaper to me."],
    "pattern": "p27",
    "wordBank": [
      { "ja": "祖父", "furigana": "祖父[そふ]", "en": "grandfather" },
      { "ja": "に", "furigana": "に", "en": "from" },
      { "ja": "新聞", "furigana": "新聞[しんぶん]", "en": "newspaper" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "読んで", "furigana": "読[よ]んで", "en": "read" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "書いて", "furigana": "書[か]いて", "en": "write" },
      { "ja": "あげました", "furigana": "あげました", "en": "did (for someone)" }
    ]
  },
  {
    "kanji": "明日は雪かもしれない",
    "kana": "あしたはゆきかもしれない",
    "furigana": "明日[あした]は雪[ゆき]かもしれない",
    "translation": "It might snow tomorrow.",
    "distractors": ["It will definitely snow tomorrow.", "It might snow today."],
    "pattern": "p28",
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "かもしれない", "furigana": "かもしれない", "en": "might be" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "でしょう", "furigana": "でしょう", "en": "probably" }
    ]
  },
  {
    "kanji": "この店は休みかもしれない",
    "kana": "このみせはやすみかもしれない",
    "furigana": "この店[みせ]は休[やす]みかもしれない",
    "translation": "This shop might be closed.",
    "distractors": ["This shop is definitely closed.", "This shop might be open."],
    "pattern": "p28",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "店", "furigana": "店[みせ]", "en": "shop" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "休み", "furigana": "休[やす]み", "en": "closed" },
      { "ja": "かもしれない", "furigana": "かもしれない", "en": "might be" },
      { "ja": "開いて", "furigana": "開[あ]いて", "en": "open" },
      { "ja": "でしょう", "furigana": "でしょう", "en": "probably" }
    ]
  },
  {
    "kanji": "彼女はもう帰ったかもしれない",
    "kana": "かのじょはもうかえったかもしれない",
    "furigana": "彼女[かのじょ]はもう帰[かえ]ったかもしれない",
    "translation": "She might have gone home already.",
    "distractors": ["She has definitely gone home already.", "He might have gone home already."],
    "pattern": "p28",
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "she" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "もう", "furigana": "もう", "en": "already" },
      { "ja": "帰った", "furigana": "帰[かえ]った", "en": "went home" },
      { "ja": "かもしれない", "furigana": "かもしれない", "en": "might" },
      { "ja": "来た", "furigana": "来[き]た", "en": "came" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" }
    ]
  },
  {
    "kanji": "その話はうそかもしれない",
    "kana": "そのはなしはうそかもしれない",
    "furigana": "その話[はなし]はうそかもしれない",
    "translation": "That story might be a lie.",
    "distractors": ["That story is definitely a lie.", "That story might be true."],
    "pattern": "p28",
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "that" },
      { "ja": "話", "furigana": "話[はなし]", "en": "story" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "うそ", "furigana": "うそ", "en": "lie" },
      { "ja": "かもしれない", "furigana": "かもしれない", "en": "might be" },
      { "ja": "本当", "furigana": "本当[ほんとう]", "en": "true" },
      { "ja": "でしょう", "furigana": "でしょう", "en": "probably" }
    ]
  },
  {
    "kanji": "明日はもっと寒いかもしれない",
    "kana": "あしたはもっとさむいかもしれない",
    "furigana": "明日[あした]はもっと寒[さむ]いかもしれない",
    "translation": "Tomorrow might be even colder.",
    "distractors": ["Tomorrow might be warmer.", "Today might be even colder."],
    "pattern": "p28",
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "もっと", "furigana": "もっと", "en": "more" },
      { "ja": "寒い", "furigana": "寒[さむ]い", "en": "cold" },
      { "ja": "かもしれない", "furigana": "かもしれない", "en": "might be" },
      { "ja": "暑い", "furigana": "暑[あつ]い", "en": "hot" },
      { "ja": "暖かい", "furigana": "暖[あたた]かい", "en": "warm" }
    ]
  },
  {
    "kanji": "電車が遅れるかもしれない",
    "kana": "でんしゃがおくれるかもしれない",
    "furigana": "電車[でんしゃ]が遅[おく]れるかもしれない",
    "translation": "The train might be late.",
    "distractors": ["The train might be on time.", "The bus might be late."],
    "pattern": "p28",
    "wordBank": [
      { "ja": "電車", "furigana": "電車[でんしゃ]", "en": "train" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "遅れる", "furigana": "遅[おく]れる", "en": "be late" },
      { "ja": "かもしれない", "furigana": "かもしれない", "en": "might" },
      { "ja": "来る", "furigana": "来[く]る", "en": "come" },
      { "ja": "止まる", "furigana": "止[と]まる", "en": "stop" }
    ]
  },
  {
    "kanji": "彼はもう知っているはずです",
    "kana": "かれはもうしっているはずです",
    "furigana": "彼[かれ]はもう知[し]っているはずです",
    "translation": "He should know already.",
    "distractors": ["He shouldn't know yet.", "She should know already."],
    "pattern": "p29",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "もう", "furigana": "もう", "en": "already" },
      { "ja": "知って", "furigana": "知[し]って", "en": "know" },
      { "ja": "いる", "furigana": "いる", "en": "be" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "聞いた", "furigana": "聞[き]いた", "en": "heard" },
      { "ja": "忘れた", "furigana": "忘[わす]れた", "en": "forgot" }
    ]
  },
  {
    "kanji": "この電車は東京に行くはずです",
    "kana": "このでんしゃはとうきょうにいくはずです",
    "furigana": "この電車[でんしゃ]は東京[とうきょう]に行[い]くはずです",
    "translation": "This train should go to Tokyo.",
    "distractors": ["This train should go to Osaka.", "This bus should go to Tokyo."],
    "pattern": "p29",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "電車", "furigana": "電車[でんしゃ]", "en": "train" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "東京", "furigana": "東京[とうきょう]", "en": "Tokyo" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "行く", "furigana": "行[い]く", "en": "go" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "来る", "furigana": "来[く]る", "en": "come" },
      { "ja": "でしょう", "furigana": "でしょう", "en": "probably" }
    ]
  },
  {
    "kanji": "母はもう寝たはずです",
    "kana": "はははもうねたはずです",
    "furigana": "母[はは]はもう寝[ね]たはずです",
    "translation": "My mother should be asleep already.",
    "distractors": ["My mother should be awake already.", "My father should be asleep already."],
    "pattern": "p29",
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "もう", "furigana": "もう", "en": "already" },
      { "ja": "寝た", "furigana": "寝[ね]た", "en": "slept" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "起きた", "furigana": "起[お]きた", "en": "got up" },
      { "ja": "働いた", "furigana": "働[はたら]いた", "en": "worked" }
    ]
  },
  {
    "kanji": "その店は開いているはずです",
    "kana": "そのみせはあいているはずです",
    "furigana": "その店[みせ]は開[あ]いているはずです",
    "translation": "That shop should be open.",
    "distractors": ["That shop should be closed.", "That restaurant should be open."],
    "pattern": "p29",
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "that" },
      { "ja": "店", "furigana": "店[みせ]", "en": "shop" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "開いて", "furigana": "開[あ]いて", "en": "open" },
      { "ja": "いる", "furigana": "いる", "en": "be" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "閉まって", "furigana": "閉[し]まって", "en": "closed" },
      { "ja": "でしょう", "furigana": "でしょう", "en": "probably" }
    ]
  },
  {
    "kanji": "バスはすぐ来るはずです",
    "kana": "バスはすぐくるはずです",
    "furigana": "バスはすぐ来[く]るはずです",
    "translation": "The bus should come soon.",
    "distractors": ["The bus should come later.", "The train should come soon."],
    "pattern": "p29",
    "wordBank": [
      { "ja": "バス", "furigana": "バス", "en": "bus" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "すぐ", "furigana": "すぐ", "en": "soon" },
      { "ja": "来る", "furigana": "来[く]る", "en": "come" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "遅れる", "furigana": "遅[おく]れる", "en": "be late" },
      { "ja": "でしょう", "furigana": "でしょう", "en": "probably" }
    ]
  },
  {
    "kanji": "彼女はもう着いたはずです",
    "kana": "かのじょはもうついたはずです",
    "furigana": "彼女[かのじょ]はもう着[つ]いたはずです",
    "translation": "She should have arrived already.",
    "distractors": ["She should arrive tomorrow.", "He should have arrived already."],
    "pattern": "p29",
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "she" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "もう", "furigana": "もう", "en": "already" },
      { "ja": "着いた", "furigana": "着[つ]いた", "en": "arrived" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "出発した", "furigana": "出発[しゅっぱつ]した", "en": "departed" },
      { "ja": "帰った", "furigana": "帰[かえ]った", "en": "went home" }
    ]
  }
];
