import { JapaneseSentence } from './types';

export const N5_SENTENCE_BANK: JapaneseSentence[] = [
  {
    "kanji": "毎朝六時に起きます",
    "kana": "まいあさろくじにおきます",
    "furigana": "毎朝[まいあさ]六時[ろくじ]に起[お]きます",
    "translation": "Every morning I wake up at 6 o'clock.",
    "distractors": ["Every morning I wake up at 5 o'clock.", "Every morning my father wakes up at 6 o'clock."],
    "wordBank": [
      { "ja": "毎朝", "furigana": "毎朝[まいあさ]", "en": "Every morning" },
      { "ja": "六時", "furigana": "六時[ろくじ]", "en": "6 o'clock" },
      { "ja": "に", "furigana": "に", "en": "at (indicating time)" },
      { "ja": "起きます", "furigana": "起[お]きます", "en": "wake up" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "起きました", "furigana": "起[お]きました", "en": "woke up " }
    ]
  },
  {
    "kanji": "夜十時に寝ます",
    "kana": "よるじゅうじにねます",
    "furigana": "夜[よる]十時[じゅうじ]に寝[ね]ます",
    "translation": "I go to bed at 10 PM.",
    "distractors": ["I go to bed at 11 PM.", "I get up at 10 PM."],
    "wordBank": [
      { "ja": "夜", "furigana": "夜[よる]", "en": "Night" },
      { "ja": "十時", "furigana": "十時[じゅうじ]", "en": "10 o'clock" },
      { "ja": "に", "furigana": "に", "en": "at (indicates time)" },
      { "ja": "寝ます", "furigana": "寝[ね]ます", "en": "go to bed" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "寝ました", "furigana": "寝[ね]ました", "en": "went to bed " }
    ]
  },
  {
    "kanji": "朝ごはんを食べてから歯を磨きます",
    "kana": "あさごはんをたべてからはをみがきます",
    "furigana": "朝[あさ]ごはんを食[た]べてから歯[は]を磨[みが]きます",
    "translation": "After eating breakfast, I brush my teeth.",
    "distractors": ["After brushing my teeth, I eat breakfast.", "After eating dinner, I brush my teeth."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "朝ごはん", "furigana": "朝[あさ]ごはん", "en": "Breakfast" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べて", "furigana": "食[た]べて", "en": "eat (and then)" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "歯", "furigana": "歯[は]", "en": "Teeth" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "磨きます", "furigana": "磨[みが]きます", "en": "brush" },
      { "ja": "前に", "furigana": "前[まえ]に", "en": "before" },
      { "ja": "食べます", "furigana": "食[た]べます", "en": "eat" }
    ]
  },
  {
    "kanji": "会社へ八時に行きます",
    "kana": "かいしゃへはちじにいきます",
    "furigana": "会社[かいしゃ]へ八時[はちじ]に行[い]きます",
    "translation": "I go to the office at 8 o'clock.",
    "distractors": ["I go to the office at 9 o'clock.", "I go to school at 8 o'clock."],
    "pattern": "p6",
    "wordBank": [
      { "ja": "会社", "furigana": "会社[かいしゃ]", "en": "office" },
      { "ja": "へ", "furigana": "へ", "en": "to" },
      { "ja": "八時", "furigana": "八時[はちじ]", "en": "8 o'clock" },
      { "ja": "に", "furigana": "に", "en": "at (time marker)" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" },
      { "ja": "で", "furigana": "で", "en": "by/at" },
      { "ja": "行きました", "furigana": "行[い]きました", "en": "went " }
    ]
  },
  {
    "kanji": "友達と図書館で勉強します",
    "kana": "ともだちととしょかんでべんきょうします",
    "furigana": "友達[ともだち]と図書館[としょかん]で勉強[べんきょう]します",
    "translation": "I study at the library with my friend.",
    "distractors": ["I study at the library alone.", "I study at home with my friend."],
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "と", "furigana": "と", "en": "with" },
      { "ja": "図書館", "furigana": "図書館[としょかん]", "en": "library" },
      { "ja": "で", "furigana": "で", "en": "at (location marker)" },
      { "ja": "勉強します", "furigana": "勉強[べんきょう]します", "en": "study" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "勉強しました", "furigana": "勉強[べんきょう]しました", "en": "studied " }
    ]
  },
  {
    "kanji": "昨日は十時間働きました",
    "kana": "きのうはじゅうじかんはたらきました",
    "furigana": "昨日[きのう]は十時間[じゅうじかん]働[はたら]きました",
    "translation": "Yesterday I worked for 10 hours.",
    "distractors": ["Yesterday I worked for 8 hours.", "Yesterday I studied for 10 hours."],
    "wordBank": [
      { "ja": "昨日", "furigana": "昨日[きのう]", "en": "Yesterday" },
      { "ja": "は", "furigana": "は", "en": "Topic marker" },
      { "ja": "十時間", "furigana": "十時間[じゅうじかん]", "en": "10 hours" },
      { "ja": "働きました", "furigana": "働[はたら]きました", "en": "worked" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "働きます", "furigana": "働[はたら]きます", "en": "work" }
    ]
  },
  {
    "kanji": "今週の日曜日に映画を見ます",
    "kana": "こんしゅうのにちようびにえいがをみます",
    "furigana": "今週[こんしゅう]の日曜日[にちようび]に映画[えいが]を見[み]ます",
    "translation": "I'll watch a movie this Sunday.",
    "distractors": ["I'll watch a movie next Sunday.", "I'll watch a movie this Saturday."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "今週", "furigana": "今週[こんしゅう]", "en": "this week" },
      { "ja": "の", "furigana": "の", "en": "of / 's" },
      { "ja": "日曜日", "furigana": "日曜日[にちようび]", "en": "Sunday" },
      { "ja": "に", "furigana": "に", "en": "on (marking the specific day)" },
      { "ja": "映画", "furigana": "映画[えいが]", "en": "Movie" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見ます", "furigana": "見[み]ます", "en": "watch" },
      { "ja": "見ました", "furigana": "見[み]ました", "en": "watched " },
      { "ja": "で", "furigana": "で", "en": "at" }
    ]
  },
  {
    "kanji": "私の家族は両親と妹です",
    "kana": "わたしのかぞくはりょうしんといもうとです",
    "furigana": "私[わたし]の家族[かぞく]は両親[りょうしん]と妹[いもうと]です",
    "translation": "My family is my parents and my younger sister.",
    "distractors": ["My family is my parents and my older sister.", "My family is my parents and my younger brother."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "my" },
      { "ja": "の", "furigana": "の", "en": "of (possessive)" },
      { "ja": "家族", "furigana": "家族[かぞく]", "en": "family" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "両親", "furigana": "両親[りょうしん]", "en": "parents" },
      { "ja": "と", "furigana": "と", "en": "and" },
      { "ja": "妹", "furigana": "妹[いもうと]", "en": "younger sister" },
      { "ja": "です", "furigana": "です", "en": "is (copula)" },
      { "ja": "姉", "furigana": "姉[あね]", "en": "older sister" },
      { "ja": "や", "furigana": "や", "en": "and" }
    ]
  },
  {
    "kanji": "母は野菜を切りながら料理します",
    "kana": "はははやさいをきりながらりょうりします",
    "furigana": "母[はは]は野菜[やさい]を切[き]りながら料理[りょうり]します",
    "translation": "My mother cooks while cutting vegetables.",
    "distractors": ["My mother cooks while watching TV.", "My father cooks while cutting vegetables."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "Mother" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "野菜", "furigana": "野菜[やさい]", "en": "Vegetables" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "切り", "furigana": "切[き]り", "en": "cutting" },
      { "ja": "ながら", "furigana": "ながら", "en": "while (doing)" },
      { "ja": "料理します", "furigana": "料理[りょうり]します", "en": "cooks" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "切って", "furigana": "切[き]って", "en": "cut" }
    ]
  },
  {
    "kanji": "公園で小さい犬を見ました",
    "kana": "こうえんでちいさいいぬをみました",
    "furigana": "公園[こうえん]で小[ちい]さい犬[いぬ]を見[み]ました",
    "translation": "I saw a small dog in the park.",
    "distractors": ["I saw a big dog in the park.", "I saw a small dog at the station."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "公園", "furigana": "公園[こうえん]", "en": "Park" },
      { "ja": "で", "furigana": "で", "en": "in (location)" },
      { "ja": "小さい", "furigana": "小[ちい]さい", "en": "small" },
      { "ja": "犬", "furigana": "犬[いぬ]", "en": "Dog" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見ました", "furigana": "見[み]ました", "en": "saw" },
      { "ja": "見ます", "furigana": "見[み]ます", "en": "see" },
      { "ja": "大きい", "furigana": "大[おお]きい", "en": "big" },
      { "ja": "に", "furigana": "に", "en": "at" }
    ]
  },
  {
    "kanji": "この町には大きな図書館があります",
    "kana": "このまちにはおおきなとしょかんがあります",
    "furigana": "この町[まち]には大[おお]きな図書館[としょかん]があります",
    "translation": "There is a big library in this town.",
    "distractors": ["There is a small library in this town.", "There is a big library in the next town."],
    "pattern": "p3",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "町", "furigana": "町[まち]", "en": "town" },
      { "ja": "には", "furigana": "には", "en": "in (this town)" },
      { "ja": "大きな", "furigana": "大[おお]きな", "en": "big" },
      { "ja": "図書館", "furigana": "図書館[としょかん]", "en": "Library" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "小さい", "furigana": "小[ちい]さい", "en": "small" },
      { "ja": "います", "furigana": "います", "en": "there is" }
    ]
  },
  {
    "kanji": "新幹線は速いですが少し高いです",
    "kana": "しんかんせんははやいですがすこしたかいです",
    "furigana": "新幹線[しんかんせん]は速[はや]いですが少[すこ]し高[たか]いです",
    "translation": "The Shinkansen is fast but a little expensive.",
    "distractors": ["The Shinkansen is fast but very cheap.", "The Shinkansen is slow but a little expensive."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "新幹線", "furigana": "新幹線[しんかんせん]", "en": "Shinkansen" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "速い", "furigana": "速[はや]い", "en": "fast" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "少し", "furigana": "少し[すこし]", "en": "a little" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "遅い", "furigana": "遅[おそ]い", "en": "slow" },
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" }
    ]
  },
  {
    "kanji": "駅で切符を買って電車に乗ります",
    "kana": "えきできっぷをかってでんしゃにのります",
    "furigana": "駅[えき]で切符[きっぷ]を買[か]って電車[でんしゃ]に乗[の]ります",
    "translation": "I buy a ticket at the station and board the train.",
    "distractors": ["I buy a ticket on the train.", "I buy a ticket at the station and board the bus."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "駅", "furigana": "駅[えき]", "en": "Station" },
      { "ja": "で", "furigana": "で", "en": "at (location)" },
      { "ja": "切符", "furigana": "切符[きっぷ]", "en": "Ticket" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買って", "furigana": "買[か]って", "en": "buy (and)" },
      { "ja": "電車", "furigana": "電車[でんしゃ]", "en": "train" },
      { "ja": "に", "furigana": "に", "en": "to (destination)" },
      { "ja": "乗ります", "furigana": "乗[の]ります", "en": "board" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買います", "furigana": "買[か]います", "en": "buy" }
    ]
  },
  {
    "kanji": "昨日雨が降ったので家で本を読みました",
    "kana": "きのうあめがふったのでいえでほんをよみました",
    "furigana": "昨日[きのう]雨[あめ]が降[ふ]ったので家[いえ]で本[ほん]を読[よ]みました",
    "translation": "Because it rained yesterday, I read a book at home.",
    "distractors": ["Because it rained yesterday, I read a book at the library.", "Because it was sunny yesterday, I read a book at home."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "昨日", "furigana": "昨日[きのう]", "en": "Yesterday" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "Rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降った", "furigana": "降[ふ]った", "en": "rained" },
      { "ja": "ので", "furigana": "ので", "en": "because" },
      { "ja": "家", "furigana": "家[いえ]", "en": "home" },
      { "ja": "で", "furigana": "で", "en": "at (location)" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "読みました", "furigana": "読[よ]みました", "en": "read" },
      { "ja": "降る", "furigana": "降[ふ]る", "en": "rains" },
      { "ja": "から", "furigana": "から", "en": "because" }
    ]
  },
  {
    "kanji": "週末は何をしますか",
    "kana": "しゅうまつはなにをしますか",
    "furigana": "週末[しゅうまつ]は何[なに]をしますか",
    "translation": "What do you do on weekends?",
    "distractors": ["What do you do on weekdays?", "Where do you go on weekends?"],
    "pattern": "p7",
    "wordBank": [
      { "ja": "週末", "furigana": "週末[しゅうまつ]", "en": "weekend" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "何", "furigana": "何[なに]", "en": "what" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "だれ", "furigana": "だれ", "en": "who" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "よく音楽を聞きながら散歩します",
    "kana": "よくおんがくをききながらさんぽします",
    "furigana": "よく音楽[おんがく]を聞[き]きながら散歩[さんぽ]します",
    "translation": "I often take a walk while listening to music.",
    "distractors": ["I often take a walk while watching TV.", "I rarely take a walk while listening to music."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "よく", "furigana": "よく", "en": "often" },
      { "ja": "音楽", "furigana": "音楽[おんがく]", "en": "Music" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "聞き", "furigana": "聞[き]き", "en": "listening" },
      { "ja": "ながら", "furigana": "ながら", "en": "while" },
      { "ja": "散歩します", "furigana": "散歩[さんぽ]します", "en": "take a walk" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "聞きます", "furigana": "聞[き]きます", "en": "listen" }
    ]
  },
  {
    "kanji": "夏は冷たいアイスクリームが一番好きです",
    "kana": "なつはつめたいアイスクリームがいちばんすきです",
    "furigana": "夏[なつ]は冷[つめ]たいアイスクリームが一番[いちばん]好[す]きです",
    "translation": "In summer, I like cold ice cream the most.",
    "distractors": ["In winter, I like cold ice cream the most.", "In summer, I like hot coffee the most."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "夏", "furigana": "夏[なつ]", "en": "Summer" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "冷たい", "furigana": "冷[つめ]たい", "en": "cold" },
      { "ja": "アイスクリーム", "furigana": "アイスクリーム", "en": "Ice cream" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "一番", "furigana": "一番[いちばん]", "en": "the most" },
      { "ja": "好き", "furigana": "好[す]き", "en": "like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "熱い", "furigana": "熱[あつ]い", "en": "hot" },
      { "ja": "嫌い", "furigana": "嫌[きら]い", "en": "dislike" }
    ]
  },
  {
    "kanji": "毎日コーヒーを二杯飲みます",
    "kana": "まいにちコーヒーをにはいのみます",
    "furigana": "毎日[まいにち]コーヒーを二杯[にはい]飲[の]みます",
    "translation": "I drink two cups of coffee every day.",
    "distractors": ["I drink three cups of coffee every day.", "I drink two cups of tea every day."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "毎日", "furigana": "毎日[まいにち]", "en": "Every day" },
      { "ja": "コーヒー", "furigana": "コーヒー", "en": "Coffee" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "二杯", "furigana": "二杯[にはい]", "en": "two cups" },
      { "ja": "飲みます", "furigana": "飲[の]みます", "en": "drink" },
      { "ja": "三杯", "furigana": "三杯[さんばい]", "en": "three cups" },
      { "ja": "飲みました", "furigana": "飲[の]みました", "en": "drank " }
    ]
  },
  {
    "kanji": "鍵を忘れたので部屋に入れません",
    "kana": "かぎをわすれたのでへやにはいれません",
    "furigana": "鍵[かぎ]を忘[わす]れたので部屋[へや]に入[はい]れません",
    "translation": "I forgot my key, so I can't enter the room.",
    "distractors": ["I forgot my key, so I can't leave the room.", "I forgot my key, but I can enter the room."],
    "wordBank": [
      { "ja": "鍵", "furigana": "鍵[かぎ]", "en": "key" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "忘れた", "furigana": "忘[わす]れた", "en": "forgot" },
      { "ja": "ので", "furigana": "ので", "en": "because / since" },
      { "ja": "部屋", "furigana": "部屋[へや]", "en": "room" },
      { "ja": "に", "furigana": "に", "en": "into" },
      { "ja": "入れません", "furigana": "入[はい]れません", "en": "cannot enter" },
      { "ja": "から", "furigana": "から", "en": "because" },
      { "ja": "入ります", "furigana": "入[はい]ります", "en": "enter" }
    ]
  },
  {
    "kanji": "この料理は少し辛いですが美味しいです",
    "kana": "このりょうりはすこしからいですがおいしいです",
    "furigana": "この料理[りょうり]は少[すこ]し辛[から]いですが美味[おい]しいです",
    "translation": "This dish is a little spicy but delicious.",
    "distractors": ["This dish is a little spicy but not delicious.", "This dish is very spicy but delicious."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "This" },
      { "ja": "料理", "furigana": "料理[りょうり]", "en": "dish" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "少し", "furigana": "少し[すこし]", "en": "a little" },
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
    "kanji": "先週友達に誕生日プレゼントをもらいました",
    "kana": "せんしゅうともだちにたんじょうびプレゼントをもらいました",
    "furigana": "先週[せんしゅう]友達[ともだち]に誕生日[たんじょうび]プレゼントをもらいました",
    "translation": "Last week I got a birthday present from my friend.",
    "distractors": ["Last week I gave a birthday present to my friend.", "Last month I got a birthday present from my friend."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "先週", "furigana": "先週[せんしゅう]", "en": "Last week" },
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "from (source/giver)" },
      { "ja": "誕生日プレゼント", "furigana": "誕生日[たんじょうび]プレゼント", "en": "birthday present" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "あげました", "furigana": "あげました", "en": "gave" },
      { "ja": "から", "furigana": "から", "en": "from" }
    ]
  },
  {
    "kanji": "図書館の前に郵便局があります",
    "kana": "としょかんのまえにゆうびんきょくがあります",
    "furigana": "図書館[としょかん]の前[まえ]に郵便局[ゆうびんきょく]があります",
    "translation": "In front of the library, there is a post office.",
    "distractors": ["Behind the library, there is a post office.", "In front of the library, there is a bank."],
    "pattern": "p3",
    "wordBank": [
      { "ja": "図書館", "furigana": "図書館[としょかん]", "en": "Library" },
      { "ja": "の", "furigana": "の", "en": "of (possessive)" },
      { "ja": "前", "furigana": "前[まえ]", "en": "front" },
      { "ja": "に", "furigana": "に", "en": "in front of (location)" },
      { "ja": "郵便局", "furigana": "郵便局[ゆうびんきょく]", "en": "Post office" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "後ろ", "furigana": "後[うし]ろ", "en": "behind" },
      { "ja": "います", "furigana": "います", "en": "there is" }
    ]
  },
  {
    "kanji": "日本語の授業は楽しいです",
    "kana": "にほんごのじゅぎょうはたのしいです",
    "furigana": "日本語[にほんご]の授業[じゅぎょう]は楽[たの]しいです",
    "translation": "Japanese class is fun.",
    "distractors": ["Japanese class is boring.", "English class is fun."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese language" },
      { "ja": "の", "furigana": "の", "en": "possessive particle" },
      { "ja": "授業", "furigana": "授業[じゅぎょう]", "en": "Class" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "楽しい", "furigana": "楽[たの]しい", "en": "fun" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "つまらない", "furigana": "つまらない", "en": "boring" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "銀行まで歩いて十分です",
    "kana": "ぎんこうまであるいてじゅっぷんです",
    "furigana": "銀行[ぎんこう]まで歩[ある]いて十分[じゅっぷん]です",
    "translation": "It's a 10-minute walk to the bank.",
    "distractors": ["It's a 20-minute walk to the bank.", "It's a 10-minute walk to the post office."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "銀行", "furigana": "銀行[ぎんこう]", "en": "Bank" },
      { "ja": "まで", "furigana": "まで", "en": "to (the bank)" },
      { "ja": "歩いて", "furigana": "歩[ある]いて", "en": "walk (and) / by walking" },
      { "ja": "十分", "furigana": "十分[じゅっぷん]", "en": "10 minutes" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "五分", "furigana": "五分[ごふん]", "en": "five minutes" }
    ]
  },
  {
    "kanji": "明日試験があるので今晩勉強します",
    "kana": "あしたしけんがあるのでこんばんべんきょうします",
    "furigana": "明日[あした]試験[しけん]があるので今晩[こんばん]勉強[べんきょう]します",
    "translation": "I have an exam tomorrow, so I'll study tonight.",
    "distractors": ["I have an exam tomorrow, so I'll study tomorrow morning.", "I have an exam today, so I'll study tonight."],
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "試験", "furigana": "試験[しけん]", "en": "exam" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ある", "furigana": "ある", "en": "there is / to exist" },
      { "ja": "ので", "furigana": "ので", "en": "because / so" },
      { "ja": "今晩", "furigana": "今晩[こんばん]", "en": "tonight" },
      { "ja": "勉強します", "furigana": "勉強[べんきょう]します", "en": "will study" },
      { "ja": "から", "furigana": "から", "en": "because" },
      { "ja": "昨日", "furigana": "昨日[きのう]", "en": "yesterday" }
    ]
  },
  {
    "kanji": "スーパーで肉と魚を買いました",
    "kana": "スーパーでにくとさかなをかいました",
    "furigana": "スーパーで肉[にく]と魚[さかな]を買[か]いました",
    "translation": "I bought meat and fish at the supermarket.",
    "distractors": ["I bought vegetables and fish at the supermarket.", "I bought meat and fish at the convenience store."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "スーパー", "furigana": "スーパー", "en": "supermarket" },
      { "ja": "で", "furigana": "で", "en": "at (location)" },
      { "ja": "肉", "furigana": "肉[にく]", "en": "meat" },
      { "ja": "と", "furigana": "と", "en": "and" },
      { "ja": "魚", "furigana": "魚[さかな]", "en": "Fish" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買いました", "furigana": "買[か]いました", "en": "bought" },
      { "ja": "や", "furigana": "や", "en": "and" },
      { "ja": "買います", "furigana": "買[か]います", "en": "buy" }
    ]
  },
  {
    "kanji": "子供の頃よく川で泳ぎました",
    "kana": "こどものころよくかわでおよぎました",
    "furigana": "子供[こども]の頃[ころ]よく川[かわ]で泳[およ]ぎました",
    "translation": "When I was a child, I often swam in the river.",
    "distractors": ["When I was a child, I often swam in the sea.", "When I was a child, I rarely swam in the river."],
    "wordBank": [
      { "ja": "子供", "furigana": "子供[こども]", "en": "Child" },
      { "ja": "の", "furigana": "の", "en": "possessive particle" },
      { "ja": "頃", "furigana": "頃[ころ]", "en": "when (time)" },
      { "ja": "よく", "furigana": "よく", "en": "often" },
      { "ja": "川", "furigana": "川[かわ]", "en": "River" },
      { "ja": "で", "furigana": "で", "en": "in (the river)" },
      { "ja": "泳ぎました", "furigana": "泳[およ]ぎました", "en": "swam" },
      { "ja": "海", "furigana": "海[うみ]", "en": "sea" },
      { "ja": "泳ぎます", "furigana": "泳[およ]ぎます", "en": "swim" }
    ]
  },
  {
    "kanji": "彼女は赤い車を持っています",
    "kana": "かのじょはあかいくるまをもっています",
    "furigana": "彼女[かのじょ]は赤[あか]い車[くるま]を持[も]っています",
    "translation": "She has a red car.",
    "distractors": ["She has a blue car.", "He has a red car."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "She" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "赤い", "furigana": "赤[あか]い", "en": "red" },
      { "ja": "車", "furigana": "車[くるま]", "en": "car" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "持っています", "furigana": "持[も]っています", "en": "has" },
      { "ja": "青い", "furigana": "青[あお]い", "en": "blue" },
      { "ja": "持っていません", "furigana": "持[も]っていません", "en": "doesn't have" }
    ]
  },
  {
    "kanji": "飲み物を買いにコンビニへ行きます",
    "kana": "のみものをかいにコンビニへいきます",
    "furigana": "飲[の]み物[もの]を買[か]いにコンビニへ行[い]きます",
    "translation": "I go to the convenience store to buy a drink.",
    "distractors": ["I go to the supermarket to buy a drink.", "I go to the convenience store to buy food."],
    "pattern": "p6",
    "wordBank": [
      { "ja": "飲み物", "furigana": "飲[の]み物[もの]", "en": "drink" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買い", "furigana": "買[か]い", "en": "buy" },
      { "ja": "に", "furigana": "に", "en": "to (purpose)" },
      { "ja": "コンビニ", "furigana": "コンビニ", "en": "Convenience store" },
      { "ja": "へ", "furigana": "へ", "en": "to" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" },
      { "ja": "食べ物", "furigana": "食[た]べ物[もの]", "en": "food" },
      { "ja": "から", "furigana": "から", "en": "from" }
    ]
  },
  {
    "kanji": "このレストランは値段が高いですがとても人気です",
    "kana": "このレストランはねだんがたかいですがとてもにんきです",
    "furigana": "このレストランは値段[ねだん]が高[たか]いですがとても人気[にんき]です",
    "translation": "This restaurant is expensive but very popular.",
    "distractors": ["This restaurant is cheap but very popular.", "This restaurant is expensive and not popular."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "This" },
      { "ja": "レストラン", "furigana": "レストラン", "en": "Restaurant" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "値段", "furigana": "値段[ねだん]", "en": "price" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "とても", "furigana": "とても", "en": "very" },
      { "ja": "人気", "furigana": "人気[にんき]", "en": "Popular" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" },
      { "ja": "不人気", "furigana": "不人気[ふにんき]", "en": "unpopular" }
    ]
  },
  {
    "kanji": "私の父は医者です",
    "kana": "わたしのちちはいしゃです",
    "furigana": "私[わたし]の父[ちち]は医者[いしゃ]です",
    "translation": "My father is a doctor.",
    "distractors": ["My mother is a doctor.", "My father is a teacher."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "My" },
      { "ja": "の", "furigana": "の", "en": "possessive particle" },
      { "ja": "父", "furigana": "父[ちち]", "en": "father" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "医者", "furigana": "医者[いしゃ]", "en": "Doctor" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "母は毎朝新聞を読みます",
    "kana": "はははまいあさしんぶんをよみます",
    "furigana": "母[はは]は毎朝[まいあさ]新聞[しんぶん]を読[よ]みます",
    "translation": "My mother reads the newspaper every morning.",
    "distractors": ["My mother reads the newspaper every evening.", "My father reads the newspaper every morning."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "毎朝", "furigana": "毎朝[まいあさ]", "en": "Every morning" },
      { "ja": "新聞", "furigana": "新聞[しんぶん]", "en": "newspaper" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "読みます", "furigana": "読[よ]みます", "en": "reads" },
      { "ja": "雑誌", "furigana": "雑誌[ざっし]", "en": "magazine" },
      { "ja": "書きます", "furigana": "書[か]きます", "en": "writes" }
    ]
  },
  {
    "kanji": "兄は大学で英語を勉強しています",
    "kana": "あにはだいがくでえいごをべんきょうしています",
    "furigana": "兄[あに]は大学[だいがく]で英語[えいご]を勉強[べんきょう]しています",
    "translation": "My older brother is studying English at university.",
    "distractors": ["My older brother is studying Japanese at university.", "My younger brother is studying English at university."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "兄", "furigana": "兄[あに]", "en": "Older brother" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "大学", "furigana": "大学[だいがく]", "en": "University" },
      { "ja": "で", "furigana": "で", "en": "at (location)" },
      { "ja": "英語", "furigana": "英語[えいご]", "en": "English" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "勉強しています", "furigana": "勉強[べんきょう]しています", "en": "am studying" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "勉強しました", "furigana": "勉強[べんきょう]しました", "en": "studied (finished, not ongoing しています)" }
    ]
  },
  {
    "kanji": "妹は小さい時からピアノを弾きます",
    "kana": "いもうとはちいさいときからピアノをひきます",
    "furigana": "妹[いもうと]は小[ちい]さい時[とき]からピアノを弾[ひ]きます",
    "translation": "My younger sister has played piano since she was small.",
    "distractors": ["My younger sister has played piano since this year.", "My younger sister has played guitar since she was small."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "妹", "furigana": "妹[いもうと]", "en": "younger sister" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "小さい", "furigana": "小[ちい]さい", "en": "small" },
      { "ja": "時", "furigana": "時[とき]", "en": "time (when)" },
      { "ja": "から", "furigana": "から", "en": "since" },
      { "ja": "ピアノ", "furigana": "ピアノ", "en": "Piano" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "弾きます", "furigana": "弾[ひ]きます", "en": "play (piano)" },
      { "ja": "ギター", "furigana": "ギター", "en": "guitar" },
      { "ja": "まで", "furigana": "まで", "en": "until" }
    ]
  },
  {
    "kanji": "祖父と祖母は田舎に住んでいます",
    "kana": "そふとそぼはいなかにすんでいます",
    "furigana": "祖父[そふ]と祖母[そぼ]は田舎[いなか]に住[す]んでいます",
    "translation": "My grandparents live in the countryside.",
    "distractors": ["My grandparents live in the city.", "My grandparents lived in the countryside."],
    "wordBank": [
      { "ja": "祖父", "furigana": "祖父[そふ]", "en": "Grandfather" },
      { "ja": "と", "furigana": "と", "en": "and" },
      { "ja": "祖母", "furigana": "祖母[そぼ]", "en": "grandmother" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "田舎", "furigana": "田舎[いなか]", "en": "countryside" },
      { "ja": "に", "furigana": "に", "en": "in (location of existence)" },
      { "ja": "住んでいます", "furigana": "住[す]んでいます", "en": "live (reside)" },
      { "ja": "都会", "furigana": "都会[とかい]", "en": "city" },
      { "ja": "で", "furigana": "で", "en": "at" }
    ]
  },
  {
    "kanji": "叔父さんは車で会社へ行きます",
    "kana": "おじさんはくるまでかいしゃへいきます",
    "furigana": "叔父[おじ]さんは車[くるま]で会社[かいしゃ]へ行[い]きます",
    "translation": "My uncle goes to the office by car.",
    "distractors": ["My uncle goes to the office by train.", "My aunt goes to the office by car."],
    "pattern": "p6",
    "wordBank": [
      { "ja": "叔父さん", "furigana": "叔父[おじ]さん", "en": "Uncle" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "車", "furigana": "車[くるま]", "en": "car" },
      { "ja": "で", "furigana": "で", "en": "by (means of)" },
      { "ja": "会社", "furigana": "会社[かいしゃ]", "en": "office" },
      { "ja": "へ", "furigana": "へ", "en": "to" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "goes" },
      { "ja": "電車", "furigana": "電車[でんしゃ]", "en": "train" },
      { "ja": "に", "furigana": "に", "en": "to" }
    ]
  },
  {
    "kanji": "従兄弟は来年結婚します",
    "kana": "いとこはらいねんけっこんします",
    "furigana": "従兄弟[いとこ]は来年[らいねん]結婚[けっこん]します",
    "translation": "My cousin will get married next year.",
    "distractors": ["My cousin will get married this year.", "My cousin got married last year."],
    "wordBank": [
      { "ja": "従兄弟", "furigana": "従兄弟[いとこ]", "en": "Cousin" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "来年", "furigana": "来年[らいねん]", "en": "Next year" },
      { "ja": "結婚します", "furigana": "結婚[けっこん]します", "en": "will get married" },
      { "ja": "去年", "furigana": "去年[きょねん]", "en": "last year" },
      { "ja": "結婚しました", "furigana": "結婚[けっこん]しました", "en": "got married" }
    ]
  },
  {
    "kanji": "新しい隣人はとても親切です",
    "kana": "あたらしいりんじんはとてもしんせつです",
    "furigana": "新[あたら]しい隣人[りんじん]はとても親切[しんせつ]です",
    "translation": "The new neighbor is very kind.",
    "distractors": ["The new neighbor is not very kind.", "The old neighbor is very kind."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "新しい", "furigana": "新[あたら]しい", "en": "new" },
      { "ja": "隣人", "furigana": "隣人[りんじん]", "en": "neighbour" },
      { "ja": "の", "furigana": "の", "en": "of / 's" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "とても", "furigana": "とても", "en": "very" },
      { "ja": "親切", "furigana": "親切[しんせつ]", "en": "kind" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "古い", "furigana": "古[ふる]い", "en": "old" },
      { "ja": "意地悪", "furigana": "意地悪[いじわる]", "en": "mean / unkind" }
    ]
  },
  {
    "kanji": "彼は毎日一時間日本語を練習します",
    "kana": "かれはまいにちいちじかんにほんごをれんしゅうします",
    "furigana": "彼[かれ]は毎日[まいにち]一時間[いちじかん]日本語[にほんご]を練習[れんしゅう]します",
    "translation": "He practices Japanese for one hour every day.",
    "distractors": ["He practices Japanese for two hours every day.", "She practices Japanese for one hour every day."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "He" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "毎日", "furigana": "毎日[まいにち]", "en": "Every day" },
      { "ja": "一時間", "furigana": "一時間[いちじかん]", "en": "one hour" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese (language)" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "練習します", "furigana": "練習[れんしゅう]します", "en": "practices" },
      { "ja": "二時間", "furigana": "二時間[にじかん]", "en": "two hours" },
      { "ja": "英語", "furigana": "英語[えいご]", "en": "English" }
    ]
  },
  {
    "kanji": "彼女は綺麗な声で歌います",
    "kana": "かのじょはきれいなこえでうたいます",
    "furigana": "彼女[かのじょ]は綺麗[きれい]な声[こえ]で歌[うた]います",
    "translation": "She sings with a beautiful voice.",
    "distractors": ["She sings with a loud voice.", "He sings with a beautiful voice."],
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "She" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "綺麗な", "furigana": "綺麗[きれい]な", "en": "beautiful" },
      { "ja": "声", "furigana": "声[こえ]", "en": "voice" },
      { "ja": "で", "furigana": "で", "en": "with (means/manner)" },
      { "ja": "歌います", "furigana": "歌[うた]います", "en": "sings" },
      { "ja": "汚い", "furigana": "汚[きたな]い", "en": "ugly/dirty" },
      { "ja": "踊ります", "furigana": "踊[おど]ります", "en": "dances" }
    ]
  },
  {
    "kanji": "赤ちゃんは今寝ています",
    "kana": "あかちゃんはいまねています",
    "furigana": "赤[あか]ちゃんは今[いま]寝[ね]ています",
    "translation": "The baby is sleeping now.",
    "distractors": ["The baby is not sleeping now.", "The baby is playing now."],
    "wordBank": [
      { "ja": "赤ちゃん", "furigana": "赤[あか]ちゃん", "en": "Baby" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "今", "furigana": "今[いま]", "en": "now" },
      { "ja": "寝ています", "furigana": "寝[ね]ています", "en": "is sleeping" },
      { "ja": "起きています", "furigana": "起[お]きています", "en": "is awake" },
      { "ja": "さっき", "furigana": "さっき", "en": "a moment ago" }
    ]
  },
  {
    "kanji": "先生は学生に宿題を出しました",
    "kana": "せんせいはがくせいにしゅくだいをだしました",
    "furigana": "先生[せんせい]は学生[がくせい]に宿題[しゅくだい]を出[だ]しました",
    "translation": "The teacher gave homework to the students.",
    "distractors": ["The students gave homework to the teacher.", "The teacher gave a test to the students."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "Teacher" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "学生", "furigana": "学生[がくせい]", "en": "students" },
      { "ja": "に", "furigana": "に", "en": "to (recipient)" },
      { "ja": "宿題", "furigana": "宿題[しゅくだい]", "en": "Homework" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "出しました", "furigana": "出[だ]しました", "en": "gave (homework)" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "から", "furigana": "から", "en": "from" }
    ]
  },
  {
    "kanji": "友達と一緒にご飯を食べました",
    "kana": "ともだちといっしょにごはんをたべました",
    "furigana": "友達[ともだち]と一緒[いっしょ]にご飯[はん]を食[た]べました",
    "translation": "I ate a meal together with my friend.",
    "distractors": ["I ate a meal alone.", "I ate a meal together with my family."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "と", "furigana": "と", "en": "with" },
      { "ja": "一緒", "furigana": "一緒[いっしょ]", "en": "together" },
      { "ja": "に", "furigana": "に", "en": "together with" },
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べました", "furigana": "食[た]べました", "en": "ate" },
      { "ja": "一人で", "furigana": "一人[ひとり]で", "en": "alone" },
      { "ja": "食べます", "furigana": "食[た]べます", "en": "eat" }
    ]
  },
  {
    "kanji": "同僚は風邪を引いて会社を休みました",
    "kana": "どうりょうはかぜをひいてかいしゃをやすみました",
    "furigana": "同僚[どうりょう]は風邪[かぜ]を引[ひ]いて会社[かいしゃ]を休[やす]みました",
    "translation": "My colleague caught a cold and took a day off work.",
    "distractors": ["My colleague caught a cold and went to work.", "My colleague was tired and took a day off work."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "同僚", "furigana": "同僚[どうりょう]", "en": "Colleague" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "風邪", "furigana": "風邪[かぜ]", "en": "a cold (illness)" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "引いて", "furigana": "引[ひ]いて", "en": "caught (a cold)" },
      { "ja": "会社", "furigana": "会社[かいしゃ]", "en": "work" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "休みました", "furigana": "休[やす]みました", "en": "took a day off" },
      { "ja": "病気", "furigana": "病気[びょうき]", "en": "illness" },
      { "ja": "休みます", "furigana": "休[やす]みます", "en": "take off" }
    ]
  },
  {
    "kanji": "店員さんは親切に説明してくれました",
    "kana": "てんいんさんはしんせつにせつめいしてくれました",
    "furigana": "店員[てんいん]さんは親切[しんせつ]に説明[せつめい]してくれました",
    "translation": "The clerk kindly explained for me.",
    "distractors": ["The clerk rudely explained.", "The manager kindly explained for me."],
    "wordBank": [
      { "ja": "店員さん", "furigana": "店員[てんいん]さん", "en": "Clerk" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "親切", "furigana": "親切[しんせつ]", "en": "kind" },
      { "ja": "に", "furigana": "に", "en": "kindly (adverbial)" },
      { "ja": "説明して", "furigana": "説明[せつめい]して", "en": "explained" },
      { "ja": "くれました", "furigana": "くれました", "en": "did (for me)" },
      { "ja": "意地悪", "furigana": "意地悪[いじわる]", "en": "mean / unkind" },
      { "ja": "あげました", "furigana": "あげました", "en": "gave" }
    ]
  },
  {
    "kanji": "隣の人は毎晩遅くまで起きています",
    "kana": "となりのひとはまいばんおそくまでおきています",
    "furigana": "隣[となり]の人[ひと]は毎晩[まいばん]遅[おそ]くまで起[お]きています",
    "translation": "The neighbor stays up late every night.",
    "distractors": ["The neighbor goes to bed early every night.", "My friend stays up late every night."],
    "wordBank": [
      { "ja": "隣", "furigana": "隣[となり]", "en": "Neighbor (next door)" },
      { "ja": "の", "furigana": "の", "en": "of / 's" },
      { "ja": "人", "furigana": "人[ひと]", "en": "person" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "毎晩", "furigana": "毎晩[まいばん]", "en": "Every night" },
      { "ja": "遅く", "furigana": "遅[おそ]く", "en": "late" },
      { "ja": "まで", "furigana": "まで", "en": "until" },
      { "ja": "起きています", "furigana": "起[お]きています", "en": "is staying up" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "寝ています", "furigana": "寝[ね]ています", "en": "is sleeping" }
    ]
  },
  {
    "kanji": "娘は学校で友達を待ちます",
    "kana": "むすめはがっこうでともだちをまちます",
    "furigana": "娘[むすめ]は学校[がっこう]で友達[ともだち]を待[ま]ちます",
    "translation": "My daughter waits for her friend at school.",
    "distractors": ["My daughter waits for her teacher at school.", "My son waits for his friend at school."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "娘", "furigana": "娘[むすめ]", "en": "Daughter" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "学校", "furigana": "学校[がっこう]", "en": "school" },
      { "ja": "で", "furigana": "で", "en": "at (location)" },
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "待ちます", "furigana": "待[ま]ちます", "en": "waits for" },
      { "ja": "息子", "furigana": "息子[むすこ]", "en": "son" },
      { "ja": "待ちました", "furigana": "待[ま]ちました", "en": "waited" }
    ]
  },
  {
    "kanji": "息子は野球が好きです",
    "kana": "むすこはやきゅうがすきです",
    "furigana": "息子[むすこ]は野球[やきゅう]が好[す]きです",
    "translation": "My son likes baseball.",
    "distractors": ["My son likes soccer.", "My daughter likes baseball."],
    "pattern": "p4",
    "wordBank": [
      { "ja": "息子", "furigana": "息子[むすこ]", "en": "son" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "野球", "furigana": "野球[やきゅう]", "en": "Baseball" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "好き", "furigana": "好[す]き", "en": "likes" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "嫌い", "furigana": "嫌[きら]い", "en": "dislikes" },
      { "ja": "サッカー", "furigana": "サッカー", "en": "soccer" }
    ]
  },
  {
    "kanji": "両親は旅行が大好きです",
    "kana": "りょうしんはりょこうがだいすきです",
    "furigana": "両親[りょうしん]は旅行[りょこう]が大好[だいす]きです",
    "translation": "My parents love traveling.",
    "distractors": ["My grandparents love traveling.", "My parents hate traveling."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "両親", "furigana": "両親[りょうしん]", "en": "Parents" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "旅行", "furigana": "旅行[りょこう]", "en": "Traveling" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "大好き", "furigana": "大好[だいす]き", "en": "love (very much)" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "大嫌い", "furigana": "大嫌[だいきら]い", "en": "hate" },
      { "ja": "仕事", "furigana": "仕事[しごと]", "en": "work" }
    ]
  },
  {
    "kanji": "赤ちゃんが泣いているのを聞きました",
    "kana": "あかちゃんがないているのをききました",
    "furigana": "赤[あか]ちゃんが泣[な]いているのを聞[き]きました",
    "translation": "I heard a baby crying.",
    "distractors": ["I heard a baby laughing.", "I saw a baby crying."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "赤ちゃん", "furigana": "赤[あか]ちゃん", "en": "Baby" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "泣いている", "furigana": "泣[な]いている", "en": "crying" },
      { "ja": "の", "furigana": "の", "en": "nominalizer" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "聞きました", "furigana": "聞[き]きました", "en": "heard" },
      { "ja": "笑っている", "furigana": "笑[わら]っている", "en": "laughing" },
      { "ja": "見ました", "furigana": "見[み]ました", "en": "saw" }
    ]
  },
  {
    "kanji": "彼はとても真面目な人間です",
    "kana": "かれはとてもまじめなにんげんです",
    "furigana": "彼[かれ]はとても真面目[まじめ]な人間[にんげん]です",
    "translation": "He is a very serious person.",
    "distractors": ["He is not a very serious person.", "She is a very serious person."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "He" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "とても", "furigana": "とても", "en": "very" },
      { "ja": "真面目な", "furigana": "真面目[まじめ]な", "en": "serious" },
      { "ja": "人間", "furigana": "人間[にんげん]", "en": "person" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "不真面目な", "furigana": "不真面目[ふまじめ]な", "en": "not serious" },
      { "ja": "学生", "furigana": "学生[がくせい]", "en": "student" }
    ]
  },
  {
    "kanji": "子供たちは公園で遊んでいます",
    "kana": "こどもたちはこうえんであそんでいます",
    "furigana": "子供[こども]たちは公園[こうえん]で遊[あそ]んでいます",
    "translation": "The children are playing in the park.",
    "distractors": ["The children are playing at school.", "The adults are playing in the park."],
    "wordBank": [
      { "ja": "子供たち", "furigana": "子供[こども]たち", "en": "children" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "公園", "furigana": "公園[こうえん]", "en": "Park" },
      { "ja": "で", "furigana": "で", "en": "in (location)" },
      { "ja": "遊んでいます", "furigana": "遊[あそ]んでいます", "en": "are playing" },
      { "ja": "勉強しています", "furigana": "勉強[べんきょう]しています", "en": "are studying" },
      { "ja": "に", "furigana": "に", "en": "at" }
    ]
  },
  {
    "kanji": "祖母はいつも笑顔で話します",
    "kana": "そぼはいつもえがおではなします",
    "furigana": "祖母[そぼ]はいつも笑顔[えがお]で話[はな]します",
    "translation": "My grandmother always speaks with a smile.",
    "distractors": ["My grandmother sometimes speaks with a smile.", "My grandfather always speaks with a smile."],
    "wordBank": [
      { "ja": "祖母", "furigana": "祖母[そぼ]", "en": "Grandmother" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いつも", "furigana": "いつも", "en": "always" },
      { "ja": "笑顔", "furigana": "笑顔[えがお]", "en": "smile" },
      { "ja": "で", "furigana": "で", "en": "with (manner)" },
      { "ja": "話します", "furigana": "話[はな]します", "en": "speaks" },
      { "ja": "泣き顔", "furigana": "泣[な]き顔[がお]", "en": "crying face" },
      { "ja": "時々", "furigana": "時々[ときどき]", "en": "sometimes" }
    ]
  },
  {
    "kanji": "兄は私より背が高いです",
    "kana": "あにはわたしよりせがたかいです",
    "furigana": "兄[あに]は私[わたし]より背[せ]が高[たか]いです",
    "translation": "My older brother is taller than me.",
    "distractors": ["My older brother is shorter than me.", "My younger brother is taller than me."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "兄", "furigana": "兄[あに]", "en": "older brother" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "私", "furigana": "私[わたし]", "en": "me" },
      { "ja": "より", "furigana": "より", "en": "than" },
      { "ja": "背", "furigana": "背[せ]", "en": "height" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "tall" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "低い", "furigana": "低[ひく]い", "en": "short" },
      { "ja": "ほど", "furigana": "ほど", "en": "to the extent of" }
    ]
  },
  {
    "kanji": "駅はどこですか",
    "kana": "えきはどこですか",
    "furigana": "駅[えき]はどこですか",
    "translation": "Where is the station?",
    "distractors": ["Where is the school?", "Where is the post office?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "駅", "furigana": "駅[えき]", "en": "Station" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "どこ", "furigana": "どこ", "en": "where" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "だれ", "furigana": "だれ", "en": "who" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "右に曲がって直進してください",
    "kana": "みぎにまがってちょくしんしてください",
    "furigana": "右[みぎ]に曲[ま]がって直進[ちょくしん]してください",
    "translation": "Turn right and go straight.",
    "distractors": ["Turn left and go straight.", "Turn right and go back."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "右", "furigana": "右[みぎ]", "en": "Right" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "曲がって", "furigana": "曲[ま]がって", "en": "turn" },
      { "ja": "直進して", "furigana": "直進[ちょくしん]して", "en": "go straight" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "左", "furigana": "左[ひだり]", "en": "left" },
      { "ja": "で", "furigana": "で", "en": "at" }
    ]
  },
  {
    "kanji": "交差点を渡って左です",
    "kana": "こうさてんをわたってひだりです",
    "furigana": "交差点[こうさてん]を渡[わた]って左[ひだり]です",
    "translation": "Cross the intersection and it's on the left.",
    "distractors": ["Cross the intersection and it's on the right.", "Cross the bridge and it's on the left."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "交差点", "furigana": "交差点[こうさてん]", "en": "Intersection" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "渡って", "furigana": "渡[わた]って", "en": "cross (and)" },
      { "ja": "左", "furigana": "左[ひだり]", "en": "left" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "右", "furigana": "右[みぎ]", "en": "right" },
      { "ja": "に", "furigana": "に", "en": "at" }
    ]
  },
  {
    "kanji": "銀行はスーパーの隣にあります",
    "kana": "ぎんこうはスーパーのとなりにあります",
    "furigana": "銀行[ぎんこう]はスーパーの隣[となり]にあります",
    "translation": "The bank is next to the supermarket.",
    "distractors": ["The bank is in front of the supermarket.", "The post office is next to the supermarket."],
    "wordBank": [
      { "ja": "銀行", "furigana": "銀行[ぎんこう]", "en": "Bank" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "スーパー", "furigana": "スーパー", "en": "supermarket" },
      { "ja": "の", "furigana": "の", "en": "of (linking)" },
      { "ja": "隣", "furigana": "隣[となり]", "en": "next to" },
      { "ja": "に", "furigana": "に", "en": "in / at (location)" },
      { "ja": "あります", "furigana": "あります", "en": "is (located)" },
      { "ja": "前", "furigana": "前[まえ]", "en": "front" },
      { "ja": "います", "furigana": "います", "en": "there is" }
    ]
  },
  {
    "kanji": "図書館は学校の向かいです",
    "kana": "としょかんはがっこうのむかいです",
    "furigana": "図書館[としょかん]は学校[がっこう]の向[む]かいです",
    "translation": "The library is across from the school.",
    "distractors": ["The library is next to the school.", "The library is across from the bank."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "図書館", "furigana": "図書館[としょかん]", "en": "Library" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "学校", "furigana": "学校[がっこう]", "en": "School" },
      { "ja": "の", "furigana": "の", "en": "of (linking)" },
      { "ja": "向かい", "furigana": "向[む]かい", "en": "Across from" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "隣", "furigana": "隣[となり]", "en": "next to" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "郵便局は角を曲がった所にあります",
    "kana": "ゆうびんきょくはかどをまがったところにあります",
    "furigana": "郵便局[ゆうびんきょく]は角[かど]を曲[ま]がった所[ところ]にあります",
    "translation": "The post office is around the corner.",
    "distractors": ["The post office is straight ahead.", "The hospital is around the corner."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "郵便局", "furigana": "郵便局[ゆうびんきょく]", "en": "Post office" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "角", "furigana": "角[かど]", "en": "corner" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "曲がった", "furigana": "曲[ま]がった", "en": "turned" },
      { "ja": "所", "furigana": "所[ところ]", "en": "place" },
      { "ja": "に", "furigana": "に", "en": "at (location)" },
      { "ja": "あります", "furigana": "あります", "en": "is (located)" },
      { "ja": "直進した", "furigana": "直進[ちょくしん]した", "en": "went straight" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "バス停まで歩いて五分です",
    "kana": "バスていまであるいてごふんです",
    "furigana": "バス停[てい]まで歩[ある]いて五分[ごふん]です",
    "translation": "It's a five-minute walk to the bus stop.",
    "distractors": ["It's a ten-minute walk to the bus stop.", "It's a five-minute walk to the station."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "バス停", "furigana": "バス停[てい]", "en": "Bus stop" },
      { "ja": "まで", "furigana": "まで", "en": "to" },
      { "ja": "歩いて", "furigana": "歩[ある]いて", "en": "walk (and)" },
      { "ja": "五分", "furigana": "五分[ごふん]", "en": "five minutes" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "十分", "furigana": "十分[じゅっぷん]", "en": "10 minutes" }
    ]
  },
  {
    "kanji": "新幹線は東京から大阪まで二時間半です",
    "kana": "しんかんせんはとうきょうからおおさかまでにじかんはんです",
    "furigana": "新幹線[しんかんせん]は東京[とうきょう]から大阪[おおさか]まで二時間半[にじかんはん]です",
    "translation": "The Shinkansen takes 2.5 hours from Tokyo to Osaka.",
    "distractors": ["The Shinkansen takes 3.5 hours from Tokyo to Osaka.", "The airplane takes 2.5 hours from Tokyo to Osaka."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "新幹線", "furigana": "新幹線[しんかんせん]", "en": "Shinkansen" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "東京", "furigana": "東京[とうきょう]", "en": "Tokyo" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "大阪", "furigana": "大阪[おおさか]", "en": "Osaka" },
      { "ja": "まで", "furigana": "まで", "en": "to" },
      { "ja": "二時間半", "furigana": "二時間半[にじかんはん]", "en": "two and a half hours" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "京都", "furigana": "京都[きょうと]", "en": "Kyoto" },
      { "ja": "一時間", "furigana": "一時間[いちじかん]", "en": "one hour" }
    ]
  },
  {
    "kanji": "地下鉄に乗って二駅です",
    "kana": "ちかてつにのってにえきです",
    "furigana": "地下鉄[ちかてつ]に乗[の]って二駅[にえき]です",
    "translation": "Take the subway for two stops.",
    "distractors": ["Take the subway for three stops.", "Take the bus for two stops."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "地下鉄", "furigana": "地下鉄[ちかてつ]", "en": "Subway" },
      { "ja": "に", "furigana": "に", "en": "to (destination)" },
      { "ja": "乗って", "furigana": "乗[の]って", "en": "ride/take (and)" },
      { "ja": "二駅", "furigana": "二駅[にえき]", "en": "two stops" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "バス", "furigana": "バス", "en": "bus" },
      { "ja": "三駅", "furigana": "三駅[さんえき]", "en": "three stops" }
    ]
  },
  {
    "kanji": "飛行機は速いですが少し高いです",
    "kana": "ひこうきははやいですがすこしたかいです",
    "furigana": "飛行機[ひこうき]は速[はや]いですが少[すこ]し高[たか]いです",
    "translation": "The airplane is fast but a little expensive.",
    "distractors": ["The airplane is slow but a little expensive.", "The airplane is fast and very cheap."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "飛行機", "furigana": "飛行機[ひこうき]", "en": "Airplane" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "速い", "furigana": "速[はや]い", "en": "fast" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "少し", "furigana": "少し[すこし]", "en": "a little" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "遅い", "furigana": "遅[おそ]い", "en": "slow" },
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" }
    ]
  },
  {
    "kanji": "タクシーで行った方がいいです",
    "kana": "タクシーでいったほうがいいです",
    "furigana": "タクシーで行[い]った方[ほう]がいいです",
    "translation": "It's better to go by taxi.",
    "distractors": ["It's better to go by bus.", "It's better not to go by taxi."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "タクシー", "furigana": "タクシー", "en": "Taxi" },
      { "ja": "で", "furigana": "で", "en": "by (means)" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" },
      { "ja": "方", "furigana": "方[ほう]", "en": "way / method" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "バス", "furigana": "バス", "en": "bus" },
      { "ja": "悪い", "furigana": "悪[わる]い", "en": "bad" }
    ]
  },
  {
    "kanji": "自転車で駅まで十分です",
    "kana": "じてんしゃでえきまでじゅっぷんです",
    "furigana": "自転車[じてんしゃ]で駅[えき]まで十分[じゅっぷん]です",
    "translation": "It's 10 minutes to the station by bicycle.",
    "distractors": ["It's 10 minutes to the station on foot.", "It's 20 minutes to the station by bicycle."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "自転車", "furigana": "自転車[じてんしゃ]", "en": "Bicycle" },
      { "ja": "で", "furigana": "で", "en": "by (means)" },
      { "ja": "駅", "furigana": "駅[えき]", "en": "Station" },
      { "ja": "まで", "furigana": "まで", "en": "to" },
      { "ja": "十分", "furigana": "十分[じゅっぷん]", "en": "10 minutes" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "車", "furigana": "車[くるま]", "en": "car" },
      { "ja": "五分", "furigana": "五分[ごふん]", "en": "five minutes" }
    ]
  },
  {
    "kanji": "道に迷いました",
    "kana": "みちにまよいました",
    "furigana": "道[みち]に迷[まよ]いました",
    "translation": "I got lost.",
    "distractors": ["I didn't get lost.", "My friend got lost."],
    "wordBank": [
      { "ja": "道", "furigana": "道[みち]", "en": "road" },
      { "ja": "に", "furigana": "に", "en": "in/at" },
      { "ja": "迷いました", "furigana": "迷[まよ]いました", "en": "got lost" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見つけました", "furigana": "見[み]つけました", "en": "found" }
    ]
  },
  {
    "kanji": "地図を見ながら歩きます",
    "kana": "ちずをみながらあるきます",
    "furigana": "地図[ちず]を見[み]ながら歩[ある]きます",
    "translation": "I walk while looking at the map.",
    "distractors": ["I walk while listening to music.", "I walk without looking at the map."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "地図", "furigana": "地図[ちず]", "en": "Map" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見", "furigana": "見[み]", "en": "look at" },
      { "ja": "ながら", "furigana": "ながら", "en": "while" },
      { "ja": "歩きます", "furigana": "歩[ある]きます", "en": "walk" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "走ります", "furigana": "走[はし]ります", "en": "run" }
    ]
  },
  {
    "kanji": "看板が見えますか",
    "kana": "かんばんがみえますか",
    "furigana": "看板[かんばん]が見[み]えますか",
    "translation": "Can you see the sign?",
    "distractors": ["Can you see the mountain?", "Can you see the station?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "看板", "furigana": "看板[かんばん]", "en": "Sign" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "見えます", "furigana": "見[み]えます", "en": "can see" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見せます", "furigana": "見[み]せます", "en": "show" }
    ]
  },
  {
    "kanji": "まっすぐ行ってください",
    "kana": "まっすぐいってください",
    "furigana": "まっすぐ行[い]ってください",
    "translation": "Please go straight.",
    "distractors": ["Please turn right.", "Please stop here."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "まっすぐ", "furigana": "まっすぐ", "en": "straight" },
      { "ja": "行って", "furigana": "行[い]って", "en": "go" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "曲がって", "furigana": "曲[ま]がって", "en": "turn" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" }
    ]
  },
  {
    "kanji": "ここで止まってください",
    "kana": "ここでとまってください",
    "furigana": "ここで止[と]まってください",
    "translation": "Please stop here.",
    "distractors": ["Please stop there.", "Please wait here."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "ここ", "furigana": "ここ", "en": "here" },
      { "ja": "で", "furigana": "で", "en": "at (location)" },
      { "ja": "止まって", "furigana": "止[と]まって", "en": "stop" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "そこ", "furigana": "そこ", "en": "there" },
      { "ja": "に", "furigana": "に", "en": "at" }
    ]
  },
  {
    "kanji": "次の角を左です",
    "kana": "つぎのかどをひだりです",
    "furigana": "次[つぎ]の角[かど]を左[ひだり]です",
    "translation": "At the next corner, it's on the left.",
    "distractors": ["At the next corner, it's on the right.", "At the second corner, it's on the left."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "次", "furigana": "次[つぎ]", "en": "Next" },
      { "ja": "の", "furigana": "の", "en": "of / 's" },
      { "ja": "角", "furigana": "角[かど]", "en": "corner" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "左", "furigana": "左[ひだり]", "en": "left" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "右", "furigana": "右[みぎ]", "en": "right" },
      { "ja": "前", "furigana": "前[まえ]", "en": "previous" }
    ]
  },
  {
    "kanji": "まわりにコンビニがありますか",
    "kana": "まわりにコンビニがありますか",
    "furigana": "まわりにコンビニがありますか",
    "translation": "Is there a convenience store around here?",
    "distractors": ["Is there a supermarket around here?", "Is there a convenience store near the station?"],
    "pattern": "p3",
    "wordBank": [
      { "ja": "まわり", "furigana": "まわり", "en": "around" },
      { "ja": "に", "furigana": "に", "en": "in/around" },
      { "ja": "コンビニ", "furigana": "コンビニ", "en": "convenience store" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "is there" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "スーパー", "furigana": "スーパー", "en": "supermarket" },
      { "ja": "います", "furigana": "います", "en": "there is" }
    ]
  },
  {
    "kanji": "遠くに山が見えます",
    "kana": "とおくにやまがみえます",
    "furigana": "遠[とお]くに山[やま]が見[み]えます",
    "translation": "I can see mountains in the distance.",
    "distractors": ["I can see the sea in the distance.", "I can see buildings in the distance."],
    "wordBank": [
      { "ja": "遠く", "furigana": "遠[とお]く", "en": "in the distance" },
      { "ja": "に", "furigana": "に", "en": "in (location)" },
      { "ja": "山", "furigana": "山[やま]", "en": "Mountains" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "見えます", "furigana": "見[み]えます", "en": "can see" },
      { "ja": "近く", "furigana": "近[ちか]く", "en": "nearby" },
      { "ja": "海", "furigana": "海[うみ]", "en": "sea" }
    ]
  },
  {
    "kanji": "エレベーターで三階に上がります",
    "kana": "エレベーターでさんかいにあがります",
    "furigana": "エレベーターで三階[さんかい]に上[あ]がります",
    "translation": "Take the elevator up to the third floor.",
    "distractors": ["Take the elevator up to the second floor.", "Take the stairs up to the third floor."],
    "wordBank": [
      { "ja": "エレベーター", "furigana": "エレベーター", "en": "Elevator" },
      { "ja": "で", "furigana": "で", "en": "by (means)" },
      { "ja": "三階", "furigana": "三階[さんかい]", "en": "third floor" },
      { "ja": "に", "furigana": "に", "en": "to (destination)" },
      { "ja": "上がります", "furigana": "上[あ]がります", "en": "go up" },
      { "ja": "下がります", "furigana": "下[さ]がります", "en": "go down" },
      { "ja": "二階", "furigana": "二階[にかい]", "en": "second floor" }
    ]
  },
  {
    "kanji": "出口は左側です",
    "kana": "でぐちはひだりがわです",
    "furigana": "出口[でぐち]は左側[ひだりがわ]です",
    "translation": "The exit is on the left side.",
    "distractors": ["The exit is on the right side.", "The entrance is on the left side."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "出口", "furigana": "出口[でぐち]", "en": "Exit" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "左側", "furigana": "左側[ひだりがわ]", "en": "Left side" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "右側", "furigana": "右側[みぎがわ]", "en": "right side" },
      { "ja": "入り口", "furigana": "入[い]り口[ぐち]", "en": "entrance" }
    ]
  },
  {
    "kanji": "入口で待ち合わせましょう",
    "kana": "いりぐちでまちあわせましょう",
    "furigana": "入口[いりぐち]で待[ま]ち合[あ]わせましょう",
    "translation": "Let's meet at the entrance.",
    "distractors": ["Let's meet at the exit.", "Let's meet in front of the station."],
    "pattern": "p23",
    "wordBank": [
      { "ja": "入口", "furigana": "入口[いりぐち]", "en": "Entrance" },
      { "ja": "で", "furigana": "で", "en": "at (location)" },
      { "ja": "待ち合わせましょう", "furigana": "待[ま]ち合[あ]わせましょう", "en": "Let's meet up" },
      { "ja": "出口", "furigana": "出口[でぐち]", "en": "exit" },
      { "ja": "に", "furigana": "に", "en": "at" }
    ]
  },
  {
    "kanji": "駐車場は建物の後ろです",
    "kana": "ちゅうしゃじょうはたてもののうしろです",
    "furigana": "駐車場[ちゅうしゃじょう]は建物[たてもの]の後[うし]ろです",
    "translation": "The parking lot is behind the building.",
    "distractors": ["The parking lot is in front of the building.", "The entrance is behind the building."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "駐車場", "furigana": "駐車場[ちゅうしゃじょう]", "en": "Parking lot" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "建物", "furigana": "建物[たてもの]", "en": "Building" },
      { "ja": "の", "furigana": "の", "en": "of / 's" },
      { "ja": "後ろ", "furigana": "後[うし]ろ", "en": "Behind" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "前", "furigana": "前[まえ]", "en": "front" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "階段を上がって二階です",
    "kana": "かいだんをあがってにかいです",
    "furigana": "階段[かいだん]を上[あ]がって二階[にかい]です",
    "translation": "Go up the stairs and it's the second floor.",
    "distractors": ["Go up the stairs and it's the third floor.", "Take the elevator and it's the second floor."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "階段", "furigana": "階段[かいだん]", "en": "Stairs" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "上がって", "furigana": "上[あ]がって", "en": "go up (and)" },
      { "ja": "二階", "furigana": "二階[にかい]", "en": "Second floor" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "下がって", "furigana": "下[さ]がって", "en": "go down" },
      { "ja": "一階", "furigana": "一階[いっかい]", "en": "first floor" }
    ]
  },
  {
    "kanji": "いらっしゃいませ。何を探していますか",
    "kana": "いらっしゃいませ。なにをさがしていますか",
    "furigana": "いらっしゃいませ。何[なに]を探[さが]していますか",
    "translation": "Welcome. What are you looking for?",
    "distractors": ["Welcome. What are you buying?", "Goodbye. What are you looking for?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "いらっしゃいませ。", "furigana": "いらっしゃいませ。", "en": "Welcome." },
      { "ja": "何", "furigana": "何[なに]", "en": "What" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "探しています", "furigana": "探[さが]しています", "en": "are looking for" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "だれ", "furigana": "だれ", "en": "who" },
      { "ja": "見つけています", "furigana": "見[み]つけています", "en": "are finding" }
    ]
  },
  {
    "kanji": "このりんごは一個いくらですか",
    "kana": "このりんごはいっこいくらですか",
    "furigana": "このりんごは一個[いっこ]いくらですか",
    "translation": "How much is this apple?",
    "distractors": ["How much are two apples?", "How much is this orange?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "This" },
      { "ja": "りんご", "furigana": "りんご", "en": "apple" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "一個", "furigana": "一個[いっこ]", "en": "one (piece)" },
      { "ja": "いくら", "furigana": "いくら", "en": "how much" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "みかん", "furigana": "みかん", "en": "mandarin orange" },
      { "ja": "二個", "furigana": "二個[にこ]", "en": "two pieces" }
    ]
  },
  {
    "kanji": "三本で五百円です",
    "kana": "さんぼんでごひゃくえんです",
    "furigana": "三本[さんぼん]で五百円[ごひゃくえん]です",
    "translation": "Three bottles for 500 yen.",
    "distractors": ["Three bottles for 300 yen.", "Two bottles for 500 yen."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "三本", "furigana": "三本[さんぼん]", "en": "Three bottles" },
      { "ja": "で", "furigana": "で", "en": "for (unit of exchange)" },
      { "ja": "五百円", "furigana": "五百円[ごひゃくえん]", "en": "500 yen" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "二本", "furigana": "二本[にほん]", "en": "two bottles" },
      { "ja": "千円", "furigana": "千円[せんえん]", "en": "1,000 yen" }
    ]
  },
  {
    "kanji": "もっと安いのはありませんか",
    "kana": "もっとやすいのはありませんか",
    "furigana": "もっと安[やす]いのはありませんか",
    "translation": "Don't you have something cheaper?",
    "distractors": ["Don't you have something bigger?", "Is there anything more expensive?"],
    "pattern": "p24",
    "wordBank": [
      { "ja": "もっと", "furigana": "もっと", "en": "more" },
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" },
      { "ja": "の", "furigana": "の", "en": "nominalizer ('one')" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ありません", "furigana": "ありません", "en": "don't have" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "あります", "furigana": "あります", "en": "have" }
    ]
  },
  {
    "kanji": "試着してもいいですか",
    "kana": "しちゃくしてもいいですか",
    "furigana": "試着[しちゃく]してもいいですか",
    "translation": "May I try this on (clothes)?",
    "distractors": ["May I return this?", "May I buy this?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "試着して", "furigana": "試着[しちゃく]して", "en": "try on" },
      { "ja": "も", "furigana": "も", "en": "even (if)" },
      { "ja": "いい", "furigana": "いい", "en": "okay" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "いけません", "furigana": "いけません", "en": "not allowed" },
      { "ja": "買って", "furigana": "買[か]って", "en": "buy" }
    ]
  },
  {
    "kanji": "サイズが合いません",
    "kana": "サイズがあいません",
    "furigana": "サイズが合[あ]いません",
    "translation": "The size doesn't fit.",
    "distractors": ["The colour doesn't suit me.", "The size fits."],
    "wordBank": [
      { "ja": "サイズ", "furigana": "サイズ", "en": "Size" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "合いません", "furigana": "合[あ]いません", "en": "doesn't fit" },
      { "ja": "合います", "furigana": "合[あ]います", "en": "fits" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "クレジットカードは使えますか",
    "kana": "クレジットカードはつかえますか",
    "furigana": "クレジットカードは使[つか]えますか",
    "translation": "Can I use a credit card?",
    "distractors": ["Can I use cash?", "Is a credit card necessary?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "クレジットカード", "furigana": "クレジットカード", "en": "Credit card" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "使えます", "furigana": "使[つか]えます", "en": "can use" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "現金", "furigana": "現金[げんきん]", "en": "cash" },
      { "ja": "使えません", "furigana": "使[つか]えません", "en": "cannot use" }
    ]
  },
  {
    "kanji": "現金だけです",
    "kana": "げんきんだけです",
    "furigana": "現金[げんきん]だけです",
    "translation": "Cash only.",
    "distractors": ["Cash or card.", "Card only."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "現金", "furigana": "現金[げんきん]", "en": "Cash" },
      { "ja": "だけ", "furigana": "だけ", "en": "only" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "も", "furigana": "も", "en": "also" },
      { "ja": "カード", "furigana": "カード", "en": "card" }
    ]
  },
  {
    "kanji": "袋は有料ですか",
    "kana": "ふくろはゆうりょうですか",
    "furigana": "袋[ふくろ]は有料[ゆうりょう]ですか",
    "translation": "Is there a fee for the bag?",
    "distractors": ["Is the bag free?", "Is there a fee for delivery?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "袋", "furigana": "袋[ふくろ]", "en": "Bag" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "有料", "furigana": "有料[ゆうりょう]", "en": "fee required" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "無料", "furigana": "無料[むりょう]", "en": "free" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "レシートをください",
    "kana": "レシートをください",
    "furigana": "レシートをください",
    "translation": "Please give me the receipt.",
    "distractors": ["Please give me a bag.", "Do you need a receipt?"],
    "pattern": "p11",
    "wordBank": [
      { "ja": "レシート", "furigana": "レシート", "en": "Receipt" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "ください", "furigana": "ください", "en": "Please give me" },
      { "ja": "お釣り", "furigana": "お釣[つ]り", "en": "change" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "寿司が食べたいです",
    "kana": "すしがたべたいです",
    "furigana": "寿司[すし]が食[た]べたいです",
    "translation": "I want to eat sushi.",
    "distractors": ["I don't want to eat sushi.", "I want to eat ramen."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "寿司", "furigana": "寿司[すし]", "en": "Sushi" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "食べたい", "furigana": "食[た]べたい", "en": "want to eat" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "ラーメン", "furigana": "ラーメン", "en": "ramen" },
      { "ja": "飲みたい", "furigana": "飲[の]みたい", "en": "want to drink" }
    ]
  },
  {
    "kanji": "ラーメンに卵を入れてください",
    "kana": "ラーメンにたまごをいれてください",
    "furigana": "ラーメンに卵[たまご]を入[い]れてください",
    "translation": "Please add an egg to the ramen.",
    "distractors": ["Please add vegetables to the ramen.", "Please don't add an egg to the ramen."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "ラーメン", "furigana": "ラーメン", "en": "ramen" },
      { "ja": "に", "furigana": "に", "en": "to (target)" },
      { "ja": "卵", "furigana": "卵[たまご]", "en": "Egg" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "入れて", "furigana": "入[い]れて", "en": "add" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "出して", "furigana": "出[だ]して", "en": "take out" },
      { "ja": "肉", "furigana": "肉[にく]", "en": "meat" }
    ]
  },
  {
    "kanji": "この料理は何が入っていますか",
    "kana": "このりょうりはなにがはいっていますか",
    "furigana": "この料理[りょうり]は何[なに]が入[はい]っていますか",
    "translation": "What does this dish contain?",
    "distractors": ["How much is this dish?", "Does this dish contain meat?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "This" },
      { "ja": "料理", "furigana": "料理[りょうり]", "en": "dish" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "何", "furigana": "何[なに]", "en": "what" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "入っています", "furigana": "入[はい]っています", "en": "contains" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "出ています", "furigana": "出[で]ています", "en": "is coming out" }
    ]
  },
  {
    "kanji": "もう少し辛くしてください",
    "kana": "もうすこしからくしてください",
    "furigana": "もう少[すこ]し辛[から]くしてください",
    "translation": "Please make it a little spicier.",
    "distractors": ["Please make it a little sweeter.", "Please make it much spicier."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "もう", "furigana": "もう", "en": "more" },
      { "ja": "少し", "furigana": "少し[すこし]", "en": "a little" },
      { "ja": "辛く", "furigana": "辛[から]く", "en": "spicy (adverbial)" },
      { "ja": "して", "furigana": "して", "en": "do (and)" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "甘く", "furigana": "甘[あま]く", "en": "sweet" },
      { "ja": "なる", "furigana": "なる", "en": "become" }
    ]
  },
  {
    "kanji": "お会計をお願いします",
    "kana": "おかいけいをおねがいします",
    "furigana": "お会計[かいけい]をお願[ねが]いします",
    "translation": "Check, please.",
    "distractors": ["The menu, please.", "A receipt, please."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "お会計", "furigana": "お会計[かいけい]", "en": "The check/bill" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "お願いします", "furigana": "お願[ねが]いします", "en": "please" },
      { "ja": "お水", "furigana": "お水[みず]", "en": "water" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "五枚ください",
    "kana": "ごまいください",
    "furigana": "五枚[ごまい]ください",
    "translation": "Please give me five (flat things).",
    "distractors": ["Please give me three.", "Please give me ten."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "五枚", "furigana": "五枚[ごまい]", "en": "five (flat things)" },
      { "ja": "ください", "furigana": "ください", "en": "Please give me" },
      { "ja": "三枚", "furigana": "三枚[さんまい]", "en": "three (flat things)" },
      { "ja": "五本", "furigana": "五本[ごほん]", "en": "five (long things)" }
    ]
  },
  {
    "kanji": "飲み放題はありますか",
    "kana": "のみほうだいはありますか",
    "furigana": "飲[の]み放題[ほうだい]はありますか",
    "translation": "Do you have an all-you-can-drink option?",
    "distractors": ["Do you have an all-you-can-eat option?", "Do you have a reservation?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "飲み放題", "furigana": "飲[の]み放題[ほうだい]", "en": "All-you-can-drink" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "あります", "furigana": "あります", "en": "do you have" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "食べ放題", "furigana": "食[た]べ放題[ほうだい]", "en": "all-you-can-eat" },
      { "ja": "ありません", "furigana": "ありません", "en": "don't have" }
    ]
  },
  {
    "kanji": "予約をしたいのです",
    "kana": "よやくをしたいのです",
    "furigana": "予約[よやく]をしたいのです",
    "translation": "I'd like to make a reservation.",
    "distractors": ["I'd like to cancel a reservation.", "I'd like to pay the bill."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "予約", "furigana": "予約[よやく]", "en": "Reservation" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "したい", "furigana": "したい", "en": "want to do" },
      { "ja": "の", "furigana": "の", "en": "explanatory particle" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "キャンセル", "furigana": "キャンセル", "en": "cancellation" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "満席です",
    "kana": "まんせきです",
    "furigana": "満席[まんせき]です",
    "translation": "We are fully booked.",
    "distractors": ["We have seats available.", "We are closed today."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "満席", "furigana": "満席[まんせき]", "en": "Fully booked" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "空席", "furigana": "空席[くうせき]", "en": "vacant seat" },
      { "ja": "ではありません", "furigana": "ではありません", "en": "is not" }
    ]
  },
  {
    "kanji": "一階でお待ちください",
    "kana": "いっかいでおまちください",
    "furigana": "一階[いっかい]でお待[ま]ちください",
    "translation": "Please wait on the first floor.",
    "distractors": ["Please wait on the second floor.", "Please wait at the entrance."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "一階", "furigana": "一階[いっかい]", "en": "First floor" },
      { "ja": "で", "furigana": "で", "en": "on (location)" },
      { "ja": "お待ち", "furigana": "お待[ま]ち", "en": "waiting" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "二階", "furigana": "二階[にかい]", "en": "second floor" },
      { "ja": "に", "furigana": "に", "en": "at" }
    ]
  },
  {
    "kanji": "アルコールはありますか",
    "kana": "アルコールはありますか",
    "furigana": "アルコールはありますか",
    "translation": "Do you have alcohol?",
    "distractors": ["Do you have soft drinks?", "Do you have dessert?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "アルコール", "furigana": "アルコール", "en": "Alcohol" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "あります", "furigana": "あります", "en": "have" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "ソフトドリンク", "furigana": "ソフトドリンク", "en": "soft drink" },
      { "ja": "ありません", "furigana": "ありません", "en": "don't have" }
    ]
  },
  {
    "kanji": "ちょうど一万円です",
    "kana": "ちょうどいちまんえんです",
    "furigana": "ちょうど一万円[いちまんえん]です",
    "translation": "It's exactly 10,000 yen.",
    "distractors": ["It's exactly 1,000 yen.", "It's a little over 10,000 yen."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "ちょうど", "furigana": "ちょうど", "en": "exactly" },
      { "ja": "一万円", "furigana": "一万円[いちまんえん]", "en": "10,000 yen" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "千円", "furigana": "千円[せんえん]", "en": "1,000 yen" },
      { "ja": "ぐらい", "furigana": "ぐらい", "en": "about" }
    ]
  },
  {
    "kanji": "お釣りが違います",
    "kana": "おつりがちがいます",
    "furigana": "お釣[つ]りが違[ちが]います",
    "translation": "The change is wrong.",
    "distractors": ["The change is correct.", "The price is wrong."],
    "wordBank": [
      { "ja": "お釣り", "furigana": "お釣[つ]り", "en": "Change (money)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "違います", "furigana": "違[ちが]います", "en": "is wrong" },
      { "ja": "合っています", "furigana": "合[あ]っています", "en": "is correct" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "ポイントカードは持っていますか",
    "kana": "ポイントカードはもっていますか",
    "furigana": "ポイントカードは持[も]っていますか",
    "translation": "Do you have a point card?",
    "distractors": ["Do you have a credit card?", "Do you need a point card?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "ポイントカード", "furigana": "ポイントカード", "en": "Point card" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "持っています", "furigana": "持[も]っています", "en": "have" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "持っていません", "furigana": "持[も]っていません", "en": "don't have" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "次、どうぞ",
    "kana": "つぎ、どうぞ",
    "furigana": "次[つぎ]、どうぞ",
    "translation": "Next, please.",
    "distractors": ["Please wait.", "This way, please."],
    "wordBank": [
      { "ja": "次", "furigana": "次[つぎ]", "en": "Next" },
      { "ja": "どうぞ", "furigana": "どうぞ", "en": "please" },
      { "ja": "前", "furigana": "前[まえ]", "en": "previous" },
      { "ja": "だめ", "furigana": "だめ", "en": "not allowed" }
    ]
  },
  {
    "kanji": "今日はとても暑いです",
    "kana": "きょうはとてもあついです",
    "furigana": "今日[きょう]はとても暑[あつ]いです",
    "translation": "Today is very hot.",
    "distractors": ["Today is very cold.", "Yesterday was very hot."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "今日", "furigana": "今日[きょう]", "en": "Today" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "とても", "furigana": "とても", "en": "very" },
      { "ja": "暑い", "furigana": "暑[あつ]い", "en": "hot" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "寒い", "furigana": "寒[さむ]い", "en": "cold" },
      { "ja": "昨日", "furigana": "昨日[きのう]", "en": "yesterday" }
    ]
  },
  {
    "kanji": "昨日は涼しかったです",
    "kana": "きのうはすずしかったです",
    "furigana": "昨日[きのう]は涼[すず]しかったです",
    "translation": "Yesterday was cool.",
    "distractors": ["Yesterday was hot.", "Today is cool."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "昨日", "furigana": "昨日[きのう]", "en": "Yesterday" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "涼しかった", "furigana": "涼[すず]しかった", "en": "was cool" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "暑かった", "furigana": "暑[あつ]かった", "en": "was hot" },
      { "ja": "涼しい", "furigana": "涼[すず]しい", "en": "is cool" }
    ]
  },
  {
    "kanji": "明日は寒くなるでしょう",
    "kana": "あしたはさむくなるでしょう",
    "furigana": "明日[あした]は寒[さむ]くなるでしょう",
    "translation": "It will probably get cold tomorrow.",
    "distractors": ["It will probably get warm tomorrow.", "It will probably get cold next week."],
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "Tomorrow" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "寒く", "furigana": "寒[さむ]く", "en": "cold (adverbial)" },
      { "ja": "なる", "furigana": "なる", "en": "to become" },
      { "ja": "でしょう", "furigana": "でしょう", "en": "probably" },
      { "ja": "暑く", "furigana": "暑[あつ]く", "en": "hot" },
      { "ja": "なりました", "furigana": "なりました", "en": "became" }
    ]
  },
  {
    "kanji": "天気予報によると雨が降ります",
    "kana": "てんきよほうによるとあめがふります",
    "furigana": "天気予報[てんきよほう]によると雨[あめ]が降[ふ]ります",
    "translation": "According to the weather forecast, it will rain.",
    "distractors": ["According to the weather forecast, it will snow.", "According to the news, it will rain."],
    "wordBank": [
      { "ja": "天気予報", "furigana": "天気予報[てんきよほう]", "en": "Weather forecast" },
      { "ja": "に", "furigana": "に", "en": "according to" },
      { "ja": "よると", "furigana": "よると", "en": "according to" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "Rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降ります", "furigana": "降[ふ]ります", "en": "will rain" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "降りません", "furigana": "降[ふ]りません", "en": "will not rain" }
    ]
  },
  {
    "kanji": "曇りのち雨です",
    "kana": "くもりのちあめです",
    "furigana": "曇[くも]りのち雨[あめ]です",
    "translation": "Cloudy then rain.",
    "distractors": ["Rain then cloudy.", "Cloudy then sunny."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "曇り", "furigana": "曇[くも]り", "en": "Cloudy" },
      { "ja": "のち", "furigana": "のち", "en": "then" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "Rain" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "晴れ", "furigana": "晴[は]れ", "en": "sunny" },
      { "ja": "から", "furigana": "から", "en": "from" }
    ]
  },
  {
    "kanji": "晴れのち曇りです",
    "kana": "はれのちくもりです",
    "furigana": "晴[は]れのち曇[くも]りです",
    "translation": "Sunny then cloudy.",
    "distractors": ["Cloudy then sunny.", "Sunny then rain."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "晴れ", "furigana": "晴[は]れ", "en": "Sunny" },
      { "ja": "のち", "furigana": "のち", "en": "then" },
      { "ja": "曇り", "furigana": "曇[くも]り", "en": "Cloudy" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "まで", "furigana": "まで", "en": "until" }
    ]
  },
  {
    "kanji": "風が強いです",
    "kana": "かぜがつよいです",
    "furigana": "風[かぜ]が強[つよ]いです",
    "translation": "The wind is strong.",
    "distractors": ["The wind is weak.", "The rain is strong."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "風", "furigana": "風[かぜ]", "en": "Wind" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "強い", "furigana": "強[つよ]い", "en": "strong" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "弱い", "furigana": "弱[よわ]い", "en": "weak" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "湿度が高くて不快です",
    "kana": "しつどがたかくてふかいです",
    "furigana": "湿度[しつど]が高[たか]くて不快[ふかい]です",
    "translation": "The humidity is high and it's uncomfortable.",
    "distractors": ["The humidity is low and it's comfortable.", "The temperature is high and it's uncomfortable."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "湿度", "furigana": "湿度[しつど]", "en": "Humidity" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "高くて", "furigana": "高[たか]くて", "en": "is high and" },
      { "ja": "不快", "furigana": "不快[ふかい]", "en": "Uncomfortable" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "低くて", "furigana": "低[ひく]くて", "en": "is low and" },
      { "ja": "快適", "furigana": "快適[かいてき]", "en": "comfortable" }
    ]
  },
  {
    "kanji": "雪が降っています",
    "kana": "ゆきがふっています",
    "furigana": "雪[ゆき]が降[ふ]っています",
    "translation": "It's snowing.",
    "distractors": ["It's raining.", "It snowed yesterday."],
    "wordBank": [
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "Snow" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降っています", "furigana": "降[ふ]っています", "en": "is falling" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "やんでいます", "furigana": "やんでいます", "en": "has stopped" }
    ]
  },
  {
    "kanji": "台風が近づいています",
    "kana": "たいふうがちかづいています",
    "furigana": "台風[たいふう]が近[ちか]づいています",
    "translation": "A typhoon is approaching.",
    "distractors": ["A typhoon has passed.", "An earthquake is approaching."],
    "wordBank": [
      { "ja": "台風", "furigana": "台風[たいふう]", "en": "Typhoon" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "近づいています", "furigana": "近[ちか]づいています", "en": "is approaching" },
      { "ja": "遠ざかっています", "furigana": "遠[とお]ざかっています", "en": "is moving away" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "気温は二十度です",
    "kana": "きおんはにじゅうどです",
    "furigana": "気温[きおん]は二十度[にじゅうど]です",
    "translation": "The temperature is 20 degrees.",
    "distractors": ["The temperature is 30 degrees.", "The humidity is 20 percent."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "気温", "furigana": "気温[きおん]", "en": "Temperature" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "二十度", "furigana": "二十度[にじゅうど]", "en": "20 degrees" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "三十度", "furigana": "三十度[さんじゅうど]", "en": "30 degrees" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "暑くて眠れません",
    "kana": "あつくてねむれません",
    "furigana": "暑[あつ]くて眠[ねむ]れません",
    "translation": "It's so hot I can't sleep.",
    "distractors": ["It's so cold I can't sleep.", "It's so hot I can't eat."],
    "wordBank": [
      { "ja": "暑くて", "furigana": "暑[あつ]くて", "en": "hot (and so)" },
      { "ja": "眠れません", "furigana": "眠[ねむ]れません", "en": "can't sleep" },
      { "ja": "寒くて", "furigana": "寒[さむ]くて", "en": "cold" },
      { "ja": "眠れます", "furigana": "眠[ねむ]れます", "en": "can sleep" }
    ]
  },
  {
    "kanji": "暖房をつけてください",
    "kana": "だんぼうをつけてください",
    "furigana": "暖房[だんぼう]をつけてください",
    "translation": "Please turn on the heater.",
    "distractors": ["Please turn off the heater.", "Please turn on the air conditioner."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "暖房", "furigana": "暖房[だんぼう]", "en": "Heater" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "つけて", "furigana": "つけて", "en": "turn on" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "冷房", "furigana": "冷房[れいぼう]", "en": "air conditioner" },
      { "ja": "消して", "furigana": "消[け]して", "en": "turn off" }
    ]
  },
  {
    "kanji": "冷房が効きすぎです",
    "kana": "れいぼうがききすぎです",
    "furigana": "冷房[れいぼう]が効[き]きすぎです",
    "translation": "The AC is too strong.",
    "distractors": ["The AC is too weak.", "The heater is too strong."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "冷房", "furigana": "冷房[れいぼう]", "en": "Air conditioning" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "効きすぎ", "furigana": "効[き]きすぎ", "en": "working too much" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "暖房", "furigana": "暖房[だんぼう]", "en": "heater" },
      { "ja": "効かなすぎ", "furigana": "効[き]かなすぎ", "en": "not working enough" }
    ]
  },
  {
    "kanji": "花粉で目がかゆいです",
    "kana": "かふんでめがかゆいです",
    "furigana": "花粉[かふん]で目[め]がかゆいです",
    "translation": "My eyes are itchy due to pollen.",
    "distractors": ["My eyes are itchy due to dust.", "My eyes are red due to pollen."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "花粉", "furigana": "花粉[かふん]", "en": "Pollen" },
      { "ja": "で", "furigana": "で", "en": "due to" },
      { "ja": "目", "furigana": "目[め]", "en": "eyes" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "かゆい", "furigana": "かゆい", "en": "itchy" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "鼻", "furigana": "鼻[はな]", "en": "nose" },
      { "ja": "痛い", "furigana": "痛[いた]い", "en": "painful" }
    ]
  },
  {
    "kanji": "彼は嬉しそうです",
    "kana": "かれはうれしそうです",
    "furigana": "彼[かれ]は嬉[うれ]しそうです",
    "translation": "He looks happy.",
    "distractors": ["He looks sad.", "She looks happy."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "He" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "嬉しそう", "furigana": "嬉[うれ]しそう", "en": "looks happy" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "悲しそう", "furigana": "悲[かな]しそう", "en": "looks sad" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "緊張して手が震えています",
    "kana": "きんちょうしててがふるえています",
    "furigana": "緊張[きんちょう]して手[て]が震[ふる]えています",
    "translation": "I'm nervous and my hands are shaking.",
    "distractors": ["I'm cold and my hands are shaking.", "I'm nervous and my legs are shaking."],
    "wordBank": [
      { "ja": "緊張して", "furigana": "緊張[きんちょう]して", "en": "being nervous" },
      { "ja": "手", "furigana": "手[て]", "en": "hand(s)" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "震えています", "furigana": "震[ふる]えています", "en": "are shaking" },
      { "ja": "リラックスして", "furigana": "リラックスして", "en": "relaxing" },
      { "ja": "止まっています", "furigana": "止[と]まっています", "en": "have stopped" }
    ]
  },
  {
    "kanji": "悲しい映画を見て泣きました",
    "kana": "かなしいえいがをみてなきました",
    "furigana": "悲[かな]しい映画[えいが]を見[み]て泣[な]きました",
    "translation": "I watched a sad movie and cried.",
    "distractors": ["I watched a funny movie and laughed.", "I watched a sad movie but didn't cry."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "悲しい", "furigana": "悲[かな]しい", "en": "sad" },
      { "ja": "映画", "furigana": "映画[えいが]", "en": "Movie" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見て", "furigana": "見[み]て", "en": "watch (and)" },
      { "ja": "泣きました", "furigana": "泣[な]きました", "en": "cried" },
      { "ja": "楽しい", "furigana": "楽[たの]しい", "en": "fun/happy" },
      { "ja": "笑いました", "furigana": "笑[わら]いました", "en": "laughed" }
    ]
  },
  {
    "kanji": "楽しい旅行でした",
    "kana": "たのしいりょこうでした",
    "furigana": "楽[たの]しい旅行[りょこう]でした",
    "translation": "It was a fun trip.",
    "distractors": ["It was a boring trip.", "It was a tiring trip."],
    "wordBank": [
      { "ja": "楽しい", "furigana": "楽[たの]しい", "en": "fun" },
      { "ja": "旅行", "furigana": "旅行[りょこう]", "en": "Trip" },
      { "ja": "でした", "furigana": "でした", "en": "was" },
      { "ja": "つまらない", "furigana": "つまらない", "en": "boring" },
      { "ja": "です", "furigana": "です", "en": "is" }
    ]
  },
  {
    "kanji": "退屈な会議でした",
    "kana": "たいくつなかいぎでした",
    "furigana": "退屈[たいくつ]な会議[かいぎ]でした",
    "translation": "It was a boring meeting.",
    "distractors": ["It was an interesting meeting.", "It was a long meeting."],
    "wordBank": [
      { "ja": "退屈な", "furigana": "退屈[たいくつ]な", "en": "boring" },
      { "ja": "会議", "furigana": "会議[かいぎ]", "en": "Meeting" },
      { "ja": "でした", "furigana": "でした", "en": "was" },
      { "ja": "楽しい", "furigana": "楽[たの]しい", "en": "fun" },
      { "ja": "です", "furigana": "です", "en": "is" }
    ]
  },
  {
    "kanji": "疲れたので早く帰ります",
    "kana": "つかれたのではやくかえります",
    "furigana": "疲[つか]れたので早[はや]く帰[かえ]ります",
    "translation": "I'm tired, so I'll go home early.",
    "distractors": ["I'm tired, so I'll go home late.", "I'm hungry, so I'll go home early."],
    "wordBank": [
      { "ja": "疲れた", "furigana": "疲[つか]れた", "en": "tired" },
      { "ja": "ので", "furigana": "ので", "en": "because / since" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "will go home" },
      { "ja": "元気な", "furigana": "元気[げんき]な", "en": "energetic" },
      { "ja": "遅く", "furigana": "遅[おそ]く", "en": "late" }
    ]
  },
  {
    "kanji": "暇な時は本を読みます",
    "kana": "ひまなときはほんをよみます",
    "furigana": "暇[ひま]な時[とき]は本[ほん]を読[よ]みます",
    "translation": "When I'm free, I read books.",
    "distractors": ["When I'm busy, I read books.", "When I'm free, I watch movies."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "暇な", "furigana": "暇[ひま]な", "en": "free" },
      { "ja": "時", "furigana": "時[とき]", "en": "when" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "読みます", "furigana": "読[よ]みます", "en": "read" },
      { "ja": "忙しい", "furigana": "忙[いそが]しい", "en": "busy" },
      { "ja": "書きます", "furigana": "書[か]きます", "en": "write" }
    ]
  },
  {
    "kanji": "忙しいですか",
    "kana": "いそがしいですか",
    "furigana": "忙[いそが]しいですか",
    "translation": "Are you busy?",
    "distractors": ["Are you free?", "Were you busy?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "忙しい", "furigana": "忙[いそが]しい", "en": "Busy" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "暇", "furigana": "暇[ひま]", "en": "free" },
      { "ja": "でした", "furigana": "でした", "en": "was" }
    ]
  },
  {
    "kanji": "大変でしたね",
    "kana": "たいへんでしたね",
    "furigana": "大変[たいへん]でしたね",
    "translation": "That was tough, wasn't it?",
    "distractors": ["That was fun, wasn't it?", "That was easy, wasn't it?"],
    "wordBank": [
      { "ja": "大変", "furigana": "大変[たいへん]", "en": "tough" },
      { "ja": "でした", "furigana": "でした", "en": "was" },
      { "ja": "ね", "furigana": "ね", "en": "wasn't it?" },
      { "ja": "楽", "furigana": "楽[らく]", "en": "easy / relaxed" },
      { "ja": "です", "furigana": "です", "en": "is" }
    ]
  },
  {
    "kanji": "素晴らしいアイデアです",
    "kana": "すばらしいアイデアです",
    "furigana": "素晴[すば]らしいアイデアです",
    "translation": "That's a wonderful idea.",
    "distractors": ["That's a terrible idea.", "That's a strange idea."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "素晴らしい", "furigana": "素晴[すば]らしい", "en": "wonderful" },
      { "ja": "アイデア", "furigana": "アイデア", "en": "idea" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "ひどい", "furigana": "ひどい", "en": "terrible" },
      { "ja": "でした", "furigana": "でした", "en": "was" }
    ]
  },
  {
    "kanji": "私の趣味は写真を撮ることです",
    "kana": "わたしのしゅみはしゃしんをとることです",
    "furigana": "私[わたし]の趣味[しゅみ]は写真[しゃしん]を撮[と]ることです",
    "translation": "My hobby is taking photos.",
    "distractors": ["My hobby is drawing pictures.", "My friend's hobby is taking photos."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "My" },
      { "ja": "の", "furigana": "の", "en": "possessive" },
      { "ja": "趣味", "furigana": "趣味[しゅみ]", "en": "hobby" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "写真", "furigana": "写真[しゃしん]", "en": "photo" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "撮る", "furigana": "撮[と]る", "en": "to take" },
      { "ja": "こと", "furigana": "こと", "en": "nominalizer" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "見る", "furigana": "見[み]る", "en": "to see" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "ギターを弾くことができます",
    "kana": "ギターをひくことができます",
    "furigana": "ギターを弾[ひ]くことができます",
    "translation": "I can play the guitar.",
    "distractors": ["I can play the piano.", "I can't play the guitar."],
    "pattern": "p5",
    "wordBank": [
      { "ja": "ギター", "furigana": "ギター", "en": "Guitar" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "弾く", "furigana": "弾[ひ]く", "en": "to play" },
      { "ja": "こと", "furigana": "こと", "en": "nominalizer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "できます", "furigana": "できます", "en": "can do" },
      { "ja": "ピアノ", "furigana": "ピアノ", "en": "piano" },
      { "ja": "できません", "furigana": "できません", "en": "cannot do" }
    ]
  },
  {
    "kanji": "映画を見るのが好きです",
    "kana": "えいがをみるのがすきです",
    "furigana": "映画[えいが]を見[み]るのが好[す]きです",
    "translation": "I like watching movies.",
    "distractors": ["I like watching TV.", "I don't like watching movies."],
    "pattern": "p4",
    "wordBank": [
      { "ja": "映画", "furigana": "映画[えいが]", "en": "Movie" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見る", "furigana": "見[み]る", "en": "to watch" },
      { "ja": "の", "furigana": "の", "en": "nominalizer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "好き", "furigana": "好[す]き", "en": "like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "嫌い", "furigana": "嫌[きら]い", "en": "dislike" },
      { "ja": "聞く", "furigana": "聞[き]く", "en": "to listen" }
    ]
  },
  {
    "kanji": "毎週ジョギングをしています",
    "kana": "まいしゅうジョギングをしています",
    "furigana": "毎週[まいしゅう]ジョギングをしています",
    "translation": "I go jogging every week.",
    "distractors": ["I go jogging every day.", "I go swimming every week."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "毎週", "furigana": "毎週[まいしゅう]", "en": "Every week" },
      { "ja": "ジョギング", "furigana": "ジョギング", "en": "jogging" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "しています", "furigana": "しています", "en": "am doing" },
      { "ja": "毎日", "furigana": "毎日[まいにち]", "en": "every day" },
      { "ja": "していません", "furigana": "していません", "en": "am not doing" }
    ]
  },
  {
    "kanji": "料理を習っています",
    "kana": "りょうりをならっています",
    "furigana": "料理[りょうり]を習[なら]っています",
    "translation": "I'm learning to cook.",
    "distractors": ["I'm teaching cooking.", "I'm learning to dance."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "料理", "furigana": "料理[りょうり]", "en": "Cooking" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "習っています", "furigana": "習[なら]っています", "en": "am learning" },
      { "ja": "教えています", "furigana": "教[おし]えています", "en": "am teaching" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "友達に本を貸しました",
    "kana": "ともだちにほんをかしました",
    "furigana": "友達[ともだち]に本[ほん]を貸[か]しました",
    "translation": "I lent a book to my friend.",
    "distractors": ["My friend lent me a book.", "I lent a book to my teacher."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "貸しました", "furigana": "貸[か]しました", "en": "lent" },
      { "ja": "借りました", "furigana": "借[か]りました", "en": "borrowed" },
      { "ja": "から", "furigana": "から", "en": "from" }
    ]
  },
  {
    "kanji": "兄から時計をもらいました",
    "kana": "あにからとけいをもらいました",
    "furigana": "兄[あに]から時計[とけい]をもらいました",
    "translation": "I received a watch from my brother.",
    "distractors": ["I gave a watch to my brother.", "I received a watch from my friend."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "兄", "furigana": "兄[あに]", "en": "my brother" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "時計", "furigana": "時計[とけい]", "en": "Watch" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "あげました", "furigana": "あげました", "en": "gave" },
      { "ja": "に", "furigana": "に", "en": "to" }
    ]
  },
  {
    "kanji": "彼女に花をあげました",
    "kana": "かのじょにはなをあげました",
    "furigana": "彼女[かのじょ]に花[はな]をあげました",
    "translation": "I gave her flowers.",
    "distractors": ["She gave me flowers.", "I gave her a book."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "her" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "花", "furigana": "花[はな]", "en": "Flowers" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "あげました", "furigana": "あげました", "en": "gave" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "から", "furigana": "から", "en": "from" }
    ]
  },
  {
    "kanji": "先生が教えてくれました",
    "kana": "せんせいがおしえてくれました",
    "furigana": "先生[せんせい]が教[おし]えてくれました",
    "translation": "The teacher taught me.",
    "distractors": ["The teacher didn't teach me.", "My friend taught me."],
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "Teacher" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "teach (and)" },
      { "ja": "くれました", "furigana": "くれました", "en": "gave me" },
      { "ja": "習って", "furigana": "習[なら]って", "en": "learn" },
      { "ja": "あげました", "furigana": "あげました", "en": "gave" }
    ]
  },
  {
    "kanji": "友達が手伝ってくれました",
    "kana": "ともだちがてつだってくれました",
    "furigana": "友達[ともだち]が手伝[てつだ]ってくれました",
    "translation": "My friend helped me.",
    "distractors": ["My friend didn't help me.", "My teacher helped me."],
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "Friend" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "手伝って", "furigana": "手伝[てつだ]って", "en": "help (and)" },
      { "ja": "くれました", "furigana": "くれました", "en": "gave (me)" },
      { "ja": "断って", "furigana": "断[ことわ]って", "en": "refused" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" }
    ]
  },
  {
    "kanji": "祖母に手紙を書きました",
    "kana": "そぼにてがみをかきました",
    "furigana": "祖母[そぼ]に手紙[てがみ]を書[か]きました",
    "translation": "I wrote a letter to my grandmother.",
    "distractors": ["I received a letter from my grandmother.", "I wrote a letter to my friend."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "祖母", "furigana": "祖母[そぼ]", "en": "Grandmother" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "手紙", "furigana": "手紙[てがみ]", "en": "Letter" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "書きました", "furigana": "書[か]きました", "en": "wrote" },
      { "ja": "読みました", "furigana": "読[よ]みました", "en": "read" },
      { "ja": "から", "furigana": "から", "en": "from" }
    ]
  },
  {
    "kanji": "荷物を送ってあげます",
    "kana": "にもつをおくってあげます",
    "furigana": "荷物[にもつ]を送[おく]ってあげます",
    "translation": "I'll send the package for you.",
    "distractors": ["I'll receive the package for you.", "I'll send the letter for you."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "荷物", "furigana": "荷物[にもつ]", "en": "package" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "送って", "furigana": "送[おく]って", "en": "send" },
      { "ja": "あげます", "furigana": "あげます", "en": "give (as a favor)" },
      { "ja": "受け取って", "furigana": "受[う]け取[と]って", "en": "receive" },
      { "ja": "もらいます", "furigana": "もらいます", "en": "receive" }
    ]
  },
  {
    "kanji": "褒められて嬉しかったです",
    "kana": "ほめられてうれしかったです",
    "furigana": "褒[ほ]められて嬉[うれ]しかったです",
    "translation": "I was happy to be praised.",
    "distractors": ["I was happy to be scolded.", "I was sad to be praised."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "褒められて", "furigana": "褒[ほ]められて", "en": "being praised" },
      { "ja": "嬉しかった", "furigana": "嬉[うれ]しかった", "en": "was happy" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "叱られて", "furigana": "叱[しか]られて", "en": "being scolded" },
      { "ja": "悲しかった", "furigana": "悲[かな]しかった", "en": "was sad" }
    ]
  },
  {
    "kanji": "試合に勝ちました",
    "kana": "しあいにかちました",
    "furigana": "試合[しあい]に勝[か]ちました",
    "translation": "I won the match.",
    "distractors": ["I lost the match.", "My team won the match."],
    "wordBank": [
      { "ja": "試合", "furigana": "試合[しあい]", "en": "Match" },
      { "ja": "に", "furigana": "に", "en": "in (the match)" },
      { "ja": "勝ちました", "furigana": "勝[か]ちました", "en": "won" },
      { "ja": "負けました", "furigana": "負[ま]けました", "en": "lost" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "ゲームに負けました",
    "kana": "ゲームにまけました",
    "furigana": "ゲームに負[ま]けました",
    "translation": "I lost the game.",
    "distractors": ["I won the game.", "I lost the match."],
    "wordBank": [
      { "ja": "ゲーム", "furigana": "ゲーム", "en": "game" },
      { "ja": "に", "furigana": "に", "en": "in (the game)" },
      { "ja": "負けました", "furigana": "負[ま]けました", "en": "lost" },
      { "ja": "勝ちました", "furigana": "勝[か]ちました", "en": "won" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "毎朝瞑想をします",
    "kana": "まいあさめいそうをします",
    "furigana": "毎朝[まいあさ]瞑想[めいそう]をします",
    "translation": "I meditate every morning.",
    "distractors": ["I meditate every evening.", "I never meditate."],
    "pattern": "p7",
    "wordBank": [
      { "ja": "毎朝", "furigana": "毎朝[まいあさ]", "en": "Every morning" },
      { "ja": "瞑想", "furigana": "瞑想[めいそう]", "en": "Meditation" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "します", "furigana": "します", "en": "to do" },
      { "ja": "毎晩", "furigana": "毎晩[まいばん]", "en": "every night" },
      { "ja": "しません", "furigana": "しません", "en": "do not do" }
    ]
  },
  {
    "kanji": "ヨガを習いたいです",
    "kana": "ヨガをならいたいです",
    "furigana": "ヨガを習[なら]いたいです",
    "translation": "I want to learn yoga.",
    "distractors": ["I want to teach yoga.", "I want to learn meditation."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "ヨガ", "furigana": "ヨガ", "en": "Yoga" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "習いたい", "furigana": "習[なら]いたい", "en": "want to learn" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "教えたい", "furigana": "教[おし]えたい", "en": "want to teach" },
      { "ja": "習いたくない", "furigana": "習[なら]いたくない", "en": "don't want to learn" }
    ]
  },
  {
    "kanji": "キャンプに行ったことがあります",
    "kana": "キャンプにいったことがあります",
    "furigana": "キャンプに行[い]ったことがあります",
    "translation": "I have been camping before.",
    "distractors": ["I have never been camping.", "I went camping last week."],
    "pattern": "p3",
    "wordBank": [
      { "ja": "キャンプ", "furigana": "キャンプ", "en": "camping" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" },
      { "ja": "こと", "furigana": "こと", "en": "nominalizer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "have" },
      { "ja": "行かなかった", "furigana": "行[い]かなかった", "en": "didn't go" },
      { "ja": "ありません", "furigana": "ありません", "en": "don't have" }
    ]
  },
  {
    "kanji": "釣りが好きです",
    "kana": "つりがすきです",
    "furigana": "釣[つ]りが好[す]きです",
    "translation": "I like fishing.",
    "distractors": ["I don't like fishing.", "I like camping."],
    "pattern": "p4",
    "wordBank": [
      { "ja": "釣り", "furigana": "釣[つ]り", "en": "Fishing" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "好き", "furigana": "好[す]き", "en": "like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "嫌い", "furigana": "嫌[きら]い", "en": "dislike" },
      { "ja": "狩り", "furigana": "狩[か]り", "en": "hunting" }
    ]
  },
  {
    "kanji": "ダンスを踊るのが上手です",
    "kana": "ダンスをおどるのがじょうずです",
    "furigana": "ダンスを踊[おど]るのが上手[じょうず]です",
    "translation": "I'm good at dancing.",
    "distractors": ["I'm bad at dancing.", "I'm good at singing."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "ダンス", "furigana": "ダンス", "en": "dance" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "踊る", "furigana": "踊[おど]る", "en": "to dance" },
      { "ja": "の", "furigana": "の", "en": "nominalizer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "上手", "furigana": "上手[じょうず]", "en": "good at" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "下手", "furigana": "下手[へた]", "en": "bad at" },
      { "ja": "歌う", "furigana": "歌[うた]う", "en": "to sing" }
    ]
  },
  {
    "kanji": "歌うのが下手です",
    "kana": "うたうのがへたです",
    "furigana": "歌[うた]うのが下手[へた]です",
    "translation": "I'm bad at singing.",
    "distractors": ["I'm good at singing.", "I'm bad at dancing."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "歌う", "furigana": "歌[うた]う", "en": "to sing" },
      { "ja": "の", "furigana": "の", "en": "nominalizer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "下手", "furigana": "下手[へた]", "en": "bad at" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "上手", "furigana": "上手[じょうず]", "en": "good at" },
      { "ja": "踊る", "furigana": "踊[おど]る", "en": "to dance" }
    ]
  },
  {
    "kanji": "絵を描くことが楽しいです",
    "kana": "えをかくことがたのしいです",
    "furigana": "絵[え]を描[か]くことが楽[たの]しいです",
    "translation": "Drawing pictures is fun.",
    "distractors": ["Drawing pictures is boring.", "Taking photos is fun."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "絵", "furigana": "絵[え]", "en": "Picture" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "描く", "furigana": "描[か]く", "en": "to draw" },
      { "ja": "こと", "furigana": "こと", "en": "nominalizer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "楽しい", "furigana": "楽[たの]しい", "en": "fun" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "つまらない", "furigana": "つまらない", "en": "boring" },
      { "ja": "書く", "furigana": "書[か]く", "en": "to write" }
    ]
  },
  {
    "kanji": "犬の散歩を頼まれました",
    "kana": "いぬのさんぽをたのまれました",
    "furigana": "犬[いぬ]の散歩[さんぽ]を頼[たの]まれました",
    "translation": "I was asked to walk the dog.",
    "distractors": ["I was asked to feed the dog.", "I asked my friend to walk the dog."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "犬", "furigana": "犬[いぬ]", "en": "Dog" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "散歩", "furigana": "散歩[さんぽ]", "en": "Walk" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "頼まれました", "furigana": "頼[たの]まれました", "en": "was asked" },
      { "ja": "頼みました", "furigana": "頼[たの]みました", "en": "asked (someone)" },
      { "ja": "猫", "furigana": "猫[ねこ]", "en": "cat" }
    ]
  },
  {
    "kanji": "百科事典を引きました",
    "kana": "ひゃっかじてんをひきました",
    "furigana": "百科事典[ひゃっかじてん]を引[ひ]きました",
    "translation": "I looked up the encyclopedia.",
    "distractors": ["I looked up the dictionary.", "I bought an encyclopedia."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "百科事典", "furigana": "百科事典[ひゃっかじてん]", "en": "Encyclopedia" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "引きました", "furigana": "引[ひ]きました", "en": "looked up" },
      { "ja": "閉じました", "furigana": "閉[と]じました", "en": "closed" },
      { "ja": "辞書", "furigana": "辞書[じしょ]", "en": "dictionary" }
    ]
  },
  {
    "kanji": "交換してもらえますか",
    "kana": "こうかんしてもらえますか",
    "furigana": "交換[こうかん]してもらえますか",
    "translation": "Could you exchange it for me?",
    "distractors": ["Could you return it for me?", "Could you wrap it for me?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "交換して", "furigana": "交換[こうかん]して", "en": "exchange" },
      { "ja": "もらえます", "furigana": "もらえます", "en": "can receive" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "返品して", "furigana": "返品[へんぴん]して", "en": "return" },
      { "ja": "あげます", "furigana": "あげます", "en": "give" }
    ]
  },
  {
    "kanji": "頭が痛いです",
    "kana": "あたまがいたいです",
    "furigana": "頭[あたま]が痛[いた]いです",
    "translation": "I have a headache.",
    "distractors": ["I have a stomachache.", "My head doesn't hurt."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "頭", "furigana": "頭[あたま]", "en": "Head" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "痛い", "furigana": "痛[いた]い", "en": "painful" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "お腹", "furigana": "お腹[なか]", "en": "stomach" },
      { "ja": "かゆい", "furigana": "かゆい", "en": "itchy" }
    ]
  },
  {
    "kanji": "歯が痛いので歯医者に行きます",
    "kana": "はがいたいのではいしゃにいきます",
    "furigana": "歯[は]が痛[いた]いので歯医者[はいしゃ]に行[い]きます",
    "translation": "I have a toothache, so I'll go to the dentist.",
    "distractors": ["I have a headache, so I'll go to the dentist.", "I have a toothache, so I'll go to the hospital."],
    "pattern": "p6",
    "wordBank": [
      { "ja": "歯", "furigana": "歯[は]", "en": "Tooth" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "痛い", "furigana": "痛[いた]い", "en": "painful" },
      { "ja": "ので", "furigana": "ので", "en": "because" },
      { "ja": "歯医者", "furigana": "歯医者[はいしゃ]", "en": "Dentist" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "will go" },
      { "ja": "医者", "furigana": "医者[いしゃ]", "en": "doctor" },
      { "ja": "から", "furigana": "から", "en": "because" }
    ]
  },
  {
    "kanji": "熱があります",
    "kana": "ねつがあります",
    "furigana": "熱[ねつ]があります",
    "translation": "I have a fever.",
    "distractors": ["I don't have a fever.", "I have a cough."],
    "pattern": "p3",
    "wordBank": [
      { "ja": "熱", "furigana": "熱[ねつ]", "en": "fever" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "have" },
      { "ja": "ありません", "furigana": "ありません", "en": "don't have" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "咳が出ます",
    "kana": "せきがでます",
    "furigana": "咳[せき]が出[で]ます",
    "translation": "I have a cough.",
    "distractors": ["I have a fever.", "My cough has stopped."],
    "wordBank": [
      { "ja": "咳", "furigana": "咳[せき]", "en": "Cough" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "出ます", "furigana": "出[で]ます", "en": "comes out" },
      { "ja": "出ません", "furigana": "出[で]ません", "en": "doesn't come out" },
      { "ja": "鼻水", "furigana": "鼻水[はなみず]", "en": "runny nose" }
    ]
  },
  {
    "kanji": "くしゃみが止まりません",
    "kana": "くしゃみがとまりません",
    "furigana": "くしゃみが止[と]まりません",
    "translation": "My sneezing won't stop.",
    "distractors": ["My coughing won't stop.", "My sneezing has stopped."],
    "wordBank": [
      { "ja": "くしゃみ", "furigana": "くしゃみ", "en": "sneeze" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "止まりません", "furigana": "止[と]まりません", "en": "won't stop" },
      { "ja": "止まります", "furigana": "止[と]まります", "en": "stops" },
      { "ja": "咳", "furigana": "咳[せき]", "en": "cough" }
    ]
  },
  {
    "kanji": "気分が悪いです",
    "kana": "きぶんがわるいです",
    "furigana": "気分[きぶん]が悪[わる]いです",
    "translation": "I feel sick.",
    "distractors": ["I feel fine.", "I feel tired."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "気分", "furigana": "気分[きぶん]", "en": "feeling" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "悪い", "furigana": "悪[わる]い", "en": "bad" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "病院に行った方がいいです",
    "kana": "びょういんにいったほうがいいです",
    "furigana": "病院[びょういん]に行[い]った方[ほう]がいいです",
    "translation": "You should go to the hospital.",
    "distractors": ["You should stay home.", "You should go to the dentist."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "病院", "furigana": "病院[びょういん]", "en": "Hospital" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "行った", "furigana": "行[い]った", "en": "went" },
      { "ja": "方", "furigana": "方[ほう]", "en": "way" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "行かない", "furigana": "行[い]かない", "en": "don't go" },
      { "ja": "悪い", "furigana": "悪[わる]い", "en": "bad" }
    ]
  },
  {
    "kanji": "薬を飲みましたか",
    "kana": "くすりをのみましたか",
    "furigana": "薬[くすり]を飲[の]みましたか",
    "translation": "Did you take your medicine?",
    "distractors": ["Did you buy your medicine?", "Do you have medicine?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "薬", "furigana": "薬[くすり]", "en": "Medicine" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "飲みました", "furigana": "飲[の]みました", "en": "took" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "飲みませんでした", "furigana": "飲[の]みませんでした", "en": "didn't take" },
      { "ja": "食べました", "furigana": "食[た]べました", "en": "ate" }
    ]
  },
  {
    "kanji": "安静にしてください",
    "kana": "あんせいにしてください",
    "furigana": "安静[あんせい]にしてください",
    "translation": "Please rest.",
    "distractors": ["Please work.", "Please eat."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "安静", "furigana": "安静[あんせい]", "en": "Rest" },
      { "ja": "に", "furigana": "に", "en": "state particle" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "運動", "furigana": "運動[うんどう]", "en": "exercise" },
      { "ja": "しないで", "furigana": "しないで", "en": "don't do" }
    ]
  },
  {
    "kanji": "目が疲れました",
    "kana": "めがつかれました",
    "furigana": "目[め]が疲[つか]れました",
    "translation": "My eyes are tired.",
    "distractors": ["My eyes are fine.", "My legs are tired."],
    "wordBank": [
      { "ja": "目", "furigana": "目[め]", "en": "Eyes" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "疲れました", "furigana": "疲[つか]れました", "en": "was tired" },
      { "ja": "元気になりました", "furigana": "元気[げんき]になりました", "en": "became energetic" },
      { "ja": "耳", "furigana": "耳[みみ]", "en": "ears" }
    ]
  },
  {
    "kanji": "足を捻挫しました",
    "kana": "あしをねんざしました",
    "furigana": "足[あし]を捻挫[ねんざ]しました",
    "translation": "I sprained my ankle.",
    "distractors": ["I broke my leg.", "I sprained my wrist."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "足", "furigana": "足[あし]", "en": "Leg/Foot" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "捻挫しました", "furigana": "捻挫[ねんざ]しました", "en": "sprained" },
      { "ja": "治しました", "furigana": "治[なお]しました", "en": "healed" },
      { "ja": "腕", "furigana": "腕[うで]", "en": "arm" }
    ]
  },
  {
    "kanji": "救急車を呼んでください",
    "kana": "きゅうきゅうしゃをよんでください",
    "furigana": "救急車[きゅうきゅうしゃ]を呼[よ]んでください",
    "translation": "Please call an ambulance.",
    "distractors": ["Please call the police.", "Please call a taxi."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "救急車", "furigana": "救急車[きゅうきゅうしゃ]", "en": "Ambulance" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "呼んで", "furigana": "呼[よ]んで", "en": "call" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "警察", "furigana": "警察[けいさつ]", "en": "police" },
      { "ja": "呼ばないで", "furigana": "呼[よ]ばないで", "en": "don't call" }
    ]
  },
  {
    "kanji": "事故に遭いました",
    "kana": "じこにあいました",
    "furigana": "事故[じこ]に遭[あ]いました",
    "translation": "I had an accident.",
    "distractors": ["I avoided an accident.", "My friend had an accident."],
    "wordBank": [
      { "ja": "事故", "furigana": "事故[じこ]", "en": "Accident" },
      { "ja": "に", "furigana": "に", "en": "in (event)" },
      { "ja": "遭いました", "furigana": "遭[あ]いました", "en": "had (an accident)" },
      { "ja": "避けました", "furigana": "避[さ]けました", "en": "avoided" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "保険証は持っていますか",
    "kana": "ほけんしょうはもっていますか",
    "furigana": "保険証[ほけんしょう]は持[も]っていますか",
    "translation": "Do you have your insurance card?",
    "distractors": ["Do you have your point card?", "Do you need your insurance card?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "保険証", "furigana": "保険証[ほけんしょう]", "en": "Insurance card" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "持っています", "furigana": "持[も]っています", "en": "have" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "免許証", "furigana": "免許証[めんきょしょう]", "en": "driver's license" },
      { "ja": "持っていません", "furigana": "持[も]っていません", "en": "don't have" }
    ]
  },
  {
    "kanji": "診察を受けました",
    "kana": "しんさつをうけました",
    "furigana": "診察[しんさつ]を受[う]けました",
    "translation": "I received a medical examination.",
    "distractors": ["I received surgery.", "I received medicine."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "診察", "furigana": "診察[しんさつ]", "en": "Medical examination" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "受けました", "furigana": "受[う]けました", "en": "received" },
      { "ja": "しました", "furigana": "しました", "en": "did" },
      { "ja": "治療", "furigana": "治療[ちりょう]", "en": "treatment" }
    ]
  },
  {
    "kanji": "手術が必要です",
    "kana": "しゅじゅつがひつようです",
    "furigana": "手術[しゅじゅつ]が必要[ひつよう]です",
    "translation": "Surgery is necessary.",
    "distractors": ["Surgery is not necessary.", "Rest is necessary."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "手術", "furigana": "手術[しゅじゅつ]", "en": "Surgery" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "必要", "furigana": "必要[ひつよう]", "en": "Necessary" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "不要", "furigana": "不要[ふよう]", "en": "unnecessary" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "注射が怖いです",
    "kana": "ちゅうしゃがこわいです",
    "furigana": "注射[ちゅうしゃ]が怖[こわ]いです",
    "translation": "I'm afraid of injections.",
    "distractors": ["I'm not afraid of injections.", "I'm afraid of surgery."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "注射", "furigana": "注射[ちゅうしゃ]", "en": "Injection" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "怖い", "furigana": "怖[こわ]い", "en": "scary" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "嬉しい", "furigana": "嬉[うれ]しい", "en": "happy" },
      { "ja": "薬", "furigana": "薬[くすり]", "en": "medicine" }
    ]
  },
  {
    "kanji": "視力が悪くなりました",
    "kana": "しりょくがわるくなりました",
    "furigana": "視力[しりょく]が悪[わる]くなりました",
    "translation": "My eyesight has gotten worse.",
    "distractors": ["My eyesight has gotten better.", "My hearing has gotten worse."],
    "wordBank": [
      { "ja": "視力", "furigana": "視力[しりょく]", "en": "Eyesight" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "悪くなりました", "furigana": "悪[わる]くなりました", "en": "has gotten worse" },
      { "ja": "よくなりました", "furigana": "よくなりました", "en": "has gotten better" },
      { "ja": "聴力", "furigana": "聴力[ちょうりょく]", "en": "hearing" }
    ]
  },
  {
    "kanji": "健康のために運動します",
    "kana": "けんこうのためにうんどうします",
    "furigana": "健康[けんこう]のために運動[うんどう]します",
    "translation": "I exercise for my health.",
    "distractors": ["I exercise for fun.", "I don't exercise for my health."],
    "wordBank": [
      { "ja": "健康", "furigana": "健康[けんこう]", "en": "Health" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "ため", "furigana": "ため", "en": "for" },
      { "ja": "に", "furigana": "に", "en": "for (purpose)" },
      { "ja": "運動します", "furigana": "運動[うんどう]します", "en": "exercise" },
      { "ja": "病気", "furigana": "病気[びょうき]", "en": "illness" },
      { "ja": "運動しません", "furigana": "運動[うんどう]しません", "en": "don't exercise" }
    ]
  },
  {
    "kanji": "よく寝ることが大切です",
    "kana": "よくねることがたいせつです",
    "furigana": "よく寝[ね]ることが大切[たいせつ]です",
    "translation": "Getting enough sleep is important.",
    "distractors": ["Getting enough exercise is important.", "Getting enough sleep is not important."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "よく", "furigana": "よく", "en": "well" },
      { "ja": "寝る", "furigana": "寝[ね]る", "en": "to sleep" },
      { "ja": "こと", "furigana": "こと", "en": "nominalizer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "大切", "furigana": "大切[たいせつ]", "en": "Important" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "起きる", "furigana": "起[お]きる", "en": "to wake up" },
      { "ja": "大切じゃない", "furigana": "大切[たいせつ]じゃない", "en": "not important" }
    ]
  },
  {
    "kanji": "私の家は駅から近いです",
    "kana": "わたしのいえはえきからちかいです",
    "furigana": "私[わたし]の家[いえ]は駅[えき]から近[ちか]いです",
    "translation": "My house is close to the station.",
    "distractors": ["My house is far from the station.", "My school is close to the station."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "My" },
      { "ja": "の", "furigana": "の", "en": "possessive" },
      { "ja": "家", "furigana": "家[いえ]", "en": "house" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "駅", "furigana": "駅[えき]", "en": "Station" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "近い", "furigana": "近[ちか]い", "en": "close" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "遠い", "furigana": "遠[とお]い", "en": "far" },
      { "ja": "まで", "furigana": "まで", "en": "to" }
    ]
  },
  {
    "kanji": "リビングにソファがあります",
    "kana": "リビングにソファがあります",
    "furigana": "リビングにソファがあります",
    "translation": "There is a sofa in the living room.",
    "distractors": ["There is a table in the living room.", "There is a sofa in the bedroom."],
    "pattern": "p3",
    "wordBank": [
      { "ja": "リビング", "furigana": "リビング", "en": "Living room" },
      { "ja": "に", "furigana": "に", "en": "in" },
      { "ja": "ソファ", "furigana": "ソファ", "en": "Sofa" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "テーブル", "furigana": "テーブル", "en": "table" },
      { "ja": "います", "furigana": "います", "en": "there is" }
    ]
  },
  {
    "kanji": "寝室は二階です",
    "kana": "しんしつはにかいです",
    "furigana": "寝室[しんしつ]は二階[にかい]です",
    "translation": "The bedroom is on the second floor.",
    "distractors": ["The bedroom is on the first floor.", "The kitchen is on the second floor."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "寝室", "furigana": "寝室[しんしつ]", "en": "Bedroom" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "二階", "furigana": "二階[にかい]", "en": "Second floor" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "一階", "furigana": "一階[いっかい]", "en": "first floor" },
      { "ja": "キッチン", "furigana": "キッチン", "en": "kitchen" }
    ]
  },
  {
    "kanji": "キッチンは狭いですが綺麗です",
    "kana": "キッチンはせまいですがきれいです",
    "furigana": "キッチンは狭[せま]いですが綺麗[きれい]です",
    "translation": "The kitchen is small but clean.",
    "distractors": ["The kitchen is small and dirty.", "The kitchen is big but clean."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "キッチン", "furigana": "キッチン", "en": "Kitchen" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "狭い", "furigana": "狭[せま]い", "en": "small" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "綺麗", "furigana": "綺麗[きれい]", "en": "Clean" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "広い", "furigana": "広[ひろ]い", "en": "spacious" },
      { "ja": "汚い", "furigana": "汚[きたな]い", "en": "dirty" }
    ]
  },
  {
    "kanji": "風呂に入ります",
    "kana": "ふろにはいります",
    "furigana": "風呂[ふろ]に入[はい]ります",
    "translation": "I take a bath.",
    "distractors": ["I take a shower.", "I don't take a bath."],
    "wordBank": [
      { "ja": "風呂", "furigana": "風呂[ふろ]", "en": "Bath" },
      { "ja": "に", "furigana": "に", "en": "into" },
      { "ja": "入ります", "furigana": "入[はい]ります", "en": "enter / take (a bath)" },
      { "ja": "出ます", "furigana": "出[で]ます", "en": "exit" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "洗面所で手を洗います",
    "kana": "せんめんじょでてをあらいます",
    "furigana": "洗面所[せんめんじょ]で手[て]を洗[あら]います",
    "translation": "I wash my hands at the washroom sink.",
    "distractors": ["I wash my hands in the kitchen.", "I wash my face at the washroom sink."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "洗面所", "furigana": "洗面所[せんめんじょ]", "en": "washroom" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "手", "furigana": "手[て]", "en": "hand(s)" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "洗います", "furigana": "洗[あら]います", "en": "wash" },
      { "ja": "足", "furigana": "足[あし]", "en": "foot" },
      { "ja": "拭きます", "furigana": "拭[ふ]きます", "en": "wipe" }
    ]
  },
  {
    "kanji": "庭に木を植えました",
    "kana": "にわにきをうえました",
    "furigana": "庭[にわ]に木[き]を植[う]えました",
    "translation": "I planted a tree in the garden.",
    "distractors": ["I planted flowers in the garden.", "I cut down a tree in the garden."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "庭", "furigana": "庭[にわ]", "en": "garden" },
      { "ja": "に", "furigana": "に", "en": "in" },
      { "ja": "木", "furigana": "木[き]", "en": "Tree" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "植えました", "furigana": "植[う]えました", "en": "planted" },
      { "ja": "切りました", "furigana": "切[き]りました", "en": "cut" },
      { "ja": "花", "furigana": "花[はな]", "en": "flower" }
    ]
  },
  {
    "kanji": "窓を開けて空気を入れます",
    "kana": "まどをあけてくうきをいれます",
    "furigana": "窓[まど]を開[あ]けて空気[くうき]を入[い]れます",
    "translation": "I open the window to let in air.",
    "distractors": ["I close the window to keep out the air.", "I open the door to let in air."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "窓", "furigana": "窓[まど]", "en": "Window" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "開けて", "furigana": "開[あ]けて", "en": "open" },
      { "ja": "空気", "furigana": "空気[くうき]", "en": "air" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "入れます", "furigana": "入[い]れます", "en": "to let in" },
      { "ja": "閉めて", "furigana": "閉[し]めて", "en": "close" },
      { "ja": "出します", "furigana": "出[だ]します", "en": "let out" }
    ]
  },
  {
    "kanji": "カーテンを閉めます",
    "kana": "カーテンをしめます",
    "furigana": "カーテンを閉[し]めます",
    "translation": "I close the curtains.",
    "distractors": ["I open the curtains.", "I close the window."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "カーテン", "furigana": "カーテン", "en": "Curtain" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "閉めます", "furigana": "閉[し]めます", "en": "close" },
      { "ja": "開けます", "furigana": "開[あ]けます", "en": "open" },
      { "ja": "窓", "furigana": "窓[まど]", "en": "window" }
    ]
  },
  {
    "kanji": "電気を消してください",
    "kana": "でんきをけしてください",
    "furigana": "電気[でんき]を消[け]してください",
    "translation": "Please turn off the lights.",
    "distractors": ["Please turn on the lights.", "Please turn off the TV."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "電気", "furigana": "電気[でんき]", "en": "lights" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "消して", "furigana": "消[け]して", "en": "turn off" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "つけて", "furigana": "つけて", "en": "turn on" },
      { "ja": "水", "furigana": "水[みず]", "en": "water" }
    ]
  },
  {
    "kanji": "冷蔵庫に牛乳がありません",
    "kana": "れいぞうこにぎゅうにゅうがありません",
    "furigana": "冷蔵庫[れいぞうこ]に牛乳[ぎゅうにゅう]がありません",
    "translation": "There's no milk in the fridge.",
    "distractors": ["There's no juice in the fridge.", "There's milk in the fridge."],
    "wordBank": [
      { "ja": "冷蔵庫", "furigana": "冷蔵庫[れいぞうこ]", "en": "Refrigerator" },
      { "ja": "に", "furigana": "に", "en": "in" },
      { "ja": "牛乳", "furigana": "牛乳[ぎゅうにゅう]", "en": "Milk" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ありません", "furigana": "ありません", "en": "there is no" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "ジュース", "furigana": "ジュース", "en": "juice" }
    ]
  },
  {
    "kanji": "電子レンジで温めます",
    "kana": "でんしレンジであたためます",
    "furigana": "電子[でんし]レンジで温[あたた]めます",
    "translation": "I heat it in the microwave.",
    "distractors": ["I heat it in a pot.", "I cool it in the fridge."],
    "wordBank": [
      { "ja": "電子レンジ", "furigana": "電子[でんし]レンジ", "en": "Microwave" },
      { "ja": "で", "furigana": "で", "en": "in (a microwave)" },
      { "ja": "温めます", "furigana": "温[あたた]めます", "en": "to heat" },
      { "ja": "冷やします", "furigana": "冷[ひ]やします", "en": "to cool" },
      { "ja": "に", "furigana": "に", "en": "in" }
    ]
  },
  {
    "kanji": "掃除機をかけてください",
    "kana": "そうじきをかけてください",
    "furigana": "掃除機[そうじき]をかけてください",
    "translation": "Please vacuum.",
    "distractors": ["Please do the washing.", "Please clean the windows."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "掃除機", "furigana": "掃除機[そうじき]", "en": "Vacuum cleaner" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "かけて", "furigana": "かけて", "en": "to apply/put on" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "洗濯機", "furigana": "洗濯機[せんたくき]", "en": "washing machine" },
      { "ja": "かけないで", "furigana": "かけないで", "en": "don't do" }
    ]
  },
  {
    "kanji": "洗濯機を回します",
    "kana": "せんたくきをまわします",
    "furigana": "洗濯機[せんたくき]を回[まわ]します",
    "translation": "I run the washing machine.",
    "distractors": ["I run the dishwasher.", "I stop the washing machine."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "洗濯機", "furigana": "洗濯機[せんたくき]", "en": "Washing machine" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "回します", "furigana": "回[まわ]します", "en": "to run (a machine)" },
      { "ja": "止めます", "furigana": "止[と]めます", "en": "to stop" },
      { "ja": "掃除機", "furigana": "掃除機[そうじき]", "en": "vacuum cleaner" }
    ]
  },
  {
    "kanji": "ゴミを出してください",
    "kana": "ゴミをだしてください",
    "furigana": "ゴミを出[だ]してください",
    "translation": "Please take out the trash.",
    "distractors": ["Please bring in the trash.", "Please take out the laundry."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "ゴミ", "furigana": "ゴミ", "en": "Trash" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "出して", "furigana": "出[だ]して", "en": "take out" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "入れないで", "furigana": "入[い]れないで", "en": "don't put in" },
      { "ja": "洗濯物", "furigana": "洗濯物[せんたくもの]", "en": "laundry" }
    ]
  },
  {
    "kanji": "ベランダに洗濯物を干します",
    "kana": "ベランダにせんたくものをほします",
    "furigana": "ベランダに洗濯物[せんたくもの]を干[ほ]します",
    "translation": "I hang the laundry on the balcony.",
    "distractors": ["I hang the laundry in the garden.", "I bring in the laundry from the balcony."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "ベランダ", "furigana": "ベランダ", "en": "Balcony" },
      { "ja": "に", "furigana": "に", "en": "on" },
      { "ja": "洗濯物", "furigana": "洗濯物[せんたくもの]", "en": "Laundry" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "干します", "furigana": "干[ほ]します", "en": "hang out to dry" },
      { "ja": "取り込みます", "furigana": "取[と]り込[こ]みます", "en": "take in" },
      { "ja": "部屋", "furigana": "部屋[へや]", "en": "room" }
    ]
  },
  {
    "kanji": "鍵をかけ忘れました",
    "kana": "かぎをかけわすれました",
    "furigana": "鍵[かぎ]をかけ忘[わす]れました",
    "translation": "I forgot to lock.",
    "distractors": ["I forgot my key.", "I locked the door."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "鍵", "furigana": "鍵[かぎ]", "en": "lock" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "かけ忘れました", "furigana": "かけ忘[わす]れました", "en": "forgot to do" },
      { "ja": "かけました", "furigana": "かけました", "en": "locked" },
      { "ja": "窓", "furigana": "窓[まど]", "en": "window" }
    ]
  },
  {
    "kanji": "住所を書いてください",
    "kana": "じゅうしょをかいてください",
    "furigana": "住所[じゅうしょ]を書[か]いてください",
    "translation": "Please write your address.",
    "distractors": ["Please write your name.", "Please read the address."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "住所", "furigana": "住所[じゅうしょ]", "en": "Address" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "書いて", "furigana": "書[か]いて", "en": "write" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "名前", "furigana": "名前[なまえ]", "en": "name" },
      { "ja": "消して", "furigana": "消[け]して", "en": "erase" }
    ]
  },
  {
    "kanji": "階段を上ります",
    "kana": "かいだんをのぼります",
    "furigana": "階段[かいだん]を上[のぼ]ります",
    "translation": "Go up the stairs.",
    "distractors": ["Go down the stairs.", "Take the elevator."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "階段", "furigana": "階段[かいだん]", "en": "Stairs" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "上ります", "furigana": "上[のぼ]ります", "en": "go up" },
      { "ja": "下ります", "furigana": "下[お]ります", "en": "go down" },
      { "ja": "に", "furigana": "に", "en": "at" }
    ]
  },
  {
    "kanji": "エアコンをつけっぱなしにしないでください",
    "kana": "エアコンをつけっぱなしにしないでください",
    "furigana": "エアコンをつけっぱなしにしないでください",
    "translation": "Please don't leave the AC on.",
    "distractors": ["Please don't leave the TV on.", "Please turn the AC on."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "エアコン", "furigana": "エアコン", "en": "air conditioner" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "つけっぱなし", "furigana": "つけっぱなし", "en": "left on" },
      { "ja": "に", "furigana": "に", "en": "state particle" },
      { "ja": "しないで", "furigana": "しないで", "en": "don't (do)" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "消しっぱなし", "furigana": "消[け]しっぱなし", "en": "left off" },
      { "ja": "して", "furigana": "して", "en": "do" }
    ]
  },
  {
    "kanji": "会社に遅刻しました",
    "kana": "かいしゃにちこくしました",
    "furigana": "会社[かいしゃ]に遅刻[ちこく]しました",
    "translation": "I was late for work.",
    "distractors": ["I was late for school.", "I arrived at work early."],
    "wordBank": [
      { "ja": "会社", "furigana": "会社[かいしゃ]", "en": "work" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "遅刻しました", "furigana": "遅刻[ちこく]しました", "en": "was late" },
      { "ja": "間に合いました", "furigana": "間[ま]に合[あ]いました", "en": "was in time" },
      { "ja": "学校", "furigana": "学校[がっこう]", "en": "school" }
    ]
  },
  {
    "kanji": "残業をしなければなりません",
    "kana": "ざんぎょうをしなければなりません",
    "furigana": "残業[ざんぎょう]をしなければなりません",
    "translation": "I have to work overtime.",
    "distractors": ["I don't have to work overtime.", "I have to finish early."],
    "wordBank": [
      { "ja": "残業", "furigana": "残業[ざんぎょう]", "en": "Overtime work" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "しなければなりません", "furigana": "しなければなりません", "en": "must do" },
      { "ja": "してはいけません", "furigana": "してはいけません", "en": "must not do" },
      { "ja": "早退", "furigana": "早退[そうたい]", "en": "leaving early" }
    ]
  },
  {
    "kanji": "会議は何時に終わりますか",
    "kana": "かいぎはなんじにおわりますか",
    "furigana": "会議[かいぎ]は何時[なんじ]に終[お]わりますか",
    "translation": "What time does the meeting end?",
    "distractors": ["What time does the meeting start?", "Where is the meeting?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "会議", "furigana": "会議[かいぎ]", "en": "Meeting" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "何時", "furigana": "何時[なんじ]", "en": "What time" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "終わります", "furigana": "終[お]わります", "en": "ends" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "始まります", "furigana": "始[はじ]まります", "en": "starts" },
      { "ja": "どこ", "furigana": "どこ", "en": "where" }
    ]
  },
  {
    "kanji": "部長に報告します",
    "kana": "ぶちょうにほうこくします",
    "furigana": "部長[ぶちょう]に報告[ほうこく]します",
    "translation": "I report to the department manager.",
    "distractors": ["The department manager reports to me.", "I report to the section chief."],
    "wordBank": [
      { "ja": "部長", "furigana": "部長[ぶちょう]", "en": "Department manager" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "報告します", "furigana": "報告[ほうこく]します", "en": "to report" },
      { "ja": "課長", "furigana": "課長[かちょう]", "en": "section chief" },
      { "ja": "から", "furigana": "から", "en": "from" }
    ]
  },
  {
    "kanji": "メールを送りました",
    "kana": "メールをおくりました",
    "furigana": "メールを送[おく]りました",
    "translation": "I sent an email.",
    "distractors": ["I received an email.", "I sent a letter."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "メール", "furigana": "メール", "en": "Email" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "送りました", "furigana": "送[おく]りました", "en": "sent" },
      { "ja": "受け取りました", "furigana": "受[う]け取[と]りました", "en": "received" },
      { "ja": "手紙", "furigana": "手紙[てがみ]", "en": "letter" }
    ]
  },
  {
    "kanji": "資料を準備してください",
    "kana": "しりょうをじゅんびしてください",
    "furigana": "資料[しりょう]を準備[じゅんび]してください",
    "translation": "Please prepare the documents.",
    "distractors": ["Please read the documents.", "Please throw away the documents."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "資料", "furigana": "資料[しりょう]", "en": "Documents" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "準備して", "furigana": "準備[じゅんび]して", "en": "prepare" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "片付けて", "furigana": "片付[かたづ]けて", "en": "tidy up" },
      { "ja": "準備しないで", "furigana": "準備[じゅんび]しないで", "en": "don't prepare" }
    ]
  },
  {
    "kanji": "コピー機が故障しました",
    "kana": "コピーきがこしょうしました",
    "furigana": "コピー機[き]が故障[こしょう]しました",
    "translation": "The copier broke down.",
    "distractors": ["The copier is working.", "The printer broke down."],
    "wordBank": [
      { "ja": "コピー機", "furigana": "コピー機[き]", "en": "Copier" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "故障しました", "furigana": "故障[こしょう]しました", "en": "broke down" },
      { "ja": "直りました", "furigana": "直[なお]りました", "en": "was fixed" },
      { "ja": "プリンター", "furigana": "プリンター", "en": "printer" }
    ]
  },
  {
    "kanji": "休暇を取りたいです",
    "kana": "きゅうかをとりたいです",
    "furigana": "休暇[きゅうか]を取[と]りたいです",
    "translation": "I want to take a vacation.",
    "distractors": ["I want to cancel my vacation.", "I want to work overtime."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "休暇", "furigana": "休暇[きゅうか]", "en": "Vacation" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "取りたい", "furigana": "取[と]りたい", "en": "want to take" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "仕事", "furigana": "仕事[しごと]", "en": "work" },
      { "ja": "取りたくない", "furigana": "取[と]りたくない", "en": "don't want to take" }
    ]
  },
  {
    "kanji": "授業を欠席します",
    "kana": "じゅぎょうをけっせきします",
    "furigana": "授業[じゅぎょう]を欠席[けっせき]します",
    "translation": "I will be absent from class.",
    "distractors": ["I will attend class.", "I will be late for class."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "授業", "furigana": "授業[じゅぎょう]", "en": "Class" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "欠席します", "furigana": "欠席[けっせき]します", "en": "will be absent" },
      { "ja": "出席します", "furigana": "出席[しゅっせき]します", "en": "will attend" },
      { "ja": "会議", "furigana": "会議[かいぎ]", "en": "meeting" }
    ]
  },
  {
    "kanji": "宿題を忘れました",
    "kana": "しゅくだいをわすれました",
    "furigana": "宿題[しゅくだい]を忘[わす]れました",
    "translation": "I forgot my homework.",
    "distractors": ["I did my homework.", "I forgot my textbook."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "宿題", "furigana": "宿題[しゅくだい]", "en": "Homework" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "忘れました", "furigana": "忘[わす]れました", "en": "forgot" },
      { "ja": "覚えていました", "furigana": "覚[おぼ]えていました", "en": "remembered" },
      { "ja": "教科書", "furigana": "教科書[きょうかしょ]", "en": "textbook" }
    ]
  },
  {
    "kanji": "試験に合格しました",
    "kana": "しけんにごうかくしました",
    "furigana": "試験[しけん]に合格[ごうかく]しました",
    "translation": "I passed the exam.",
    "distractors": ["I failed the exam.", "I passed the interview."],
    "wordBank": [
      { "ja": "試験", "furigana": "試験[しけん]", "en": "Exam" },
      { "ja": "に", "furigana": "に", "en": "particle marking the target" },
      { "ja": "合格しました", "furigana": "合格[ごうかく]しました", "en": "passed" },
      { "ja": "不合格でした", "furigana": "不合格[ふごうかく]でした", "en": "failed" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "課題を提出します",
    "kana": "かだいをていしゅつします",
    "furigana": "課題[かだい]を提出[ていしゅつ]します",
    "translation": "I will submit the assignment.",
    "distractors": ["I will not submit the assignment.", "I submitted the assignment yesterday."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "課題", "furigana": "課題[かだい]", "en": "Assignment" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "提出します", "furigana": "提出[ていしゅつ]します", "en": "will submit" },
      { "ja": "受け取ります", "furigana": "受[う]け取[と]ります", "en": "will receive" },
      { "ja": "レポート", "furigana": "レポート", "en": "report" }
    ]
  },
  {
    "kanji": "先生に質問します",
    "kana": "せんせいにしつもんします",
    "furigana": "先生[せんせい]に質問[しつもん]します",
    "translation": "I ask the teacher a question.",
    "distractors": ["The teacher asks me a question.", "I answer the teacher's question."],
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "Teacher" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "質問します", "furigana": "質問[しつもん]します", "en": "ask a question" },
      { "ja": "答えます", "furigana": "答[こた]えます", "en": "answer" },
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" }
    ]
  },
  {
    "kanji": "教科書を開いてください",
    "kana": "きょうかしょをひらいてください",
    "furigana": "教科書[きょうかしょ]を開[ひら]いてください",
    "translation": "Please open your textbook.",
    "distractors": ["Please close your textbook.", "Please open your notebook."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "教科書", "furigana": "教科書[きょうかしょ]", "en": "Textbook" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "開いて", "furigana": "開[ひら]いて", "en": "open" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "閉じて", "furigana": "閉[と]じて", "en": "close" },
      { "ja": "ノート", "furigana": "ノート", "en": "notebook" }
    ]
  },
  {
    "kanji": "ノートを取っています",
    "kana": "ノートをとっています",
    "furigana": "ノートを取[と]っています",
    "translation": "I am taking notes.",
    "distractors": ["I am not taking notes.", "I am reading my notes."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "ノート", "furigana": "ノート", "en": "Notes" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "取っています", "furigana": "取[と]っています", "en": "am taking" },
      { "ja": "捨てています", "furigana": "捨[す]てています", "en": "am throwing away" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "発音が難しいです",
    "kana": "はつおんがむずかしいです",
    "furigana": "発音[はつおん]が難[むずか]しいです",
    "translation": "Pronunciation is difficult.",
    "distractors": ["Pronunciation is easy.", "Grammar is difficult."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "発音", "furigana": "発音[はつおん]", "en": "Pronunciation" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "難しい", "furigana": "難[むずか]しい", "en": "difficult" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "簡単", "furigana": "簡単[かんたん]", "en": "easy" },
      { "ja": "文法", "furigana": "文法[ぶんぽう]", "en": "grammar" }
    ]
  },
  {
    "kanji": "もう一度言ってください",
    "kana": "もういちどいってください",
    "furigana": "もう一度[いちど]言[い]ってください",
    "translation": "Please say it one more time.",
    "distractors": ["Please don't say it again.", "Please write it down."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "もう", "furigana": "もう", "en": "one more" },
      { "ja": "一度", "furigana": "一度[いちど]", "en": "one time" },
      { "ja": "言って", "furigana": "言[い]って", "en": "say" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "二度", "furigana": "二度[にど]", "en": "two times" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "listen" }
    ]
  },
  {
    "kanji": "ゆっくり話してください",
    "kana": "ゆっくりはなしてください",
    "furigana": "ゆっくり話[はな]してください",
    "translation": "Please speak slowly.",
    "distractors": ["Please speak quickly.", "Please speak louder."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "ゆっくり", "furigana": "ゆっくり", "en": "slowly" },
      { "ja": "話して", "furigana": "話[はな]して", "en": "speak" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "quickly" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "listen" }
    ]
  },
  {
    "kanji": "ペンを貸してもらえますか",
    "kana": "ペンをかしてもらえますか",
    "furigana": "ペンを貸[か]してもらえますか",
    "translation": "Could you lend me a pen?",
    "distractors": ["Could you lend me a book?", "Could you give me a pen?"],
    "pattern": "p10",
    "wordBank": [
      { "ja": "ペン", "furigana": "ペン", "en": "Pen" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "貸して", "furigana": "貸[か]して", "en": "lend" },
      { "ja": "もらえます", "furigana": "もらえます", "en": "can receive" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "借りて", "furigana": "借[か]りて", "en": "borrow" },
      { "ja": "鉛筆", "furigana": "鉛筆[えんぴつ]", "en": "pencil" }
    ]
  },
  {
    "kanji": "手伝っていただけませんか",
    "kana": "てつだっていただけませんか",
    "furigana": "手伝[てつだ]っていただけませんか",
    "translation": "Could you please help me?",
    "distractors": ["Could you please wait?", "Could you please explain?"],
    "pattern": "p24",
    "wordBank": [
      { "ja": "手伝って", "furigana": "手伝[てつだ]って", "en": "help" },
      { "ja": "いただけません", "furigana": "いただけません", "en": "could you please" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "断って", "furigana": "断[ことわ]って", "en": "refuse" },
      { "ja": "あげます", "furigana": "あげます", "en": "give" }
    ]
  },
  {
    "kanji": "もし時間があれば行きます",
    "kana": "もしじかんがあればいきます",
    "furigana": "もし時間[じかん]があれば行[い]きます",
    "translation": "If I have time, I'll go.",
    "distractors": ["If I have time, I won't go.", "If I have money, I'll go."],
    "wordBank": [
      { "ja": "もし", "furigana": "もし", "en": "if" },
      { "ja": "時間", "furigana": "時間[じかん]", "en": "time" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あれば", "furigana": "あれば", "en": "if there is" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "will go" },
      { "ja": "なければ", "furigana": "なければ", "en": "if there is not" },
      { "ja": "来ません", "furigana": "来[き]ません", "en": "will not come" }
    ]
  },
  {
    "kanji": "雨が降ったら試合は中止です",
    "kana": "あめがふったらしあいはちゅうしです",
    "furigana": "雨[あめ]が降[ふ]ったら試合[しあい]は中止[ちゅうし]です",
    "translation": "If it rains, the match is canceled.",
    "distractors": ["If it rains, the match will go ahead.", "If it snows, the match is canceled."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降ったら", "furigana": "降[ふ]ったら", "en": "if it rains" },
      { "ja": "試合", "furigana": "試合[しあい]", "en": "match" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "中止", "furigana": "中止[ちゅうし]", "en": "Cancellation" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "降らなかったら", "furigana": "降[ふ]らなかったら", "en": "if it doesn't rain" },
      { "ja": "開催", "furigana": "開催[かいさい]", "en": "holding" }
    ]
  },
  {
    "kanji": "勉強すれば成績が上がります",
    "kana": "べんきょうすればせいせきがあがります",
    "furigana": "勉強[べんきょう]すれば成績[せいせき]が上[あ]がります",
    "translation": "If you study, your grades will improve.",
    "distractors": ["If you study, your grades will not improve.", "If you exercise, your health will improve."],
    "wordBank": [
      { "ja": "勉強すれば", "furigana": "勉強[べんきょう]すれば", "en": "If you study" },
      { "ja": "成績", "furigana": "成績[せいせき]", "en": "grades" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "上がります", "furigana": "上[あ]がります", "en": "will improve" },
      { "ja": "下がります", "furigana": "下[さ]がります", "en": "will drop" },
      { "ja": "勉強しなければ", "furigana": "勉強[べんきょう]しなければ", "en": "if you don't study" }
    ]
  },
  {
    "kanji": "彼はまるでプロのように歌います",
    "kana": "かれはまるでプロのようにうたいます",
    "furigana": "彼[かれ]はまるでプロのように歌[うた]います",
    "translation": "He sings just like a pro.",
    "distractors": ["He sings just like a beginner.", "She sings just like a pro."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "He" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "まるで", "furigana": "まるで", "en": "just like" },
      { "ja": "プロ", "furigana": "プロ", "en": "pro" },
      { "ja": "の", "furigana": "の", "en": "possessive particle" },
      { "ja": "よう", "furigana": "よう", "en": "appearance / manner" },
      { "ja": "に", "furigana": "に", "en": "adverbial particle" },
      { "ja": "歌います", "furigana": "歌[うた]います", "en": "sings" },
      { "ja": "素人", "furigana": "素人[しろうと]", "en": "amateur" },
      { "ja": "踊ります", "furigana": "踊[おど]ります", "en": "dances" }
    ]
  },
  {
    "kanji": "この本を読みなさい",
    "kana": "このほんをよみなさい",
    "furigana": "この本[ほん]を読[よ]みなさい",
    "translation": "Read this book!",
    "distractors": ["Don't read this book.", "Read that book."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "This" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "読みなさい", "furigana": "読[よ]みなさい", "en": "Read (imperative)" },
      { "ja": "書きなさい", "furigana": "書[か]きなさい", "en": "write" },
      { "ja": "読むな", "furigana": "読[よ]むな", "en": "don't read" }
    ]
  },
  {
    "kanji": "行くなと言われました",
    "kana": "いくなといわれました",
    "furigana": "行[い]くなと言[い]われました",
    "translation": "I was told not to go.",
    "distractors": ["I was told to go.", "I told him not to go."],
    "wordBank": [
      { "ja": "行くな", "furigana": "行[い]くな", "en": "Don't go" },
      { "ja": "と", "furigana": "と", "en": "quotation particle" },
      { "ja": "言われました", "furigana": "言[い]われました", "en": "was told" },
      { "ja": "行け", "furigana": "行[い]け", "en": "Go" },
      { "ja": "言いました", "furigana": "言[い]いました", "en": "said" }
    ]
  },
  {
    "kanji": "待たないで先に行ってください",
    "kana": "またないでさきにいってください",
    "furigana": "待[ま]たないで先[さき]に行[い]ってください",
    "translation": "Please go ahead without waiting.",
    "distractors": ["Please wait for me.", "Please don't go ahead."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "待たないで", "furigana": "待[ま]たないで", "en": "without waiting" },
      { "ja": "先", "furigana": "先[さき]", "en": "ahead" },
      { "ja": "に", "furigana": "に", "en": "in order to" },
      { "ja": "行って", "furigana": "行[い]って", "en": "go" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "待って", "furigana": "待[ま]って", "en": "wait" },
      { "ja": "後", "furigana": "後[あと]", "en": "behind" }
    ]
  },
  {
    "kanji": "彼は毎日運動するそうです",
    "kana": "かれはまいにちうんどうするそうです",
    "furigana": "彼[かれ]は毎日[まいにち]運動[うんどう]するそうです",
    "translation": "I hear he exercises every day.",
    "distractors": ["I hear he doesn't exercise every day.", "I hear she exercises every day."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "毎日", "furigana": "毎日[まいにち]", "en": "every day" },
      { "ja": "運動する", "furigana": "運動[うんどう]する", "en": "to exercise" },
      { "ja": "そう", "furigana": "そう", "en": "I hear" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "運動しない", "furigana": "運動[うんどう]しない", "en": "doesn't exercise" },
      { "ja": "毎週", "furigana": "毎週[まいしゅう]", "en": "every week" }
    ]
  },
  {
    "kanji": "太陽が昇るのが見えました",
    "kana": "たいようがのぼるのがみえました",
    "furigana": "太陽[たいよう]が昇[のぼ]るのが見[み]えました",
    "translation": "I saw the sun rise.",
    "distractors": ["I saw the sun set.", "I saw the moon rise."],
    "wordBank": [
      { "ja": "太陽", "furigana": "太陽[たいよう]", "en": "Sun" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "昇る", "furigana": "昇[のぼ]る", "en": "to rise" },
      { "ja": "の", "furigana": "の", "en": "nominalizer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "見えました", "furigana": "見[み]えました", "en": "was visible" },
      { "ja": "沈む", "furigana": "沈[しず]む", "en": "to set" },
      { "ja": "月", "furigana": "月[つき]", "en": "moon" }
    ]
  },
  {
    "kanji": "彼女の笑顔を見るだけで幸せです",
    "kana": "かのじょのえがおをみるだけでしあわせです",
    "furigana": "彼女[かのじょ]の笑顔[えがお]を見[み]るだけで幸[しあわ]せです",
    "translation": "Just seeing her smile makes me happy.",
    "distractors": ["Just seeing her face makes me sad.", "Just hearing her voice makes me happy."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "her" },
      { "ja": "の", "furigana": "の", "en": "possessive" },
      { "ja": "笑顔", "furigana": "笑顔[えがお]", "en": "Smile" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見る", "furigana": "見[み]る", "en": "to see" },
      { "ja": "だけ", "furigana": "だけ", "en": "just" },
      { "ja": "で", "furigana": "で", "en": "by merely doing" },
      { "ja": "幸せ", "furigana": "幸[しあわ]せ", "en": "Happy" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "泣き顔", "furigana": "泣[な]き顔[がお]", "en": "crying face" },
      { "ja": "不幸せ", "furigana": "不幸[ふしあわ]せ", "en": "unhappy" }
    ]
  },
  {
    "kanji": "その話は考えさせられます",
    "kana": "そのはなしはかんがえさせられます",
    "furigana": "その話[はなし]は考[かんが]えさせられます",
    "translation": "That story makes me think.",
    "distractors": ["That story makes me laugh.", "That story doesn't make me think."],
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "That" },
      { "ja": "話", "furigana": "話[はなし]", "en": "story" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "考えさせられます", "furigana": "考[かんが]えさせられます", "en": "makes me think" },
      { "ja": "忘れさせられます", "furigana": "忘[わす]れさせられます", "en": "makes me forget" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "もっと早く来れば良かった",
    "kana": "もっとはやくくればよかった",
    "furigana": "もっと早[はや]く来[く]れば良[よ]かった",
    "translation": "I should have come earlier.",
    "distractors": ["I should have come later.", "I'm glad I came early."],
    "wordBank": [
      { "ja": "もっと", "furigana": "もっと", "en": "more" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "earlier" },
      { "ja": "来れば", "furigana": "来[く]れば", "en": "if I had come" },
      { "ja": "良かった", "furigana": "良[よ]かった", "en": "was good (should have)" },
      { "ja": "遅く", "furigana": "遅[おそ]く", "en": "later" },
      { "ja": "来なければ", "furigana": "来[こ]なければ", "en": "if I had not come (opposite condition)" }
    ]
  },
  {
    "kanji": "彼はまだ着いていないようです",
    "kana": "かれはまだついていないようです",
    "furigana": "彼[かれ]はまだ着[つ]いていないようです",
    "translation": "It seems he hasn't arrived yet.",
    "distractors": ["It seems he has already arrived.", "It seems she hasn't arrived yet."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "He" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "まだ", "furigana": "まだ", "en": "yet" },
      { "ja": "着いていない", "furigana": "着[つ]いていない", "en": "hasn't arrived" },
      { "ja": "よう", "furigana": "よう", "en": "seems like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "着いている", "furigana": "着[つ]いている", "en": "has arrived" },
      { "ja": "もう", "furigana": "もう", "en": "already" }
    ]
  },
  {
    "kanji": "この辺は静かでいいですね",
    "kana": "このへんはしずかでいいですね",
    "furigana": "この辺[へん]は静[しず]かでいいですね",
    "translation": "This area is quiet and nice.",
    "distractors": ["This area is noisy and unpleasant.", "That area is quiet and nice."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "辺", "furigana": "辺[へん]", "en": "area" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "静か", "furigana": "静[しず]か", "en": "quiet" },
      { "ja": "で", "furigana": "で", "en": "and" },
      { "ja": "いい", "furigana": "いい", "en": "nice" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "ね", "furigana": "ね", "en": "right?" },
      { "ja": "賑やか", "furigana": "賑[にぎ]やか", "en": "lively" },
      { "ja": "悪い", "furigana": "悪[わる]い", "en": "bad" }
    ]
  },
  {
    "kanji": "健康のためにはバランスが大切です",
    "kana": "けんこうのためにはバランスがたいせつです",
    "furigana": "健康[けんこう]のためにはバランスが大切[たいせつ]です",
    "translation": "For health, balance is important.",
    "distractors": ["For health, exercise is more important than balance.", "For work, balance is important."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "健康", "furigana": "健康[けんこう]", "en": "Health" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "ため", "furigana": "ため", "en": "for" },
      { "ja": "には", "furigana": "には", "en": "for" },
      { "ja": "バランス", "furigana": "バランス", "en": "Balance" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "大切", "furigana": "大切[たいせつ]", "en": "Important" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "不要", "furigana": "不要[ふよう]", "en": "unnecessary" },
      { "ja": "病気", "furigana": "病気[びょうき]", "en": "illness" }
    ]
  },
  {
    "kanji": "知らない言葉が出てきたら辞書を引きます",
    "kana": "しらないことばがでてきたらじしょをひきます",
    "furigana": "知[し]らない言葉[ことば]が出[で]てきたら辞書[じしょ]を引[ひ]きます",
    "translation": "When an unknown word comes up, I look it up.",
    "distractors": ["When an unknown word comes up, I ask my teacher.", "When an unknown word comes up, I skip it."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "知らない", "furigana": "知[し]らない", "en": "unknown" },
      { "ja": "言葉", "furigana": "言葉[ことば]", "en": "word" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "出てきたら", "furigana": "出[で]てきたら", "en": "when it comes up" },
      { "ja": "辞書", "furigana": "辞書[じしょ]", "en": "dictionary" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "引きます", "furigana": "引[ひ]きます", "en": "look up" },
      { "ja": "知っている", "furigana": "知[し]っている", "en": "known" },
      { "ja": "閉じます", "furigana": "閉[と]じます", "en": "close" }
    ]
  },
  {
    "kanji": "一人でできる限りやります",
    "kana": "ひとりでできるかぎりやります",
    "furigana": "一人[ひとり]でできる限[かぎ]りやります",
    "translation": "I'll do as much as I can by myself.",
    "distractors": ["I'll do as much as I can with help.", "I'll do nothing by myself."],
    "wordBank": [
      { "ja": "一人", "furigana": "一人[ひとり]", "en": "by myself" },
      { "ja": "で", "furigana": "で", "en": "by" },
      { "ja": "できる", "furigana": "できる", "en": "can do" },
      { "ja": "限り", "furigana": "限[かぎ]り", "en": "as much as" },
      { "ja": "やります", "furigana": "やります", "en": "will do" },
      { "ja": "できない", "furigana": "できない", "en": "cannot do" },
      { "ja": "みんなで", "furigana": "みんなで", "en": "with everyone" }
    ]
  },
  {
    "kanji": "彼の態度に腹が立った",
    "kana": "かれのたいどにはらがたった",
    "furigana": "彼[かれ]の態度[たいど]に腹[はら]が立[た]った",
    "translation": "I got angry at his attitude.",
    "distractors": ["I got angry at his words.", "I was pleased with his attitude."],
    "nuance": "腹が立つ — literally: the stomach rises; an idiom meaning to get angry.",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "his" },
      { "ja": "の", "furigana": "の", "en": "possessive" },
      { "ja": "態度", "furigana": "態度[たいど]", "en": "Attitude" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "腹", "furigana": "腹[はら]", "en": "stomach, belly" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "立った", "furigana": "立[た]った", "en": "stood up, rose" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "喜んだ", "furigana": "喜[よろこ]んだ", "en": "was glad" }
    ]
  },
  {
    "kanji": "その件はもう済ませました",
    "kana": "そのけんはもうすませました",
    "furigana": "その件[けん]はもう済[す]ませました",
    "translation": "I've already finished that matter.",
    "distractors": ["I haven't finished that matter yet.", "I've already started that matter."],
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "That" },
      { "ja": "件", "furigana": "件[けん]", "en": "matter" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "もう", "furigana": "もう", "en": "already" },
      { "ja": "済ませました", "furigana": "済[す]ませました", "en": "finished" },
      { "ja": "まだ", "furigana": "まだ", "en": "yet" },
      { "ja": "始めました", "furigana": "始[はじ]めました", "en": "started" }
    ]
  },
  {
    "kanji": "電車が混んでいるので次を待ちます",
    "kana": "でんしゃがこんでいるのでつぎをまちます",
    "furigana": "電車[でんしゃ]が混[こ]んでいるので次[つぎ]を待[ま]ちます",
    "translation": "The train is crowded, so I'll wait for the next one.",
    "distractors": ["The train is empty, so I'll get on.", "The bus is crowded, so I'll wait for the next one."],
    "pattern": "p2",
    "wordBank": [
      { "ja": "電車", "furigana": "電車[でんしゃ]", "en": "Train" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "混んでいる", "furigana": "混[こ]んでいる", "en": "is crowded" },
      { "ja": "ので", "furigana": "ので", "en": "because" },
      { "ja": "次", "furigana": "次[つぎ]", "en": "the next one" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "待ちます", "furigana": "待[ま]ちます", "en": "will wait" },
      { "ja": "空いている", "furigana": "空[あ]いている", "en": "is empty" },
      { "ja": "前", "furigana": "前[まえ]", "en": "the previous one" }
    ]
  },
  {
    "kanji": "ここに名前を記入してください",
    "kana": "ここになまえをきにゅうしてください",
    "furigana": "ここに名前[なまえ]を記入[きにゅう]してください",
    "translation": "Please fill in your name here.",
    "distractors": ["Please fill in your address here.", "Please sign at the bottom."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "ここ", "furigana": "ここ", "en": "here" },
      { "ja": "に", "furigana": "に", "en": "in / at" },
      { "ja": "名前", "furigana": "名前[なまえ]", "en": "name" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "記入して", "furigana": "記入[きにゅう]して", "en": "fill in" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "住所", "furigana": "住所[じゅうしょ]", "en": "address" },
      { "ja": "消して", "furigana": "消[け]して", "en": "erase" }
    ]
  },
  {
    "kanji": "それは少し問題かもしれません",
    "kana": "それはすこしもんだいかもしれません",
    "furigana": "それは少[すこ]し問題[もんだい]かもしれません",
    "translation": "That might be a bit of a problem.",
    "distractors": ["That is definitely not a problem.", "That might be a big problem."],
    "wordBank": [
      { "ja": "それ", "furigana": "それ", "en": "That" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "少し", "furigana": "少し[すこし]", "en": "a little" },
      { "ja": "問題", "furigana": "問題[もんだい]", "en": "problem" },
      { "ja": "かも", "furigana": "かも", "en": "might be" },
      { "ja": "しれません", "furigana": "しれません", "en": "may be" },
      { "ja": "解決", "furigana": "解決[かいけつ]", "en": "solution" },
      { "ja": "たくさん", "furigana": "たくさん", "en": "a lot" }
    ]
  },
  {
    "kanji": "申し込みは締め切られました",
    "kana": "もうしこみはしめきられました",
    "furigana": "申[もう]し込[こ]みは締[し]め切[き]られました",
    "translation": "Applications have been closed.",
    "distractors": ["Applications are still open.", "Applications will close tomorrow."],
    "wordBank": [
      { "ja": "申し込み", "furigana": "申[もう]し込[こ]み", "en": "Application" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "締め切られました", "furigana": "締[し]め切[き]られました", "en": "was closed" },
      { "ja": "受け付けています", "furigana": "受[う]け付[つ]けています", "en": "are being accepted" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "この商品はお値打ちです",
    "kana": "このしょうひんはおねうちです",
    "furigana": "この商品[しょうひん]はお値打[ねう]ちです",
    "translation": "This product is a good value.",
    "distractors": ["This product is expensive.", "That product is a good value."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "This" },
      { "ja": "商品", "furigana": "商品[しょうひん]", "en": "Product" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "お値打ち", "furigana": "お値打[ねう]ち", "en": "good value" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "割高", "furigana": "割高[わりだか]", "en": "overpriced" },
      { "ja": "が", "furigana": "が", "en": "subject marker" }
    ]
  },
  {
    "kanji": "どうぞお召し上がりください",
    "kana": "どうぞおめしあがりください",
    "furigana": "どうぞお召[め]し上[あ]がりください",
    "translation": "Please enjoy your meal (honorific).",
    "distractors": ["Please enjoy your drink.", "Please wait for your meal."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "どうぞ", "furigana": "どうぞ", "en": "please" },
      { "ja": "お召し上がり", "furigana": "お召[め]し上[あ]がり", "en": "eating (honorific)" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "お控え", "furigana": "お控[ひか]え", "en": "refraining" },
      { "ja": "召し上がらないで", "furigana": "召[め]し上[あ]がらないで", "en": "don't eat" }
    ]
  },
  {
    "kanji": "ご連絡いただければ幸いです",
    "kana": "ごれんらくいただければさいわいです",
    "furigana": "ご連絡[れんらく]いただければ幸[さいわ]いです",
    "translation": "I would appreciate it if you could contact me.",
    "distractors": ["I would appreciate it if you could wait.", "Please do not contact me."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "ご連絡いただければ", "furigana": "ご連絡[れんらく]いただければ", "en": "if you could contact me" },
      { "ja": "幸い", "furigana": "幸[さいわ]い", "en": "fortunate/happy" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "ご連絡なしで", "furigana": "ご連絡[れんらく]なしで", "en": "without contacting" },
      { "ja": "残念", "furigana": "残念[ざんねん]", "en": "regrettable" }
    ]
  },
  {
    "kanji": "恐れ入りますが少しお待ちください",
    "kana": "おそれいりますがすこしおまちください",
    "furigana": "恐[おそ]れ入[い]りますが少[すこ]しお待[ま]ちください",
    "translation": "I'm sorry, but please wait a moment.",
    "distractors": ["I'm sorry, but please come back tomorrow.", "Thank you, please go ahead."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "恐れ入ります", "furigana": "恐[おそ]れ入[い]ります", "en": "I'm sorry" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "少し", "furigana": "少し[すこし]", "en": "a little" },
      { "ja": "お待ち", "furigana": "お待[ま]ち", "en": "waiting" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "お帰り", "furigana": "お帰[かえ]り", "en": "leaving" },
      { "ja": "たくさん", "furigana": "たくさん", "en": "a lot" }
    ]
  },
  {
    "kanji": "勝手なことをしないでください",
    "kana": "かってなことをしないでください",
    "furigana": "勝手[かって]なことをしないでください",
    "translation": "Please don't do anything selfish.",
    "distractors": ["Please do as you like.", "Please don't do anything dangerous."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "勝手な", "furigana": "勝手[かって]な", "en": "Selfish" },
      { "ja": "こと", "furigana": "こと", "en": "thing" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "しないで", "furigana": "しないで", "en": "don't do" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "優しい", "furigana": "優[やさ]しい", "en": "kind" }
    ]
  },
  {
    "kanji": "この機会を逃さないでください",
    "kana": "このきかいをのがさないでください",
    "furigana": "この機会[きかい]を逃[のが]さないでください",
    "translation": "Please don't miss this opportunity.",
    "distractors": ["Please don't take this opportunity.", "Please don't miss the next train."],
    "pattern": "p11",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "This" },
      { "ja": "機会", "furigana": "機会[きかい]", "en": "Opportunity" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "逃さないで", "furigana": "逃[のが]さないで", "en": "don't miss" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "逃して", "furigana": "逃[のが]して", "en": "miss" },
      { "ja": "危険", "furigana": "危険[きけん]", "en": "danger" }
    ]
  },
  {
    "kanji": "言葉の壁は高いですが楽しいです",
    "kana": "ことばのかべはたかいですがたのしいです",
    "furigana": "言葉[ことば]の壁[かべ]は高[たか]いですが楽[たの]しいです",
    "translation": "The language barrier is high, but it's fun.",
    "distractors": ["The language barrier is low, but it's boring.", "The rent is high, but it's convenient."],
    "pattern": "p1",
    "wordBank": [
      { "ja": "言葉", "furigana": "言葉[ことば]", "en": "language" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "壁", "furigana": "壁[かべ]", "en": "barrier" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "high" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "楽しい", "furigana": "楽[たの]しい", "en": "fun" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "低い", "furigana": "低[ひく]い", "en": "low" },
      { "ja": "つまらない", "furigana": "つまらない", "en": "boring" }
    ]
  },
  {
    "kanji": "私は音楽が好きです",
    "kana": "わたしはおんがくがすきです",
    "furigana": "私[わたし]は音楽[おんがく]が好[す]きです",
    "translation": "I like music.",
    "distractors": ["I don't like music.", "I like movies."],
    "pattern": "p4",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "音楽", "furigana": "音楽[おんがく]", "en": "music" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "好き", "furigana": "好[す]き", "en": "like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "嫌い", "furigana": "嫌[きら]い", "en": "dislike" },
      { "ja": "映画", "furigana": "映画[えいが]", "en": "film" }
    ]
  },
  {
    "kanji": "弟はスポーツが好きです",
    "kana": "おとうとはスポーツがすきです",
    "furigana": "弟[おとうと]はスポーツが好[す]きです",
    "translation": "My little brother likes sport.",
    "distractors": ["My older brother likes sport.", "My little brother likes music."],
    "pattern": "p4",
    "wordBank": [
      { "ja": "弟", "furigana": "弟[おとうと]", "en": "little brother" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "スポーツ", "furigana": "スポーツ", "en": "sport" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "好き", "furigana": "好[す]き", "en": "like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "嫌い", "furigana": "嫌[きら]い", "en": "dislike" },
      { "ja": "音楽", "furigana": "音楽[おんがく]", "en": "music" }
    ]
  },
  {
    "kanji": "私はピアノができます",
    "kana": "わたしはピアノができます",
    "furigana": "私[わたし]はピアノができます",
    "translation": "I can play the piano.",
    "distractors": ["I can't play the piano.", "I can play the guitar."],
    "pattern": "p5",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ピアノ", "furigana": "ピアノ", "en": "piano" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "できます", "furigana": "できます", "en": "can do" },
      { "ja": "できません", "furigana": "できません", "en": "cannot do" },
      { "ja": "好き", "furigana": "好[す]き", "en": "like" }
    ]
  },
  {
    "kanji": "弟はサッカーができます",
    "kana": "おとうとはサッカーができます",
    "furigana": "弟[おとうと]はサッカーができます",
    "translation": "My little brother can play football.",
    "distractors": ["My little brother can't play football.", "My little sister can play football."],
    "pattern": "p5",
    "wordBank": [
      { "ja": "弟", "furigana": "弟[おとうと]", "en": "little brother" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "サッカー", "furigana": "サッカー", "en": "football" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "できます", "furigana": "できます", "en": "can do" },
      { "ja": "できません", "furigana": "できません", "en": "cannot do" },
      { "ja": "大好き", "furigana": "大好[だいす]き", "en": "love" }
    ]
  },
  {
    "kanji": "先生は英語ができます",
    "kana": "せんせいはえいごができます",
    "furigana": "先生[せんせい]は英語[えいご]ができます",
    "translation": "The teacher can speak English.",
    "distractors": ["The teacher can't speak English.", "The teacher can speak Japanese."],
    "pattern": "p5",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "英語", "furigana": "英語[えいご]", "en": "English" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "できます", "furigana": "できます", "en": "can do" },
      { "ja": "できません", "furigana": "できません", "en": "cannot do" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" }
    ]
  },
  {
    "kanji": "図書館で勉強をします",
    "kana": "としょかんでべんきょうをします",
    "furigana": "図書館[としょかん]で勉強[べんきょう]をします",
    "translation": "I study at the library.",
    "distractors": ["I study at school.", "I read at the library."],
    "pattern": "p7",
    "wordBank": [
      { "ja": "図書館", "furigana": "図書館[としょかん]", "en": "library" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "勉強", "furigana": "勉強[べんきょう]", "en": "study" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" },
      { "ja": "読みます", "furigana": "読[よ]みます", "en": "read" }
    ]
  },
  {
    "kanji": "学校でテニスをします",
    "kana": "がっこうでテニスをします",
    "furigana": "学校[がっこう]でテニスをします",
    "translation": "I play tennis at school.",
    "distractors": ["I play tennis at the park.", "I play soccer at school."],
    "pattern": "p7",
    "wordBank": [
      { "ja": "学校", "furigana": "学校[がっこう]", "en": "school" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "テニス", "furigana": "テニス", "en": "tennis" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" },
      { "ja": "休みます", "furigana": "休[やす]みます", "en": "rest" }
    ]
  },
  {
    "kanji": "先生に花をあげます",
    "kana": "せんせいにはなをあげます",
    "furigana": "先生[せんせい]に花[はな]をあげます",
    "translation": "I give flowers to the teacher.",
    "distractors": ["The teacher gives me flowers.", "I give flowers to my mother."],
    "pattern": "p8",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "花", "furigana": "花[はな]", "en": "flower" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "あげます", "furigana": "あげます", "en": "give" },
      { "ja": "もらいます", "furigana": "もらいます", "en": "receive" },
      { "ja": "くれます", "furigana": "くれます", "en": "give me" }
    ]
  },
  {
    "kanji": "母にプレゼントをあげます",
    "kana": "ははにプレゼントをあげます",
    "furigana": "母[はは]にプレゼントをあげます",
    "translation": "I give my mother a present.",
    "distractors": ["My mother gives me a present.", "I give my father a present."],
    "pattern": "p8",
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "プレゼント", "furigana": "プレゼント", "en": "present" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "あげます", "furigana": "あげます", "en": "give" },
      { "ja": "もらいます", "furigana": "もらいます", "en": "receive" },
      { "ja": "買います", "furigana": "買[か]います", "en": "buy" }
    ]
  },
  {
    "kanji": "弟に本をあげます",
    "kana": "おとうとにほんをあげます",
    "furigana": "弟[おとうと]に本[ほん]をあげます",
    "translation": "I give my little brother a book.",
    "distractors": ["My little brother gives me a book.", "I give my little brother a pen."],
    "pattern": "p8",
    "wordBank": [
      { "ja": "弟", "furigana": "弟[おとうと]", "en": "little brother" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "あげます", "furigana": "あげます", "en": "give" },
      { "ja": "借ります", "furigana": "借[か]ります", "en": "borrow" },
      { "ja": "くれます", "furigana": "くれます", "en": "give me" }
    ]
  },
  {
    "kanji": "妹に人形をあげます",
    "kana": "いもうとににんぎょうをあげます",
    "furigana": "妹[いもうと]に人形[にんぎょう]をあげます",
    "translation": "I give my little sister a doll.",
    "distractors": ["My little sister gives me a doll.", "I give my little sister a book."],
    "pattern": "p8",
    "wordBank": [
      { "ja": "妹", "furigana": "妹[いもうと]", "en": "little sister" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "人形", "furigana": "人形[にんぎょう]", "en": "doll" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "あげます", "furigana": "あげます", "en": "give" },
      { "ja": "もらいます", "furigana": "もらいます", "en": "receive" },
      { "ja": "売ります", "furigana": "売[う]ります", "en": "sell" }
    ]
  },
  {
    "kanji": "私は新しい車が欲しいです",
    "kana": "わたしはあたらしいくるまがほしいです",
    "furigana": "私[わたし]は新[あたら]しい車[くるま]が欲[ほ]しいです",
    "translation": "I want a new car.",
    "distractors": ["I want an old car.", "I don't want a new car."],
    "pattern": "p9",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "新しい", "furigana": "新[あたら]しい", "en": "new" },
      { "ja": "車", "furigana": "車[くるま]", "en": "car" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "欲しい", "furigana": "欲[ほ]しい", "en": "want" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "買います", "furigana": "買[か]います", "en": "buy" },
      { "ja": "売ります", "furigana": "売[う]ります", "en": "sell" }
    ]
  },
  {
    "kanji": "私はもっと時間が欲しいです",
    "kana": "わたしはもっとじかんがほしいです",
    "furigana": "私[わたし]はもっと時間[じかん]が欲[ほ]しいです",
    "translation": "I want more time.",
    "distractors": ["I want more money.", "I want less time."],
    "pattern": "p9",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "もっと", "furigana": "もっと", "en": "more" },
      { "ja": "時間", "furigana": "時間[じかん]", "en": "time" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "欲しい", "furigana": "欲[ほ]しい", "en": "want" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "お金", "furigana": "お金[かね]", "en": "money" },
      { "ja": "休み", "furigana": "休[やす]み", "en": "rest" }
    ]
  },
  {
    "kanji": "私は新しいパソコンが欲しいです",
    "kana": "わたしはあたらしいパソコンがほしいです",
    "furigana": "私[わたし]は新[あたら]しいパソコンが欲[ほ]しいです",
    "translation": "I want a new computer.",
    "distractors": ["I want a new phone.", "I don't want a new computer."],
    "pattern": "p9",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "新しい", "furigana": "新[あたら]しい", "en": "new" },
      { "ja": "パソコン", "furigana": "パソコン", "en": "computer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "欲しい", "furigana": "欲[ほ]しい", "en": "want" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "使います", "furigana": "使[つか]います", "en": "use" },
      { "ja": "買います", "furigana": "買[か]います", "en": "buy" }
    ]
  },
  {
    "kanji": "妹は赤いかばんが欲しいです",
    "kana": "いもうとはあかいかばんがほしいです",
    "furigana": "妹[いもうと]は赤[あか]いかばんが欲[ほ]しいです",
    "translation": "My little sister wants a red bag.",
    "distractors": ["My little sister wants a blue bag.", "My little brother wants a red bag."],
    "pattern": "p9",
    "wordBank": [
      { "ja": "妹", "furigana": "妹[いもうと]", "en": "little sister" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "赤い", "furigana": "赤[あか]い", "en": "red" },
      { "ja": "かばん", "furigana": "かばん", "en": "bag" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "欲しい", "furigana": "欲[ほ]しい", "en": "want" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "青い", "furigana": "青[あお]い", "en": "blue" },
      { "ja": "靴", "furigana": "靴[くつ]", "en": "shoes" }
    ]
  },
  {
    "kanji": "いっしょに帰りましょう",
    "kana": "いっしょにかえりましょう",
    "furigana": "いっしょに帰[かえ]りましょう",
    "translation": "Let's go home together.",
    "distractors": ["Let's go home separately.", "Let's go to school together."],
    "pattern": "p23",
    "wordBank": [
      { "ja": "いっしょに", "furigana": "いっしょに", "en": "together" },
      { "ja": "帰りましょう", "furigana": "帰[かえ]りましょう", "en": "let's go home" },
      { "ja": "行きましょう", "furigana": "行[い]きましょう", "en": "let's go" },
      { "ja": "待ちましょう", "furigana": "待[ま]ちましょう", "en": "let's wait" }
    ]
  },
  {
    "kanji": "ここで待ちましょう",
    "kana": "ここでまちましょう",
    "furigana": "ここで待[ま]ちましょう",
    "translation": "Let's wait here.",
    "distractors": ["Let's wait there.", "Let's go now."],
    "pattern": "p23",
    "wordBank": [
      { "ja": "ここ", "furigana": "ここ", "en": "here" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "待ちましょう", "furigana": "待[ま]ちましょう", "en": "let's wait" },
      { "ja": "帰りましょう", "furigana": "帰[かえ]りましょう", "en": "let's go home" },
      { "ja": "行きましょう", "furigana": "行[い]きましょう", "en": "let's go" }
    ]
  },
  {
    "kanji": "昼ご飯を食べましょう",
    "kana": "ひるごはんをたべましょう",
    "furigana": "昼[ひる]ご飯[はん]を食[た]べましょう",
    "translation": "Let's have lunch.",
    "distractors": ["Let's have dinner.", "Let's skip lunch."],
    "pattern": "p23",
    "wordBank": [
      { "ja": "昼", "furigana": "昼[ひる]", "en": "noon" },
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べましょう", "furigana": "食[た]べましょう", "en": "let's eat" },
      { "ja": "飲みましょう", "furigana": "飲[の]みましょう", "en": "let's drink" },
      { "ja": "休みましょう", "furigana": "休[やす]みましょう", "en": "let's rest" }
    ]
  },
  {
    "kanji": "いっしょに昼ご飯を食べませんか",
    "kana": "いっしょにひるごはんをたべませんか",
    "furigana": "いっしょに昼[ひる]ご飯[はん]を食[た]べませんか",
    "translation": "Won't you have lunch with me?",
    "distractors": ["Won't you have dinner with me?", "Will you eat alone?"],
    "pattern": "p24",
    "wordBank": [
      { "ja": "いっしょに", "furigana": "いっしょに", "en": "together" },
      { "ja": "昼", "furigana": "昼[ひる]", "en": "noon" },
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べませんか", "furigana": "食[た]べませんか", "en": "won't you eat" },
      { "ja": "飲みませんか", "furigana": "飲[の]みませんか", "en": "won't you drink" },
      { "ja": "行きませんか", "furigana": "行[い]きませんか", "en": "won't you go" }
    ]
  },
  {
    "kanji": "いっしょに映画を見ませんか",
    "kana": "いっしょにえいがをみませんか",
    "furigana": "いっしょに映画[えいが]を見[み]ませんか",
    "translation": "Won't you see a film with me?",
    "distractors": ["Won't you see a film alone?", "Will you watch TV with me?"],
    "pattern": "p24",
    "wordBank": [
      { "ja": "いっしょに", "furigana": "いっしょに", "en": "together" },
      { "ja": "映画", "furigana": "映画[えいが]", "en": "film" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "見ませんか", "furigana": "見[み]ませんか", "en": "won't you see" },
      { "ja": "見ましょう", "furigana": "見[み]ましょう", "en": "let's see" },
      { "ja": "行きませんか", "furigana": "行[い]きませんか", "en": "won't you go" }
    ]
  }
];
