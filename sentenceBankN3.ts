import { JapaneseSentence } from './types';

export const N3_SENTENCE_BANK: JapaneseSentence[] = [
  {
    "kanji": "彼は明日の会議に出席するはずです",
    "kana": "かれはあしたのかいぎにしゅっせきするはずです",
    "furigana": "彼[かれ]は明日[あした]の会議[かいぎ]に出席[しゅっせき]するはずです",
    "translation": "He should attend tomorrow's meeting.",
    "distractors": ["He should attend today's meeting.", "He shouldn't attend tomorrow's meeting."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "He" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "会議", "furigana": "会議[かいぎ]", "en": "meeting" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "出席する", "furigana": "出席[しゅっせき]する", "en": "attend" },
      { "ja": "はず", "furigana": "はず", "en": "should / expected to" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "欠席する", "furigana": "欠席[けっせき]する", "en": "be absent " },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "天気予報によると、明日は雨が降るらしいです",
    "kana": "てんきよほうによると、あしたはあめがふるらしいです",
    "furigana": "天気予報[てんきよほう]によると、明日[あした]は雨[あめ]が降[ふ]るらしいです",
    "translation": "According to the weather forecast, it seems it will rain tomorrow.",
    "distractors": ["According to the weather forecast, it seems it will snow tomorrow.", "According to the news, it seems it will rain tomorrow."],
    "wordBank": [
      { "ja": "天気予報", "furigana": "天気予報[てんきよほう]", "en": "weather forecast" },
      { "ja": "に", "furigana": "に", "en": "according to" },
      { "ja": "よると", "furigana": "よると", "en": "according to" },
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降る", "furigana": "降[ふ]る", "en": "fall (rain)" },
      { "ja": "らしい", "furigana": "らしい", "en": "seems like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "降った", "furigana": "降[ふ]った", "en": "fell" }
    ]
  },
  {
    "kanji": "彼女はまるで人形みたいに可愛いです",
    "kana": "かのじょはまるでにんぎょうみたいにかわいいです",
    "furigana": "彼女[かのじょ]はまるで人形[にんぎょう]みたいに可愛[かわい]いです",
    "translation": "She is cute like a doll.",
    "distractors": ["She is not cute at all.", "Her sister is cute like a doll."],
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "She" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "まるで", "furigana": "まるで", "en": "just like" },
      { "ja": "人形", "furigana": "人形[にんぎょう]", "en": "doll" },
      { "ja": "みたいに", "furigana": "みたいに", "en": "like" },
      { "ja": "可愛い", "furigana": "可愛[かわい]い", "en": "cute" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "醜い", "furigana": "醜[みにく]い", "en": "ugly " },
      { "ja": "ように", "furigana": "ように", "en": "like" }
    ]
  },
  {
    "kanji": "この店のラーメンは美味しいという評判です",
    "kana": "このみせのラーメンはおいしいというひょうばんです",
    "furigana": "この店[みせ]のラーメンは美味[おい]しいという評判[ひょうばん]です",
    "translation": "This shop's ramen has a reputation for being delicious.",
    "distractors": ["This shop's ramen has a reputation for being cheap.", "This shop's udon has a reputation for being delicious."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "店", "furigana": "店[みせ]", "en": "shop" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "ラーメン", "furigana": "ラーメン", "en": "ramen" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "美味しい", "furigana": "美味[おい]しい", "en": "delicious" },
      { "ja": "という", "furigana": "という", "en": "called / that" },
      { "ja": "評判", "furigana": "評判[ひょうばん]", "en": "reputation" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "まずい", "furigana": "まずい", "en": "bad-tasting " },
      { "ja": "うどん", "furigana": "うどん", "en": "udon" }
    ]
  },
  {
    "kanji": "急げば、まだ電車に間に合うかもしれません",
    "kana": "いそげば、まだでんしゃにまにあうかもしれません",
    "furigana": "急[いそ]げば、まだ電車[でんしゃ]に間[ま]に合[あ]うかもしれません",
    "translation": "If we hurry, we might still make it in time for the train.",
    "distractors": ["If we hurry, we might still miss the train.", "If we hurry, we might still make it in time for the bus."],
    "wordBank": [
      { "ja": "急げば", "furigana": "急[いそ]げば", "en": "if we hurry" },
      { "ja": "まだ", "furigana": "まだ", "en": "still" },
      { "ja": "電車", "furigana": "電車[でんしゃ]", "en": "train" },
      { "ja": "に", "furigana": "に", "en": "for / to" },
      { "ja": "間に合う", "furigana": "間[ま]に合[あ]う", "en": "make it in time" },
      { "ja": "かも", "furigana": "かも", "en": "might" },
      { "ja": "しれません", "furigana": "しれません", "en": "may be" },
      { "ja": "遅れる", "furigana": "遅[おく]れる", "en": "be late " },
      { "ja": "もう", "furigana": "もう", "en": "already " }
    ]
  },
  {
    "kanji": "週末はどこかへ出かけようと思っています",
    "kana": "しゅうまつはどこかへでかけようとおもっています",
    "furigana": "週末[しゅうまつ]はどこかへ出[で]かけようと思[おも]っています",
    "translation": "I am thinking of going somewhere this weekend.",
    "distractors": ["I am thinking of staying home this weekend.", "I am thinking of going somewhere next weekend."],
    "wordBank": [
      { "ja": "週末", "furigana": "週末[しゅうまつ]", "en": "weekend" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "どこか", "furigana": "どこか", "en": "somewhere" },
      { "ja": "へ", "furigana": "へ", "en": "to" },
      { "ja": "出かけよう", "furigana": "出[で]かけよう", "en": "intending to go out" },
      { "ja": "と", "furigana": "と", "en": "quotation particle" },
      { "ja": "思っています", "furigana": "思[おも]っています", "en": "am thinking" },
      { "ja": "家に", "furigana": "家[いえ]に", "en": "at home " },
      { "ja": "来よう", "furigana": "来[こ]よう", "en": "intending to come" }
    ]
  },
  {
    "kanji": "彼が言ったことは本当かどうか分かりません",
    "kana": "かれがいったことはほんとうかどうかわかりません",
    "furigana": "彼[かれ]が言[い]ったことは本当[ほんとう]かどうか分[わ]かりません",
    "translation": "I don't know whether what he said is true or not.",
    "distractors": ["I know that what he said is true.", "I don't know whether what she said is true or not."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "言った", "furigana": "言[い]った", "en": "said" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "本当", "furigana": "本当[ほんとう]", "en": "true" },
      { "ja": "かどうか", "furigana": "かどうか", "en": "whether or not" },
      { "ja": "分かりません", "furigana": "分[わ]かりません", "en": "don't know" },
      { "ja": "嘘", "furigana": "嘘[うそ]", "en": "lie " },
      { "ja": "分かります", "furigana": "分[わ]かります", "en": "know" }
    ]
  },
  {
    "kanji": "日本語を勉強すればするほど、難しくなります",
    "kana": "にほんごをべんきょうすればするほど、むずかしくなります",
    "furigana": "日本語[にほんご]を勉強[べんきょう]すればするほど、難[むずか]しくなります",
    "translation": "The more you study Japanese, the more difficult it becomes.",
    "distractors": ["The more you study Japanese, the easier it becomes.", "The more you study Chinese, the more difficult it becomes."],
    "wordBank": [
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "勉強すれば", "furigana": "勉強[べんきょう]すれば", "en": "if you study" },
      { "ja": "するほど", "furigana": "するほど", "en": "the more (you do)" },
      { "ja": "難しく", "furigana": "難[むずか]しく", "en": "difficult (adverbial)" },
      { "ja": "なります", "furigana": "なります", "en": "becomes" },
      { "ja": "簡単に", "furigana": "簡単[かんたん]に", "en": "easily " },
      { "ja": "なりました", "furigana": "なりました", "en": "became" }
    ]
  },
  {
    "kanji": "先生に聞いたら、この問題の答えが分かりました",
    "kana": "せんせいにきいたら、このもんだいのこたえがわかりました",
    "furigana": "先生[せんせい]に聞[き]いたら、この問題[もんだい]の答[こた]えが分[わ]かりました",
    "translation": "When I asked the teacher, I understood the answer to this problem.",
    "distractors": ["When I asked the teacher, I didn't understand the answer.", "When I asked my friend, I understood the answer."],
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "聞いたら", "furigana": "聞[き]いたら", "en": "when I asked" },
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "問題", "furigana": "問題[もんだい]", "en": "problem" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "答え", "furigana": "答[こた]え", "en": "answer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "分かりました", "furigana": "分[わ]かりました", "en": "understood" },
      { "ja": "教えたら", "furigana": "教[おし]えたら", "en": "when I taught " },
      { "ja": "質問", "furigana": "質問[しつもん]", "en": "question" }
    ]
  },
  {
    "kanji": "毎日運動しているのに、全然痩せません",
    "kana": "まいにちうんどうしているのに、ぜんぜんやせません",
    "furigana": "毎日[まいにち]運動[うんどう]しているのに、全然[ぜんぜん]痩[や]せません",
    "translation": "Even though I exercise every day, I haven't lost weight at all.",
    "distractors": ["Because I exercise every day, I have lost weight.", "Even though I exercise every week, I haven't lost weight at all."],
    "wordBank": [
      { "ja": "毎日", "furigana": "毎日[まいにち]", "en": "every day" },
      { "ja": "運動", "furigana": "運動[うんどう]", "en": "exercise" },
      { "ja": "している", "furigana": "している", "en": "am doing" },
      { "ja": "のに", "furigana": "のに", "en": "even though" },
      { "ja": "全然", "furigana": "全然[ぜんぜん]", "en": "not at all" },
      { "ja": "痩せません", "furigana": "痩[や]せません", "en": "haven't lost weight" },
      { "ja": "太ります", "furigana": "太[ふと]ります", "en": "gain weight " },
      { "ja": "から", "furigana": "から", "en": "because" }
    ]
  },
  {
    "kanji": "この漢字は何と読むか知っていますか",
    "kana": "このかんじはなんとよむかしっていますか",
    "furigana": "この漢字[かんじ]は何[なん]と読[よ]むか知[し]っていますか",
    "translation": "Do you know how to read this kanji?",
    "distractors": ["Do you know how to write this kanji?", "Do you know what this kanji means?"],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "漢字", "furigana": "漢字[かんじ]", "en": "kanji" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "何", "furigana": "何[なん]", "en": "what" },
      { "ja": "と", "furigana": "と", "en": "as" },
      { "ja": "読む", "furigana": "読[よ]む", "en": "read" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "知っています", "furigana": "知[し]っています", "en": "know" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "書く", "furigana": "書[か]く", "en": "write" },
      { "ja": "知りません", "furigana": "知[し]りません", "en": "don't know" }
    ]
  },
  {
    "kanji": "彼は忙しいふりをしていますが、本当は暇です",
    "kana": "かれはいそがしいふりをしていますが、ほんとうはひまです",
    "furigana": "彼[かれ]は忙[いそが]しいふりをしていますが、本当[ほんとう]は暇[ひま]です",
    "translation": "He pretends to be busy, but he is actually free.",
    "distractors": ["He pretends to be busy, and he really is busy.", "He pretends to be free, but he is actually busy."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "忙しい", "furigana": "忙[いそが]しい", "en": "busy" },
      { "ja": "ふり", "furigana": "ふり", "en": "pretense" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "しています", "furigana": "しています", "en": "is doing" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "本当は", "furigana": "本当[ほんとう]は", "en": "actually" },
      { "ja": "暇", "furigana": "暇[ひま]", "en": "free" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "暇な", "furigana": "暇[ひま]な", "en": "free" },
      { "ja": "忙しい", "furigana": "忙[いそが]しい", "en": "busy " }
    ]
  },
  {
    "kanji": "雨が降りそうなので、傘を持って行きます",
    "kana": "あめがふりそうなので、かさをもっていきます",
    "furigana": "雨[あめ]が降[ふ]りそうなので、傘[かさ]を持[も]って行[い]きます",
    "translation": "Since it looks like it's going to rain, I'll take an umbrella.",
    "distractors": ["Since it looks like it's going to clear up, I'll take an umbrella.", "Since it looks like it's going to rain, I'll leave my umbrella."],
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降りそう", "furigana": "降[ふ]りそう", "en": "looks like it will fall (rain)" },
      { "ja": "なので", "furigana": "なので", "en": "because" },
      { "ja": "傘", "furigana": "傘[かさ]", "en": "umbrella" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "持って", "furigana": "持[も]って", "en": "hold / carry" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "will go" },
      { "ja": "降らなそう", "furigana": "降[ふ]らなそう", "en": "doesn't look like it will fall " },
      { "ja": "忘れて", "furigana": "忘[わす]れて", "en": "forget " }
    ]
  },
  {
    "kanji": "田中さんは来月結婚するそうです",
    "kana": "たなかさんはらいげつけっこんするそうです",
    "furigana": "田中[たなか]さんは来月[らいげつ]結婚[けっこん]するそうです",
    "translation": "I heard that Mr. Tanaka is getting married next month.",
    "distractors": ["I heard that Mr. Tanaka got married last month.", "I heard that Ms. Tanaka is getting married next month."],
    "wordBank": [
      { "ja": "田中さん", "furigana": "田中[たなか]さん", "en": "Mr. Tanaka" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "来月", "furigana": "来月[らいげつ]", "en": "next month" },
      { "ja": "結婚する", "furigana": "結婚[けっこん]する", "en": "get married" },
      { "ja": "そう", "furigana": "そう", "en": "I hear" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "離婚する", "furigana": "離婚[りこん]する", "en": "get divorced " },
      { "ja": "先月", "furigana": "先月[せんげつ]", "en": "last month " }
    ]
  },
  {
    "kanji": "この仕事は私一人では無理かもしれません",
    "kana": "このしごとはわたしひとりではむりかもしれません",
    "furigana": "この仕事[しごと]は私[わたし]一人[ひとり]では無理[むり]かもしれません",
    "translation": "I might not be able to do this job alone.",
    "distractors": ["I can definitely do this job alone.", "I might not be able to do this job with help."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "仕事", "furigana": "仕事[しごと]", "en": "job" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "一人", "furigana": "一人[ひとり]", "en": "alone" },
      { "ja": "では", "furigana": "では", "en": "by (means of)" },
      { "ja": "無理", "furigana": "無理[むり]", "en": "impossible" },
      { "ja": "かも", "furigana": "かも", "en": "might" },
      { "ja": "しれません", "furigana": "しれません", "en": "may be" },
      { "ja": "可能", "furigana": "可能[かのう]", "en": "possible " },
      { "ja": "みんなで", "furigana": "みんなで", "en": "with everyone " }
    ]
  },
  {
    "kanji": "子供の頃からずっとこの町に住んでいます",
    "kana": "こどものころからずっとこのまちにすんでいます",
    "furigana": "子供[こども]の頃[ころ]からずっとこの町[まち]に住[す]んでいます",
    "translation": "I have lived in this town since I was a child.",
    "distractors": ["I have lived in this town since last year.", "I have lived in that town since I was a child."],
    "wordBank": [
      { "ja": "子供", "furigana": "子供[こども]", "en": "child" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "頃", "furigana": "頃[ころ]", "en": "time" },
      { "ja": "から", "furigana": "から", "en": "since" },
      { "ja": "ずっと", "furigana": "ずっと", "en": "continuously" },
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "町", "furigana": "町[まち]", "en": "town" },
      { "ja": "に", "furigana": "に", "en": "in" },
      { "ja": "住んでいます", "furigana": "住[す]んでいます", "en": "have lived" },
      { "ja": "まで", "furigana": "まで", "en": "until" },
      { "ja": "引っ越しました", "furigana": "引[ひ]っ越[こ]しました", "en": "moved " }
    ]
  },
  {
    "kanji": "先生は学生たちに作文を書かせました",
    "kana": "せんせいはがくせいたちにさくぶんをかかせました",
    "furigana": "先生[せんせい]は学生[がくせい]たちに作文[さくぶん]を書[か]かせました",
    "translation": "The teacher made the students write an essay.",
    "distractors": ["The teacher made the students read an essay.", "The students made the teacher write an essay."],
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "学生", "furigana": "学生[がくせい]", "en": "students" },
      { "ja": "たち", "furigana": "たち", "en": "plural suffix" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "作文", "furigana": "作文[さくぶん]", "en": "essay" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "書かせました", "furigana": "書[か]かせました", "en": "made (them) write" },
      { "ja": "読みました", "furigana": "読[よ]みました", "en": "read" },
      { "ja": "書きました", "furigana": "書[か]きました", "en": "wrote" }
    ]
  },
  {
    "kanji": "財布を盗まれて、とても困っています",
    "kana": "さいふをぬすまれて、とてもこまっています",
    "furigana": "財布[さいふ]を盗[ぬす]まれて、とても困[こま]っています",
    "translation": "My wallet was stolen, and I'm in a lot of trouble.",
    "distractors": ["I lost my wallet, and I'm in a lot of trouble.", "My bag was stolen, and I'm in a lot of trouble."],
    "wordBank": [
      { "ja": "財布", "furigana": "財布[さいふ]", "en": "wallet" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "盗まれて", "furigana": "盗[ぬす]まれて", "en": "was stolen" },
      { "ja": "とても", "furigana": "とても", "en": "very" },
      { "ja": "困っています", "furigana": "困[こま]っています", "en": "am in trouble" },
      { "ja": "盗んで", "furigana": "盗[ぬす]んで", "en": "stole" },
      { "ja": "喜んでいます", "furigana": "喜[よろこ]んでいます", "en": "am delighted " }
    ]
  },
  {
    "kanji": "忙しかったら、手伝ってあげますよ",
    "kana": "いそがしかったら、てつだってあげますよ",
    "furigana": "忙[いそが]しかったら、手伝[てつだ]ってあげますよ",
    "translation": "If you're busy, I'll help you.",
    "distractors": ["If you're busy, I won't help you.", "If you're free, I'll help you."],
    "wordBank": [
      { "ja": "忙しかったら", "furigana": "忙[いそが]しかったら", "en": "if you're busy" },
      { "ja": "手伝って", "furigana": "手伝[てつだ]って", "en": "help" },
      { "ja": "あげます", "furigana": "あげます", "en": "will do for you" },
      { "ja": "よ", "furigana": "よ", "en": "emphasis particle" },
      { "ja": "暇だったら", "furigana": "暇[ひま]だったら", "en": "if you're free " },
      { "ja": "もらいます", "furigana": "もらいます", "en": "will receive" }
    ]
  },
  {
    "kanji": "彼は怒っているように見えます",
    "kana": "かれはおこっているようにみえます",
    "furigana": "彼[かれ]は怒[おこ]っているように見[み]えます",
    "translation": "He looks like he is angry.",
    "distractors": ["He looks like he is happy.", "He doesn't look angry."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "怒っている", "furigana": "怒[おこ]っている", "en": "is angry" },
      { "ja": "ように", "furigana": "ように", "en": "as if / like" },
      { "ja": "見えます", "furigana": "見[み]えます", "en": "looks like" },
      { "ja": "笑っている", "furigana": "笑[わら]っている", "en": "is laughing " },
      { "ja": "聞こえます", "furigana": "聞[き]こえます", "en": "can be heard" }
    ]
  },
  {
    "kanji": "この料理は見た目は悪いですが、味はいいです",
    "kana": "このりょうりはみためはわるいですが、あじはいいです",
    "furigana": "この料理[りょうり]は見[み]た目[め]は悪[わる]いですが、味[あじ]はいいです",
    "translation": "This dish looks bad, but it tastes good.",
    "distractors": ["This dish looks bad, and it tastes bad too.", "This dish looks good, but it tastes bad."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "料理", "furigana": "料理[りょうり]", "en": "dish" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "見た目", "furigana": "見[み]た目[め]", "en": "appearance" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "悪い", "furigana": "悪[わる]い", "en": "bad" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "味", "furigana": "味[あじ]", "en": "taste" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "匂い", "furigana": "匂[にお]い", "en": "smell" },
      { "ja": "いい", "furigana": "いい", "en": "good " }
    ]
  },
  {
    "kanji": "どんなに疲れていても、歯を磨いてから寝ます",
    "kana": "どんなにつかれていても、はをみがいてからねます",
    "furigana": "どんなに疲[つか]れていても、歯[は]を磨[みが]いてから寝[ね]ます",
    "translation": "No matter how tired I am, I go to bed after brushing my teeth.",
    "distractors": ["No matter how tired I am, I go to bed without brushing my teeth.", "No matter how busy I am, I go to bed after brushing my teeth."],
    "wordBank": [
      { "ja": "どんなに", "furigana": "どんなに", "en": "no matter how" },
      { "ja": "疲れていても", "furigana": "疲[つか]れていても", "en": "even if I am tired" },
      { "ja": "歯", "furigana": "歯[は]", "en": "teeth" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "磨いて", "furigana": "磨[みが]いて", "en": "brush" },
      { "ja": "から", "furigana": "から", "en": "after" },
      { "ja": "寝ます", "furigana": "寝[ね]ます", "en": "sleep" },
      { "ja": "元気でも", "furigana": "元気[げんき]でも", "en": "even if healthy " },
      { "ja": "起きます", "furigana": "起[お]きます", "en": "wake up " }
    ]
  },
  {
    "kanji": "窓を開けたまま寝てしまいました",
    "kana": "まどをあけたままねてしまいました",
    "furigana": "窓[まど]を開[あ]けたまま寝[ね]てしまいました",
    "translation": "I fell asleep with the window open.",
    "distractors": ["I fell asleep with the window closed.", "I fell asleep with the TV on."],
    "wordBank": [
      { "ja": "窓", "furigana": "窓[まど]", "en": "window" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "開けた", "furigana": "開[あ]けた", "en": "opened" },
      { "ja": "まま", "furigana": "まま", "en": "as is / left in that state" },
      { "ja": "寝てしまいました", "furigana": "寝[ね]てしまいました", "en": "ended up falling asleep" },
      { "ja": "閉めた", "furigana": "閉[し]めた", "en": "closed " },
      { "ja": "起きてしまいました", "furigana": "起[お]きてしまいました", "en": "ended up waking " }
    ]
  },
  {
    "kanji": "子供は母親のそばから離れません",
    "kana": "こどもはははおやのそばからはなれません",
    "furigana": "子供[こども]は母親[ははおや]のそばから離[はな]れません",
    "translation": "The child won't leave his mother's side.",
    "distractors": ["The child won't leave his father's side.", "The child left his mother's side."],
    "wordBank": [
      { "ja": "子供", "furigana": "子供[こども]", "en": "child" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "母親", "furigana": "母親[ははおや]", "en": "mother" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "そば", "furigana": "そば", "en": "side" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "離れません", "furigana": "離[はな]れません", "en": "won't leave" },
      { "ja": "離れます", "furigana": "離[はな]れます", "en": "will leave" },
      { "ja": "父親", "furigana": "父親[ちちおや]", "en": "father" }
    ]
  },
  {
    "kanji": "この小説は読めば読むほど面白いです",
    "kana": "このしょうせつはよめばよむほどおもしろいです",
    "furigana": "この小説[しょうせつ]は読[よ]めば読[よ]むほど面白[おもしろ]いです",
    "translation": "The more you read this novel, the more interesting it becomes.",
    "distractors": ["The more you read this novel, the more boring it becomes.", "The more you read that novel, the more interesting it becomes."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "小説", "furigana": "小説[しょうせつ]", "en": "novel" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "読めば", "furigana": "読[よ]めば", "en": "if you read" },
      { "ja": "読むほど", "furigana": "読[よ]むほど", "en": "the more you read" },
      { "ja": "面白い", "furigana": "面白[おもしろ]い", "en": "interesting" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "つまらない", "furigana": "つまらない", "en": "boring " },
      { "ja": "書けば", "furigana": "書[か]けば", "en": "if you write" }
    ]
  },
  {
    "kanji": "彼は私の話を全然聞いてくれません",
    "kana": "かれはわたしのはなしをぜんぜんきいてくれません",
    "furigana": "彼[かれ]は私[わたし]の話[はなし]を全然[ぜんぜん]聞[き]いてくれません",
    "translation": "He doesn't listen to what I say at all.",
    "distractors": ["He always listens to what I say.", "He doesn't listen to what she says at all."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "私", "furigana": "私[わたし]", "en": "my" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "話", "furigana": "話[はなし]", "en": "talk / story" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "全然", "furigana": "全然[ぜんぜん]", "en": "not at all" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "listen" },
      { "ja": "くれません", "furigana": "くれません", "en": "doesn't do for me" },
      { "ja": "くれます", "furigana": "くれます", "en": "does do for me" },
      { "ja": "話します", "furigana": "話[はな]します", "en": "speak" }
    ]
  },
  {
    "kanji": "授業に遅れたので、先生に謝りました",
    "kana": "じゅぎょうにおくれたので、せんせいにあやまりました",
    "furigana": "授業[じゅぎょう]に遅[おく]れたので、先生[せんせい]に謝[あやま]りました",
    "translation": "Since I was late for class, I apologized to the teacher.",
    "distractors": ["Since I was late for class, I thanked the teacher.", "Since I was late for work, I apologized to the teacher."],
    "wordBank": [
      { "ja": "授業", "furigana": "授業[じゅぎょう]", "en": "class" },
      { "ja": "に", "furigana": "に", "en": "for" },
      { "ja": "遅れた", "furigana": "遅[おく]れた", "en": "was late" },
      { "ja": "ので", "furigana": "ので", "en": "because" },
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "謝りました", "furigana": "謝[あやま]りました", "en": "apologized" },
      { "ja": "間に合った", "furigana": "間[ま]に合[あ]った", "en": "was in time " },
      { "ja": "怒りました", "furigana": "怒[おこ]りました", "en": "got angry " }
    ]
  },
  {
    "kanji": "その件については、まだ何も決まっていません",
    "kana": "そのけんについては、まだなにもきまっていません",
    "furigana": "その件[けん]については、まだ何[なに]も決[き]まっていません",
    "translation": "Nothing has been decided about that matter yet.",
    "distractors": ["Everything has already been decided about that matter.", "Nothing has been decided about this matter yet."],
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "that" },
      { "ja": "件", "furigana": "件[けん]", "en": "matter" },
      { "ja": "について", "furigana": "について", "en": "about" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "まだ", "furigana": "まだ", "en": "yet" },
      { "ja": "何も", "furigana": "何[なに]も", "en": "nothing" },
      { "ja": "決まっていません", "furigana": "決[き]まっていません", "en": "has not been decided" },
      { "ja": "決まりました", "furigana": "決[き]まりました", "en": "was decided" },
      { "ja": "もう", "furigana": "もう", "en": "already " }
    ]
  },
  {
    "kanji": "雨が降らないうちに、買い物に行きましょう",
    "kana": "あめがふらないうちに、かいものにいきましょう",
    "furigana": "雨[あめ]が降[ふ]らないうちに、買[か]い物[もの]に行[い]きましょう",
    "translation": "Let's go shopping before it starts raining.",
    "distractors": ["Let's go shopping after it starts raining.", "Let's go home before it starts raining."],
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降らない", "furigana": "降[ふ]らない", "en": "doesn't fall" },
      { "ja": "うちに", "furigana": "うちに", "en": "before / while" },
      { "ja": "買い物", "furigana": "買[か]い物[もの]", "en": "shopping" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "行きましょう", "furigana": "行[い]きましょう", "en": "let's go" },
      { "ja": "降ってから", "furigana": "降[ふ]ってから", "en": "after it rains " },
      { "ja": "散歩", "furigana": "散歩[さんぽ]", "en": "walk" }
    ]
  },
  {
    "kanji": "彼女は料理だけでなく、掃除も上手です",
    "kana": "かのじょはりょうりだけでなく、そうじもじょうずです",
    "furigana": "彼女[かのじょ]は料理[りょうり]だけでなく、掃除[そうじ]も上手[じょうず]です",
    "translation": "She is good not only at cooking but also at cleaning.",
    "distractors": ["She is good at cooking but not at cleaning.", "He is good not only at cooking but also at cleaning."],
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "she" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "料理", "furigana": "料理[りょうり]", "en": "cooking" },
      { "ja": "だけでなく", "furigana": "だけでなく", "en": "not only" },
      { "ja": "掃除", "furigana": "掃除[そうじ]", "en": "cleaning" },
      { "ja": "も", "furigana": "も", "en": "also" },
      { "ja": "上手", "furigana": "上手[じょうず]", "en": "good at" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "下手", "furigana": "下手[へた]", "en": "bad at " },
      { "ja": "しか", "furigana": "しか", "en": "only" }
    ]
  },
  {
    "kanji": "せっかく来たのだから、ゆっくりしていってください",
    "kana": "せっかくきたのだから、ゆっくりしていってください",
    "furigana": "せっかく来[き]たのだから、ゆっくりしていってください",
    "translation": "Since you came all this way, please take your time.",
    "distractors": ["Since you came all this way, please go home soon.", "Since you are busy, please take your time."],
    "wordBank": [
      { "ja": "せっかく", "furigana": "せっかく", "en": "going to the trouble" },
      { "ja": "来た", "furigana": "来[き]た", "en": "came" },
      { "ja": "の", "furigana": "の", "en": "nominalizer" },
      { "ja": "だから", "furigana": "だから", "en": "because" },
      { "ja": "ゆっくり", "furigana": "ゆっくり", "en": "slowly / relax" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "いって", "furigana": "いって", "en": "go" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "急いで", "furigana": "急[いそ]いで", "en": "hurriedly " },
      { "ja": "帰って", "furigana": "帰[かえ]って", "en": "return " }
    ]
  },
  {
    "kanji": "薬を飲んだら、熱が下がりました",
    "kana": "くすりをのんだら、ねつがさがりました",
    "furigana": "薬[くすり]を飲[の]んだら、熱[ねつ]が下[さ]がりました",
    "translation": "After taking the medicine, my fever went down.",
    "distractors": ["After taking the medicine, my fever went up.", "After taking the medicine, my headache went away."],
    "wordBank": [
      { "ja": "薬", "furigana": "薬[くすり]", "en": "medicine" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "飲んだら", "furigana": "飲[の]んだら", "en": "after taking" },
      { "ja": "熱", "furigana": "熱[ねつ]", "en": "fever" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "下がりました", "furigana": "下[さ]がりました", "en": "went down" },
      { "ja": "上がりました", "furigana": "上[あ]がりました", "en": "went up " },
      { "ja": "飲まなかったら", "furigana": "飲[の]まなかったら", "en": "if I hadn't taken" }
    ]
  },
  {
    "kanji": "あの先生は厳しいですが、とてもいい人です",
    "kana": "あのせんせいはきびしいですが、とてもいいひとです",
    "furigana": "あの先生[せんせい]は厳[きび]しいですが、とてもいい人[ひと]です",
    "translation": "That teacher is strict, but a very good person.",
    "distractors": ["That teacher is strict and a bad person.", "That teacher is not strict, but a very good person."],
    "wordBank": [
      { "ja": "あの", "furigana": "あの", "en": "that" },
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "厳しい", "furigana": "厳[きび]しい", "en": "strict" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "とても", "furigana": "とても", "en": "very" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "人", "furigana": "人[ひと]", "en": "person" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "優しい", "furigana": "優[やさ]しい", "en": "kind " },
      { "ja": "悪い", "furigana": "悪[わる]い", "en": "bad " }
    ]
  },
  {
    "kanji": "彼は何も言わないで、部屋を出て行きました",
    "kana": "かれはなにもいわないで、へやをでていきました",
    "furigana": "彼[かれ]は何[なに]も言[い]わないで、部屋[へや]を出[で]て行[い]きました",
    "translation": "He left the room without saying anything.",
    "distractors": ["He left the room after saying something.", "She left the room without saying anything."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "何も", "furigana": "何[なに]も", "en": "nothing" },
      { "ja": "言わないで", "furigana": "言[い]わないで", "en": "without saying" },
      { "ja": "部屋", "furigana": "部屋[へや]", "en": "room" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "出て", "furigana": "出[で]て", "en": "exit" },
      { "ja": "行きました", "furigana": "行[い]きました", "en": "went" },
      { "ja": "言って", "furigana": "言[い]って", "en": "say" },
      { "ja": "入って", "furigana": "入[はい]って", "en": "enter " }
    ]
  },
  {
    "kanji": "この問題は難しすぎて、誰も解けません",
    "kana": "このもんだいはむずかしすぎて、だれもとけません",
    "furigana": "この問題[もんだい]は難[むずか]しすぎて、誰[だれ]も解[と]けません",
    "translation": "This problem is too difficult, so no one can solve it.",
    "distractors": ["This problem is too easy, so everyone can solve it.", "This problem is too difficult, but everyone can solve it."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "問題", "furigana": "問題[もんだい]", "en": "problem" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "難しすぎて", "furigana": "難[むずか]しすぎて", "en": "too difficult" },
      { "ja": "誰も", "furigana": "誰[だれ]も", "en": "no one" },
      { "ja": "解けません", "furigana": "解[と]けません", "en": "cannot solve" },
      { "ja": "簡単すぎて", "furigana": "簡単[かんたん]すぎて", "en": "too easy " },
      { "ja": "解けます", "furigana": "解[と]けます", "en": "can solve" }
    ]
  },
  {
    "kanji": "日本ではお辞儀をするのが礼儀とされています",
    "kana": "にほんではおじぎをするのがれいぎとされています",
    "furigana": "日本[にほん]ではお辞儀[じぎ]をするのが礼儀[れいぎ]とされています",
    "translation": "In Japan, bowing is considered good manners.",
    "distractors": ["In Japan, bowing is considered rude.", "In America, bowing is considered good manners."],
    "wordBank": [
      { "ja": "日本", "furigana": "日本[にほん]", "en": "Japan" },
      { "ja": "では", "furigana": "では", "en": "in" },
      { "ja": "お辞儀", "furigana": "お辞儀[じぎ]", "en": "bow" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "する", "furigana": "する", "en": "to do" },
      { "ja": "の", "furigana": "の", "en": "nominalizer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "礼儀", "furigana": "礼儀[れいぎ]", "en": "manners" },
      { "ja": "と", "furigana": "と", "en": "as" },
      { "ja": "されています", "furigana": "されています", "en": "is considered" },
      { "ja": "失礼", "furigana": "失礼[しつれい]", "en": "rudeness " },
      { "ja": "握手", "furigana": "握手[あくしゅ]", "en": "handshake" }
    ]
  },
  {
    "kanji": "私は彼に嘘をつかれて、とても悲しかったです",
    "kana": "わたしはかれにうそをつかれて、とてもかなしかったです",
    "furigana": "私[わたし]は彼[かれ]に嘘[うそ]をつかれて、とても悲[かな]しかったです",
    "translation": "I was lied to by him, and I was very sad.",
    "distractors": ["I lied to him, and I was very sad.", "I was lied to by him, and I was very angry."],
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "彼", "furigana": "彼[かれ]", "en": "him" },
      { "ja": "に", "furigana": "に", "en": "by" },
      { "ja": "嘘", "furigana": "嘘[うそ]", "en": "lie" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "つかれて", "furigana": "つかれて", "en": "was lied to" },
      { "ja": "とても", "furigana": "とても", "en": "very" },
      { "ja": "悲しかった", "furigana": "悲[かな]しかった", "en": "was sad" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "嬉しかった", "furigana": "嬉[うれ]しかった", "en": "was happy " },
      { "ja": "ついて", "furigana": "ついて", "en": "told (a lie)" }
    ]
  },
  {
    "kanji": "掃除が面倒なら、ロボットにやらせたらどうですか",
    "kana": "そうじがめんどうなら、ロボットにやらせたらどうですか",
    "furigana": "掃除[そうじ]が面倒[めんどう]なら、ロボットにやらせたらどうですか",
    "translation": "If cleaning is a hassle, why don't you have a robot do it?",
    "distractors": ["If cleaning is easy, why don't you have a robot do it?", "If cleaning is a hassle, why don't you do it yourself?"],
    "wordBank": [
      { "ja": "掃除", "furigana": "掃除[そうじ]", "en": "cleaning" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "面倒", "furigana": "面倒[めんどう]", "en": "hassle" },
      { "ja": "なら", "furigana": "なら", "en": "if" },
      { "ja": "ロボット", "furigana": "ロボット", "en": "robot" },
      { "ja": "に", "furigana": "に", "en": "to / by" },
      { "ja": "やらせたら", "furigana": "やらせたら", "en": "if you let (it) do" },
      { "ja": "どう", "furigana": "どう", "en": "how" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "簡単", "furigana": "簡単[かんたん]", "en": "easy " },
      { "ja": "自分で", "furigana": "自分[じぶん]で", "en": "by yourself " }
    ]
  },
  {
    "kanji": "彼は日本語が話せるだけでなく、中国語も話せます",
    "kana": "かれはにほんごがはなせるだけでなく、ちゅうごくごもはなせます",
    "furigana": "彼[かれ]は日本語[にほんご]が話[はな]せるだけでなく、中国語[ちゅうごくご]も話[はな]せます",
    "translation": "He can speak not only Japanese but also Chinese.",
    "distractors": ["He can speak Japanese but not Chinese.", "She can speak not only Japanese but also Chinese."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "話せる", "furigana": "話[はな]せる", "en": "can speak" },
      { "ja": "だけでなく", "furigana": "だけでなく", "en": "not only" },
      { "ja": "中国語", "furigana": "中国語[ちゅうごくご]", "en": "Chinese" },
      { "ja": "も", "furigana": "も", "en": "also" },
      { "ja": "話せます", "furigana": "話[はな]せます", "en": "can speak" },
      { "ja": "話せません", "furigana": "話[はな]せません", "en": "cannot speak" },
      { "ja": "しか", "furigana": "しか", "en": "only" }
    ]
  },
  {
    "kanji": "お金が足りないので、少し貸してもらえませんか",
    "kana": "おかねがたりないので、すこしかしてもらえませんか",
    "furigana": "お金[かね]が足[た]りないので、少[すこ]し貸[か]してもらえませんか",
    "translation": "I don't have enough money, so could you lend me a little?",
    "distractors": ["I have enough money, so could you lend me a little?", "I don't have enough money, so could you pay for me?"],
    "wordBank": [
      { "ja": "お金", "furigana": "お金[かね]", "en": "money" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "足りない", "furigana": "足[た]りない", "en": "not enough" },
      { "ja": "ので", "furigana": "ので", "en": "because" },
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "貸して", "furigana": "貸[か]して", "en": "lend" },
      { "ja": "もらえませんか", "furigana": "もらえませんか", "en": "could you do for me?" },
      { "ja": "足りる", "furigana": "足[た]りる", "en": "is enough " },
      { "ja": "借りて", "furigana": "借[か]りて", "en": "borrow " }
    ]
  },
  {
    "kanji": "先輩に相談したら、いいアドバイスをもらいました",
    "kana": "せんぱいにそうだんしたら、いいアドバイスをもらいました",
    "furigana": "先輩[せんぱい]に相談[そうだん]したら、いいアドバイスをもらいました",
    "translation": "When I consulted my senior, I got good advice.",
    "distractors": ["When I consulted my senior, I gave good advice.", "When I consulted my teacher, I got good advice."],
    "wordBank": [
      { "ja": "先輩", "furigana": "先輩[せんぱい]", "en": "senior" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "相談したら", "furigana": "相談[そうだん]したら", "en": "when I consulted" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "アドバイス", "furigana": "アドバイス", "en": "advice" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "もらいました", "furigana": "もらいました", "en": "received" },
      { "ja": "あげました", "furigana": "あげました", "en": "gave " },
      { "ja": "悪い", "furigana": "悪[わる]い", "en": "bad " }
    ]
  },
  {
    "kanji": "彼女は怒りっぽいですが、実は優しいです",
    "kana": "かのじょはおこりっぽいですが、じつはやさしいです",
    "furigana": "彼女[かのじょ]は怒[おこ]りっぽいですが、実[じつ]は優[やさ]しいです",
    "translation": "She seems short-tempered, but actually she is kind.",
    "distractors": ["She seems short-tempered, and actually she is unkind.", "He seems short-tempered, but actually he is kind."],
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "she" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "怒りっぽい", "furigana": "怒[おこ]りっぽい", "en": "short-tempered" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "実は", "furigana": "実[じつ]は", "en": "actually" },
      { "ja": "優しい", "furigana": "優[やさ]しい", "en": "kind" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "優しいっぽい", "furigana": "優[やさ]しいっぽい", "en": "seems kind" },
      { "ja": "厳しい", "furigana": "厳[きび]しい", "en": "strict " }
    ]
  },
  {
    "kanji": "この仕事を終わらせるには、あと二日かかります",
    "kana": "このしごとをおわらせるには、あとふつかかかります",
    "furigana": "この仕事[しごと]を終[お]わらせるには、あと二日[ふつか]かかります",
    "translation": "It will take two more days to finish this job.",
    "distractors": ["It will take one more day to finish this job.", "It will take two more days to start this job."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "仕事", "furigana": "仕事[しごと]", "en": "job" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "終わらせる", "furigana": "終[お]わらせる", "en": "to finish" },
      { "ja": "には", "furigana": "には", "en": "in order to" },
      { "ja": "あと", "furigana": "あと", "en": "more" },
      { "ja": "二日", "furigana": "二日[ふつか]", "en": "two days" },
      { "ja": "かかります", "furigana": "かかります", "en": "takes" },
      { "ja": "始める", "furigana": "始[はじ]める", "en": "to start " },
      { "ja": "三日", "furigana": "三日[みっか]", "en": "three days" }
    ]
  },
  {
    "kanji": "先生の説明は分かりやすかったです",
    "kana": "せんせいのせつめいはわかりやすかったです",
    "furigana": "先生[せんせい]の説明[せつめい]は分[わ]かりやすかったです",
    "translation": "The teacher's explanation was easy to understand.",
    "distractors": ["The teacher's explanation was hard to understand.", "The teacher's question was easy to understand."],
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "説明", "furigana": "説明[せつめい]", "en": "explanation" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "分かりやすかった", "furigana": "分[わ]かりやすかった", "en": "was easy to understand" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "分かりにくかった", "furigana": "分[わ]かりにくかった", "en": "was hard to understand " },
      { "ja": "分かりやすい", "furigana": "分[わ]かりやすい", "en": "is easy to understand" }
    ]
  },
  {
    "kanji": "今日は早く帰ろうと思ったのに、残業になりました",
    "kana": "きょうははやくかえろうとおもったのに、ざんぎょうになりました",
    "furigana": "今日[きょう]は早[はや]く帰[かえ]ろうと思[おも]ったのに、残業[ざんぎょう]になりました",
    "translation": "Even though I thought I would go home early today, I ended up working overtime.",
    "distractors": ["Because I thought I would go home early today, I ended up working overtime.", "Even though I thought I would go home late today, I ended up working overtime."],
    "wordBank": [
      { "ja": "今日", "furigana": "今日[きょう]", "en": "today" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "帰ろう", "furigana": "帰[かえ]ろう", "en": "let's go home / I will go home" },
      { "ja": "と", "furigana": "と", "en": "quotation particle" },
      { "ja": "思った", "furigana": "思[おも]った", "en": "thought" },
      { "ja": "のに", "furigana": "のに", "en": "even though" },
      { "ja": "残業", "furigana": "残業[ざんぎょう]", "en": "overtime" },
      { "ja": "に", "furigana": "に", "en": "into" },
      { "ja": "なりました", "furigana": "なりました", "en": "became" },
      { "ja": "遅く", "furigana": "遅[おそ]く", "en": "late " },
      { "ja": "から", "furigana": "から", "en": "because" }
    ]
  },
  {
    "kanji": "母は私が大学に行くのを反対しています",
    "kana": "はははわたしがだいがくにいくのをはんたいしています",
    "furigana": "母[はは]は私[わたし]が大学[だいがく]に行[い]くのを反対[はんたい]しています",
    "translation": "My mother is against me going to university.",
    "distractors": ["My mother is in favour of me going to university.", "My father is against me going to university."],
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "大学", "furigana": "大学[だいがく]", "en": "university" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "行く", "furigana": "行[い]く", "en": "go" },
      { "ja": "の", "furigana": "の", "en": "nominalizer" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "反対しています", "furigana": "反対[はんたい]しています", "en": "is against" },
      { "ja": "賛成しています", "furigana": "賛成[さんせい]しています", "en": "is in favor " },
      { "ja": "高校", "furigana": "高校[こうこう]", "en": "high school" }
    ]
  },
  {
    "kanji": "このカメラは軽くて持ちやすいです",
    "kana": "このカメラはかるくてもちやすいです",
    "furigana": "このカメラは軽[かる]くて持[も]ちやすいです",
    "translation": "This camera is light and easy to carry.",
    "distractors": ["This camera is heavy and easy to carry.", "This camera is light but hard to carry."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "カメラ", "furigana": "カメラ", "en": "camera" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "軽くて", "furigana": "軽[かる]くて", "en": "light" },
      { "ja": "持ちやすい", "furigana": "持[も]ちやすい", "en": "easy to carry" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "重くて", "furigana": "重[おも]くて", "en": "heavy " },
      { "ja": "持ちにくい", "furigana": "持[も]ちにくい", "en": "hard to carry " }
    ]
  },
  {
    "kanji": "あの店はいつも込んでいるので、予約したほうがいいです",
    "kana": "あのみせはいつもこんでいるので、よやくしたほうがいいです",
    "furigana": "あの店[みせ]はいつも込[こ]んでいるので、予約[よやく]したほうがいいです",
    "translation": "That restaurant is always crowded, so it's better to make a reservation.",
    "distractors": ["That restaurant is always empty, so it's better to make a reservation.", "That restaurant is always crowded, so it's better not to make a reservation."],
    "wordBank": [
      { "ja": "あの", "furigana": "あの", "en": "that" },
      { "ja": "店", "furigana": "店[みせ]", "en": "restaurant" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いつも", "furigana": "いつも", "en": "always" },
      { "ja": "込んでいる", "furigana": "込[こ]んでいる", "en": "is crowded" },
      { "ja": "ので", "furigana": "ので", "en": "because" },
      { "ja": "予約した", "furigana": "予約[よやく]した", "en": "made a reservation" },
      { "ja": "ほうが", "furigana": "ほうが", "en": "better to" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "空いている", "furigana": "空[あ]いている", "en": "is empty " },
      { "ja": "予約しない", "furigana": "予約[よやく]しない", "en": "not make a reservation " }
    ]
  },
  {
    "kanji": "ケーキを全部食べてしまいました",
    "kana": "ケーキをぜんぶたべてしまいました",
    "furigana": "ケーキを全部[ぜんぶ]食[た]べてしまいました",
    "translation": "I ended up eating the whole cake.",
    "distractors": ["I ended up eating half the cake.", "I saved the whole cake."],
    "pattern": "p18",
    "wordBank": [
      { "ja": "ケーキ", "furigana": "ケーキ", "en": "cake" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "全部", "furigana": "全部[ぜんぶ]", "en": "all" },
      { "ja": "食べて", "furigana": "食[た]べて", "en": "eat" },
      { "ja": "しまいました", "furigana": "しまいました", "en": "ended up" },
      { "ja": "飲んで", "furigana": "飲[の]んで", "en": "drink" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" }
    ]
  },
  {
    "kanji": "電車に遅れてしまいました",
    "kana": "でんしゃにおくれてしまいました",
    "furigana": "電車[でんしゃ]に遅[おく]れてしまいました",
    "translation": "I ended up being late for the train.",
    "distractors": ["I ended up being late for the bus.", "I caught the train in time."],
    "pattern": "p18",
    "wordBank": [
      { "ja": "電車", "furigana": "電車[でんしゃ]", "en": "train" },
      { "ja": "に", "furigana": "に", "en": "for" },
      { "ja": "遅れて", "furigana": "遅[おく]れて", "en": "be late" },
      { "ja": "しまいました", "furigana": "しまいました", "en": "ended up" },
      { "ja": "来て", "furigana": "来[き]て", "en": "come" },
      { "ja": "乗って", "furigana": "乗[の]って", "en": "board" }
    ]
  },
  {
    "kanji": "宿題を忘れてしまいました",
    "kana": "しゅくだいをわすれてしまいました",
    "furigana": "宿題[しゅくだい]を忘[わす]れてしまいました",
    "translation": "I ended up forgetting my homework.",
    "distractors": ["I ended up forgetting my textbook.", "I remembered my homework."],
    "pattern": "p18",
    "wordBank": [
      { "ja": "宿題", "furigana": "宿題[しゅくだい]", "en": "homework" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "忘れて", "furigana": "忘[わす]れて", "en": "forget" },
      { "ja": "しまいました", "furigana": "しまいました", "en": "ended up" },
      { "ja": "覚えて", "furigana": "覚[おぼ]えて", "en": "memorise" },
      { "ja": "出して", "furigana": "出[だ]して", "en": "hand in" }
    ]
  },
  {
    "kanji": "コーヒーをこぼしてしまいました",
    "kana": "コーヒーをこぼしてしまいました",
    "furigana": "コーヒーをこぼしてしまいました",
    "translation": "I ended up spilling the coffee.",
    "distractors": ["I ended up spilling the tea.", "I drank the coffee."],
    "pattern": "p18",
    "wordBank": [
      { "ja": "コーヒー", "furigana": "コーヒー", "en": "coffee" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "こぼして", "furigana": "こぼして", "en": "spill" },
      { "ja": "しまいました", "furigana": "しまいました", "en": "ended up" },
      { "ja": "飲んで", "furigana": "飲[の]んで", "en": "drink" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" }
    ]
  },
  {
    "kanji": "友達に言ってしまいました",
    "kana": "ともだちにいってしまいました",
    "furigana": "友達[ともだち]に言[い]ってしまいました",
    "translation": "I ended up telling my friend.",
    "distractors": ["I ended up telling my teacher.", "I never told my friend."],
    "pattern": "p18",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "言って", "furigana": "言[い]って", "en": "say" },
      { "ja": "しまいました", "furigana": "しまいました", "en": "ended up" },
      { "ja": "話して", "furigana": "話[はな]して", "en": "talk" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "ask" }
    ]
  },
  {
    "kanji": "少し休んだらどうですか",
    "kana": "すこしやすんだらどうですか",
    "furigana": "少[すこ]し休[やす]んだらどうですか",
    "translation": "How about resting a little?",
    "distractors": ["How about working a little?", "How about going home?"],
    "pattern": "p22",
    "wordBank": [
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "休んだら", "furigana": "休[やす]んだら", "en": "if you rest" },
      { "ja": "どう", "furigana": "どう", "en": "how" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "行ったら", "furigana": "行[い]ったら", "en": "if you go" },
      { "ja": "食べたら", "furigana": "食[た]べたら", "en": "if you eat" }
    ]
  },
  {
    "kanji": "先生に聞いたらどうですか",
    "kana": "せんせいにきいたらどうですか",
    "furigana": "先生[せんせい]に聞[き]いたらどうですか",
    "translation": "How about asking the teacher?",
    "distractors": ["How about asking your friend?", "How about not asking the teacher?"],
    "pattern": "p22",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "聞いたら", "furigana": "聞[き]いたら", "en": "if you ask" },
      { "ja": "どう", "furigana": "どう", "en": "how" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "話したら", "furigana": "話[はな]したら", "en": "if you talk" },
      { "ja": "頼んだら", "furigana": "頼[たの]んだら", "en": "if you ask (a favour)" }
    ]
  },
  {
    "kanji": "薬を飲んだらどうですか",
    "kana": "くすりをのんだらどうですか",
    "furigana": "薬[くすり]を飲[の]んだらどうですか",
    "translation": "How about taking some medicine?",
    "distractors": ["How about not taking any medicine?", "How about seeing the doctor?"],
    "pattern": "p22",
    "wordBank": [
      { "ja": "薬", "furigana": "薬[くすり]", "en": "medicine" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "飲んだら", "furigana": "飲[の]んだら", "en": "if you take" },
      { "ja": "どう", "furigana": "どう", "en": "how" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "食べたら", "furigana": "食[た]べたら", "en": "if you eat" },
      { "ja": "休んだら", "furigana": "休[やす]んだら", "en": "if you rest" }
    ]
  },
  {
    "kanji": "タクシーで行ったらどうですか",
    "kana": "タクシーでいったらどうですか",
    "furigana": "タクシーで行[い]ったらどうですか",
    "translation": "How about going by taxi?",
    "distractors": ["How about going by bus?", "How about walking?"],
    "pattern": "p22",
    "wordBank": [
      { "ja": "タクシー", "furigana": "タクシー", "en": "taxi" },
      { "ja": "で", "furigana": "で", "en": "by" },
      { "ja": "行ったら", "furigana": "行[い]ったら", "en": "if you go" },
      { "ja": "どう", "furigana": "どう", "en": "how" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "歩いたら", "furigana": "歩[ある]いたら", "en": "if you walk" },
      { "ja": "帰ったら", "furigana": "帰[かえ]ったら", "en": "if you go home" }
    ]
  },
  {
    "kanji": "もう一度話したらどうですか",
    "kana": "もういちどはなしたらどうですか",
    "furigana": "もう一度[いちど]話[はな]したらどうですか",
    "translation": "How about talking to them once more?",
    "distractors": ["How about talking to them tomorrow?", "How about not talking to them again?"],
    "pattern": "p22",
    "wordBank": [
      { "ja": "もう", "furigana": "もう", "en": "more" },
      { "ja": "一度", "furigana": "一度[いちど]", "en": "once" },
      { "ja": "話したら", "furigana": "話[はな]したら", "en": "if you talk" },
      { "ja": "どう", "furigana": "どう", "en": "how" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "聞いたら", "furigana": "聞[き]いたら", "en": "if you ask" },
      { "ja": "会ったら", "furigana": "会[あ]ったら", "en": "if you meet" }
    ]
  },
  {
    "kanji": "忘れないようにメモします",
    "kana": "わすれないようにメモします",
    "furigana": "忘[わす]れないようにメモします",
    "translation": "I make a note so that I don't forget.",
    "distractors": ["I make a note so that I don't lose it.", "I forget to make a note."],
    "pattern": "p30",
    "wordBank": [
      { "ja": "忘れない", "furigana": "忘[わす]れない", "en": "not forget" },
      { "ja": "ように", "furigana": "ように", "en": "so that" },
      { "ja": "メモ", "furigana": "メモ", "en": "note" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "覚える", "furigana": "覚[おぼ]える", "en": "memorise" },
      { "ja": "忘れる", "furigana": "忘[わす]れる", "en": "forget" }
    ]
  },
  {
    "kanji": "遅れないように家を早く出ます",
    "kana": "おくれないようにいえをはやくでます",
    "furigana": "遅[おく]れないように家[いえ]を早[はや]く出[で]ます",
    "translation": "I leave home early so as not to be late.",
    "distractors": ["I leave home late so as not to be late.", "I leave home early so as to be late."],
    "pattern": "p30",
    "wordBank": [
      { "ja": "遅れない", "furigana": "遅[おく]れない", "en": "not be late" },
      { "ja": "ように", "furigana": "ように", "en": "so as not to" },
      { "ja": "家", "furigana": "家[いえ]", "en": "house" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "出ます", "furigana": "出[で]ます", "en": "leave" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" },
      { "ja": "来ます", "furigana": "来[き]ます", "en": "come" }
    ]
  },
  {
    "kanji": "見えるように大きく書きます",
    "kana": "みえるようにおおきくかきます",
    "furigana": "見[み]えるように大[おお]きく書[か]きます",
    "translation": "I write large so that it can be seen.",
    "distractors": ["I write small so that it can be seen.", "I write large so that it can be read quickly."],
    "pattern": "p30",
    "wordBank": [
      { "ja": "見える", "furigana": "見[み]える", "en": "be visible" },
      { "ja": "ように", "furigana": "ように", "en": "so that" },
      { "ja": "大きく", "furigana": "大[おお]きく", "en": "large" },
      { "ja": "書きます", "furigana": "書[か]きます", "en": "write" },
      { "ja": "小さく", "furigana": "小[ちい]さく", "en": "small" },
      { "ja": "読みます", "furigana": "読[よ]みます", "en": "read" }
    ]
  },
  {
    "kanji": "間に合うように早く出ます",
    "kana": "まにあうようにはやくでます",
    "furigana": "間[ま]に合[あ]うように早[はや]く出[で]ます",
    "translation": "I leave early so as to be in time.",
    "distractors": ["I leave late so as to be in time.", "I leave early so as to be late."],
    "pattern": "p30",
    "wordBank": [
      { "ja": "間に", "furigana": "間[ま]に", "en": "in time" },
      { "ja": "合う", "furigana": "合[あ]う", "en": "fit" },
      { "ja": "ように", "furigana": "ように", "en": "so that" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "出ます", "furigana": "出[で]ます", "en": "leave" },
      { "ja": "遅く", "furigana": "遅[おそ]く", "en": "late" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" }
    ]
  },
  {
    "kanji": "日本語が上手になるように勉強します",
    "kana": "にほんごがじょうずになるようにべんきょうします",
    "furigana": "日本語[にほんご]が上手[じょうず]になるように勉強[べんきょう]します",
    "translation": "I study so that my Japanese improves.",
    "distractors": ["I study because my Japanese improved.", "I study so that my English improves."],
    "pattern": "p30",
    "wordBank": [
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "上手", "furigana": "上手[じょうず]", "en": "skilful" },
      { "ja": "に", "furigana": "に", "en": "into" },
      { "ja": "なる", "furigana": "なる", "en": "become" },
      { "ja": "ように", "furigana": "ように", "en": "so that" },
      { "ja": "勉強します", "furigana": "勉強[べんきょう]します", "en": "study" },
      { "ja": "下手", "furigana": "下手[へた]", "en": "poor at" },
      { "ja": "話します", "furigana": "話[はな]します", "en": "speak" }
    ]
  },
  {
    "kanji": "この問題は難しすぎます",
    "kana": "このもんだいはむずかしすぎます",
    "furigana": "この問題[もんだい]は難[むずか]しすぎます",
    "translation": "This problem is too difficult.",
    "distractors": ["This problem is too easy.", "That problem is too difficult."],
    "pattern": "p31",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "問題", "furigana": "問題[もんだい]", "en": "problem" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "難し", "furigana": "難[むずか]し", "en": "difficult" },
      { "ja": "すぎます", "furigana": "すぎます", "en": "too much" },
      { "ja": "易し", "furigana": "易[やさ]し", "en": "easy" },
      { "ja": "簡単", "furigana": "簡単[かんたん]", "en": "simple" }
    ]
  },
  {
    "kanji": "昨日は飲みすぎました",
    "kana": "きのうはのみすぎました",
    "furigana": "昨日[きのう]は飲[の]みすぎました",
    "translation": "I drank too much yesterday.",
    "distractors": ["I drank too little yesterday.", "I ate too much yesterday."],
    "pattern": "p31",
    "wordBank": [
      { "ja": "昨日", "furigana": "昨日[きのう]", "en": "yesterday" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "飲み", "furigana": "飲[の]み", "en": "drink" },
      { "ja": "すぎました", "furigana": "すぎました", "en": "too much" },
      { "ja": "食べ", "furigana": "食[た]べ", "en": "eat" },
      { "ja": "休み", "furigana": "休[やす]み", "en": "rest" }
    ]
  },
  {
    "kanji": "この服は高すぎます",
    "kana": "このふくはたかすぎます",
    "furigana": "この服[ふく]は高[たか]すぎます",
    "translation": "These clothes are too expensive.",
    "distractors": ["These clothes are too cheap.", "Those clothes are too expensive."],
    "pattern": "p31",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "服", "furigana": "服[ふく]", "en": "clothes" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "高", "furigana": "高[たか]", "en": "expensive" },
      { "ja": "すぎます", "furigana": "すぎます", "en": "too much" },
      { "ja": "安", "furigana": "安[やす]", "en": "cheap" },
      { "ja": "大き", "furigana": "大[おお]き", "en": "big" }
    ]
  },
  {
    "kanji": "食べすぎてお腹が痛いです",
    "kana": "たべすぎておなかがいたいです",
    "furigana": "食[た]べすぎてお腹[なか]が痛[いた]いです",
    "translation": "I ate too much and my stomach hurts.",
    "distractors": ["I ate too little and my stomach hurts.", "I ate too much and my head hurts."],
    "pattern": "p31",
    "wordBank": [
      { "ja": "食べ", "furigana": "食[た]べ", "en": "eat" },
      { "ja": "すぎて", "furigana": "すぎて", "en": "too much" },
      { "ja": "お腹", "furigana": "お腹[なか]", "en": "stomach" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "痛い", "furigana": "痛[いた]い", "en": "painful" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "飲み", "furigana": "飲[の]み", "en": "drink" },
      { "ja": "寝", "furigana": "寝[ね]", "en": "sleep" }
    ]
  },
  {
    "kanji": "この本は長すぎます",
    "kana": "このほんはながすぎます",
    "furigana": "この本[ほん]は長[なが]すぎます",
    "translation": "This book is too long.",
    "distractors": ["This book is too short.", "This film is too long."],
    "pattern": "p31",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "長", "furigana": "長[なが]", "en": "long" },
      { "ja": "すぎます", "furigana": "すぎます", "en": "too much" },
      { "ja": "短", "furigana": "短[みじか]", "en": "short" },
      { "ja": "重", "furigana": "重[おも]", "en": "heavy" }
    ]
  },
  {
    "kanji": "先に昼ご飯を食べておきます",
    "kana": "さきにひるごはんをたべておきます",
    "furigana": "先[さき]に昼[ひる]ご飯[はん]を食[た]べておきます",
    "translation": "I'll eat lunch beforehand.",
    "distractors": ["I'll eat lunch later.", "I'll eat dinner beforehand."],
    "pattern": "p32",
    "wordBank": [
      { "ja": "先", "furigana": "先[さき]", "en": "beforehand" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "昼", "furigana": "昼[ひる]", "en": "noon" },
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べて", "furigana": "食[た]べて", "en": "eat" },
      { "ja": "おきます", "furigana": "おきます", "en": "do in advance" },
      { "ja": "飲んで", "furigana": "飲[の]んで", "en": "drink" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" }
    ]
  },
  {
    "kanji": "窓を開けておきます",
    "kana": "まどをあけておきます",
    "furigana": "窓[まど]を開[あ]けておきます",
    "translation": "I'll leave the window open.",
    "distractors": ["I'll leave the window closed.", "I'll leave the door open."],
    "pattern": "p32",
    "wordBank": [
      { "ja": "窓", "furigana": "窓[まど]", "en": "window" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "開けて", "furigana": "開[あ]けて", "en": "open" },
      { "ja": "おきます", "furigana": "おきます", "en": "do in advance" },
      { "ja": "閉めて", "furigana": "閉[し]めて", "en": "close" },
      { "ja": "消して", "furigana": "消[け]して", "en": "turn off" }
    ]
  },
  {
    "kanji": "ホテルを予約しておきます",
    "kana": "ホテルをよやくしておきます",
    "furigana": "ホテルを予約[よやく]しておきます",
    "translation": "I'll book the hotel in advance.",
    "distractors": ["I'll book the hotel later.", "I'll book the flight in advance."],
    "pattern": "p32",
    "wordBank": [
      { "ja": "ホテル", "furigana": "ホテル", "en": "hotel" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "予約", "furigana": "予約[よやく]", "en": "reservation" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "おきます", "furigana": "おきます", "en": "do in advance" },
      { "ja": "探して", "furigana": "探[さが]して", "en": "look for" },
      { "ja": "決めて", "furigana": "決[き]めて", "en": "decide" }
    ]
  },
  {
    "kanji": "電気を消しておきます",
    "kana": "でんきをけしておきます",
    "furigana": "電気[でんき]を消[け]しておきます",
    "translation": "I'll turn the light off.",
    "distractors": ["I'll leave the light on.", "I'll turn the TV off."],
    "pattern": "p32",
    "wordBank": [
      { "ja": "電気", "furigana": "電気[でんき]", "en": "light" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "消して", "furigana": "消[け]して", "en": "turn off" },
      { "ja": "おきます", "furigana": "おきます", "en": "do in advance" },
      { "ja": "つけて", "furigana": "つけて", "en": "turn on" },
      { "ja": "開けて", "furigana": "開[あ]けて", "en": "open" }
    ]
  },
  {
    "kanji": "資料を準備しておきます",
    "kana": "しりょうをじゅんびしておきます",
    "furigana": "資料[しりょう]を準備[じゅんび]しておきます",
    "translation": "I'll prepare the materials in advance.",
    "distractors": ["I'll prepare the materials later.", "I'll read the materials in advance."],
    "pattern": "p32",
    "wordBank": [
      { "ja": "資料", "furigana": "資料[しりょう]", "en": "materials" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "準備", "furigana": "準備[じゅんび]", "en": "preparation" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "おきます", "furigana": "おきます", "en": "do in advance" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" },
      { "ja": "読んで", "furigana": "読[よ]んで", "en": "read" }
    ]
  },
  {
    "kanji": "窓が開けてあります",
    "kana": "まどがあけてあります",
    "furigana": "窓[まど]が開[あ]けてあります",
    "translation": "The window has been left open.",
    "distractors": ["The window has been left closed.", "The door has been left open."],
    "pattern": "p33",
    "wordBank": [
      { "ja": "窓", "furigana": "窓[まど]", "en": "window" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "開けて", "furigana": "開[あ]けて", "en": "open" },
      { "ja": "あります", "furigana": "あります", "en": "has been" },
      { "ja": "閉めて", "furigana": "閉[し]めて", "en": "close" },
      { "ja": "おきます", "furigana": "おきます", "en": "do in advance" }
    ]
  },
  {
    "kanji": "テーブルに花が置いてあります",
    "kana": "テーブルにはながおいてあります",
    "furigana": "テーブルに花[はな]が置[お]いてあります",
    "translation": "There are flowers on the table.",
    "distractors": ["There are flowers in the garden.", "There are books on the table."],
    "pattern": "p33",
    "wordBank": [
      { "ja": "テーブル", "furigana": "テーブル", "en": "table" },
      { "ja": "に", "furigana": "に", "en": "on" },
      { "ja": "花", "furigana": "花[はな]", "en": "flower" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "置いて", "furigana": "置[お]いて", "en": "put" },
      { "ja": "あります", "furigana": "あります", "en": "has been" },
      { "ja": "飾って", "furigana": "飾[かざ]って", "en": "decorate" },
      { "ja": "買って", "furigana": "買[か]って", "en": "buy" }
    ]
  },
  {
    "kanji": "部屋に机が置いてあります",
    "kana": "へやにつくえがおいてあります",
    "furigana": "部屋[へや]に机[つくえ]が置[お]いてあります",
    "translation": "There is a desk in the room.",
    "distractors": ["There is a bed in the room.", "There is a desk in the office."],
    "pattern": "p33",
    "wordBank": [
      { "ja": "部屋", "furigana": "部屋[へや]", "en": "room" },
      { "ja": "に", "furigana": "に", "en": "in" },
      { "ja": "机", "furigana": "机[つくえ]", "en": "desk" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "置いて", "furigana": "置[お]いて", "en": "put" },
      { "ja": "あります", "furigana": "あります", "en": "has been" },
      { "ja": "椅子", "furigana": "椅[い]子", "en": "chair" },
      { "ja": "入って", "furigana": "入[はい]って", "en": "enter" }
    ]
  },
  {
    "kanji": "冷蔵庫にビールが入れてあります",
    "kana": "れいぞうこにビールがいれてあります",
    "furigana": "冷蔵庫[れいぞうこ]にビールが入[い]れてあります",
    "translation": "There is beer in the fridge.",
    "distractors": ["There is wine in the fridge.", "There is beer in the cupboard."],
    "pattern": "p33",
    "wordBank": [
      { "ja": "冷蔵庫", "furigana": "冷蔵庫[れいぞうこ]", "en": "fridge" },
      { "ja": "に", "furigana": "に", "en": "in" },
      { "ja": "ビール", "furigana": "ビール", "en": "beer" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "入れて", "furigana": "入[い]れて", "en": "put in" },
      { "ja": "あります", "furigana": "あります", "en": "has been" },
      { "ja": "飲んで", "furigana": "飲[の]んで", "en": "drink" },
      { "ja": "出して", "furigana": "出[だ]して", "en": "take out" }
    ]
  },
  {
    "kanji": "黒板に字が書いてあります",
    "kana": "こくばんにじがかいてあります",
    "furigana": "黒板[こくばん]に字[じ]が書[か]いてあります",
    "translation": "There is writing on the blackboard.",
    "distractors": ["There is writing on the whiteboard.", "There is a picture on the blackboard."],
    "pattern": "p33",
    "wordBank": [
      { "ja": "黒板", "furigana": "黒板[こくばん]", "en": "blackboard" },
      { "ja": "に", "furigana": "に", "en": "on" },
      { "ja": "字", "furigana": "字[じ]", "en": "character" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "書いて", "furigana": "書[か]いて", "en": "write" },
      { "ja": "あります", "furigana": "あります", "en": "has been" },
      { "ja": "消して", "furigana": "消[け]して", "en": "erase" },
      { "ja": "読んで", "furigana": "読[よ]んで", "en": "read" }
    ]
  },
  {
    "kanji": "時間があれば行きます",
    "kana": "じかんがあればいきます",
    "furigana": "時間[じかん]があれば行[い]きます",
    "translation": "If I have time, I'll go.",
    "distractors": ["If I have time, I won't go.", "If I have money, I'll go."],
    "pattern": "p34",
    "wordBank": [
      { "ja": "時間", "furigana": "時間[じかん]", "en": "time" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あれば", "furigana": "あれば", "en": "if there is" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" },
      { "ja": "来ます", "furigana": "来[き]ます", "en": "come" }
    ]
  },
  {
    "kanji": "雨が降れば試合は中止です",
    "kana": "あめがふればしあいはちゅうしです",
    "furigana": "雨[あめ]が降[ふ]れば試合[しあい]は中止[ちゅうし]です",
    "translation": "If it rains, the match is cancelled.",
    "distractors": ["If it rains, the match will be held.", "If it snows, the match is cancelled."],
    "pattern": "p34",
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降れば", "furigana": "降[ふ]れば", "en": "if it falls" },
      { "ja": "試合", "furigana": "試合[しあい]", "en": "match" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "中止", "furigana": "中止[ちゅうし]", "en": "cancellation" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "続きます", "furigana": "続[つづ]きます", "en": "continue" }
    ]
  },
  {
    "kanji": "安ければ買います",
    "kana": "やすければかいます",
    "furigana": "安[やす]ければ買[か]います",
    "translation": "If it is cheap, I'll buy it.",
    "distractors": ["If it is expensive, I'll buy it.", "If it is cheap, I won't buy it."],
    "pattern": "p34",
    "wordBank": [
      { "ja": "安ければ", "furigana": "安[やす]ければ", "en": "if it is cheap" },
      { "ja": "買います", "furigana": "買[か]います", "en": "buy" },
      { "ja": "高ければ", "furigana": "高[たか]ければ", "en": "if it is expensive" },
      { "ja": "売ります", "furigana": "売[う]ります", "en": "sell" }
    ]
  },
  {
    "kanji": "わかれば教えてください",
    "kana": "わかればおしえてください",
    "furigana": "わかれば教[おし]えてください",
    "translation": "If you understand, please tell me.",
    "distractors": ["If you don't understand, please tell me.", "If you understand, please write it down."],
    "pattern": "p34",
    "wordBank": [
      { "ja": "わかれば", "furigana": "わかれば", "en": "if you understand" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "tell" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "忘れれば", "furigana": "忘[わす]れれば", "en": "if you forget" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "ask" }
    ]
  },
  {
    "kanji": "お金があれば旅行します",
    "kana": "おかねがあればりょこうします",
    "furigana": "お金[かね]があれば旅行[りょこう]します",
    "translation": "If I had money, I would travel.",
    "distractors": ["If I had money, I wouldn't travel.", "If I had time, I would travel."],
    "pattern": "p34",
    "wordBank": [
      { "ja": "お金", "furigana": "お金[かね]", "en": "money" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あれば", "furigana": "あれば", "en": "if there is" },
      { "ja": "旅行します", "furigana": "旅行[りょこう]します", "en": "travel" },
      { "ja": "時間", "furigana": "時間[じかん]", "en": "time" },
      { "ja": "働きます", "furigana": "働[はたら]きます", "en": "work" }
    ]
  },
  {
    "kanji": "明日なら大丈夫です",
    "kana": "あしたならだいじょうぶです",
    "furigana": "明日[あした]なら大丈夫[だいじょうぶ]です",
    "translation": "Tomorrow would be fine.",
    "distractors": ["Today would be fine.", "Tomorrow would not be fine."],
    "pattern": "p35",
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "なら", "furigana": "なら", "en": "if it is" },
      { "ja": "大丈夫", "furigana": "大丈夫[だいじょうぶ]", "en": "fine" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "今日", "furigana": "今日[きょう]", "en": "today" },
      { "ja": "無理", "furigana": "無理[むり]", "en": "impossible" }
    ]
  },
  {
    "kanji": "先生なら知っています",
    "kana": "せんせいならしっています",
    "furigana": "先生[せんせい]なら知[し]っています",
    "translation": "The teacher would know.",
    "distractors": ["The student would know.", "The teacher wouldn't know."],
    "pattern": "p35",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "なら", "furigana": "なら", "en": "if it is" },
      { "ja": "知って", "furigana": "知[し]って", "en": "know" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "ask" }
    ]
  },
  {
    "kanji": "雨なら行きません",
    "kana": "あめならいきません",
    "furigana": "雨[あめ]なら行[い]きません",
    "translation": "If it rains, I won't go.",
    "distractors": ["If it rains, I will go.", "If it is sunny, I won't go."],
    "pattern": "p35",
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "なら", "furigana": "なら", "en": "if it is" },
      { "ja": "行きません", "furigana": "行[い]きません", "en": "not go" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "来ます", "furigana": "来[き]ます", "en": "come" }
    ]
  },
  {
    "kanji": "肉なら食べます",
    "kana": "にくならたべます",
    "furigana": "肉[にく]なら食[た]べます",
    "translation": "If it is meat, I'll eat it.",
    "distractors": ["If it is fish, I'll eat it.", "If it is meat, I won't eat it."],
    "pattern": "p35",
    "wordBank": [
      { "ja": "肉", "furigana": "肉[にく]", "en": "meat" },
      { "ja": "なら", "furigana": "なら", "en": "if it is" },
      { "ja": "食べます", "furigana": "食[た]べます", "en": "eat" },
      { "ja": "魚", "furigana": "魚[さかな]", "en": "fish" },
      { "ja": "飲みます", "furigana": "飲[の]みます", "en": "drink" }
    ]
  },
  {
    "kanji": "タクシーなら早いです",
    "kana": "タクシーならはやいです",
    "furigana": "タクシーなら早[はや]いです",
    "translation": "By taxi it is quick.",
    "distractors": ["By bus it is quick.", "By taxi it is slow."],
    "pattern": "p35",
    "wordBank": [
      { "ja": "タクシー", "furigana": "タクシー", "en": "taxi" },
      { "ja": "なら", "furigana": "なら", "en": "if it is" },
      { "ja": "早い", "furigana": "早[はや]い", "en": "quick" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "バス", "furigana": "バス", "en": "bus" },
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" }
    ]
  },
  {
    "kanji": "小さいながらも楽しい家です",
    "kana": "ちいさいながらもたのしいいえです",
    "furigana": "小[ちい]さいながらも楽[たの]しい家[いえ]です",
    "translation": "It is a small but happy home.",
    "distractors": ["It is a big but happy home.", "It is a small and unhappy home."],
    "pattern": "p36",
    "wordBank": [
      { "ja": "小さい", "furigana": "小[ちい]さい", "en": "small" },
      { "ja": "ながらも", "furigana": "ながらも", "en": "although" },
      { "ja": "楽しい", "furigana": "楽[たの]しい", "en": "enjoyable" },
      { "ja": "家", "furigana": "家[いえ]", "en": "house" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "広い", "furigana": "広[ひろ]い", "en": "wide" },
      { "ja": "静か", "furigana": "静[しず]か", "en": "quiet" }
    ]
  },
  {
    "kanji": "若いながらも経験があります",
    "kana": "わかいながらもけいけんがあります",
    "furigana": "若[わか]いながらも経験[けいけん]があります",
    "translation": "Although young, he has experience.",
    "distractors": ["Although old, he has experience.", "Although young, he has no experience."],
    "pattern": "p36",
    "wordBank": [
      { "ja": "若い", "furigana": "若[わか]い", "en": "young" },
      { "ja": "ながらも", "furigana": "ながらも", "en": "although" },
      { "ja": "経験", "furigana": "経験[けいけん]", "en": "experience" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "年上", "furigana": "年上[としうえ]", "en": "older" },
      { "ja": "知識", "furigana": "知識[ちしき]", "en": "knowledge" }
    ]
  },
  {
    "kanji": "家族のために働いています",
    "kana": "かぞくのためにはたらいています",
    "furigana": "家族[かぞく]のために働[はたら]いています",
    "translation": "I work for my family.",
    "distractors": ["I work for my company.", "I work with my family."],
    "pattern": "p37",
    "wordBank": [
      { "ja": "家族", "furigana": "家族[かぞく]", "en": "family" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "ため", "furigana": "ため", "en": "sake" },
      { "ja": "に", "furigana": "に", "en": "for" },
      { "ja": "働いて", "furigana": "働[はたら]いて", "en": "work" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "自分", "furigana": "自分[じぶん]", "en": "oneself" },
      { "ja": "遊んで", "furigana": "遊[あそ]んで", "en": "play" }
    ]
  },
  {
    "kanji": "病気のために学校を休みました",
    "kana": "びょうきのためにがっこうをやすみました",
    "furigana": "病気[びょうき]のために学校[がっこう]を休[やす]みました",
    "translation": "I was absent from school because of illness.",
    "distractors": ["I was absent from work because of illness.", "I went to school despite illness."],
    "pattern": "p37",
    "wordBank": [
      { "ja": "病気", "furigana": "病気[びょうき]", "en": "illness" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "ため", "furigana": "ため", "en": "sake" },
      { "ja": "に", "furigana": "に", "en": "because" },
      { "ja": "学校", "furigana": "学校[がっこう]", "en": "school" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "休みました", "furigana": "休[やす]みました", "en": "rested" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "healthy" },
      { "ja": "行きました", "furigana": "行[い]きました", "en": "went" }
    ]
  },
  {
    "kanji": "毎日早く寝るようにしています",
    "kana": "まいにちはやくねるようにしています",
    "furigana": "毎日[まいにち]早[はや]く寝[ね]るようにしています",
    "translation": "I try to go to bed early every day.",
    "distractors": ["I try to go to bed late every day.", "I used to go to bed early every day."],
    "pattern": "p38",
    "wordBank": [
      { "ja": "毎日", "furigana": "毎日[まいにち]", "en": "every day" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "寝る", "furigana": "寝[ね]る", "en": "sleep" },
      { "ja": "ように", "furigana": "ように", "en": "so as to" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "起きる", "furigana": "起[お]きる", "en": "get up" },
      { "ja": "遅く", "furigana": "遅[おそ]く", "en": "late" }
    ]
  },
  {
    "kanji": "野菜を食べるようにしてください",
    "kana": "やさいをたべるようにしてください",
    "furigana": "野菜[やさい]を食[た]べるようにしてください",
    "translation": "Please try to eat vegetables.",
    "distractors": ["Please try to eat fruit.", "Please stop eating vegetables."],
    "pattern": "p38",
    "wordBank": [
      { "ja": "野菜", "furigana": "野菜[やさい]", "en": "vegetables" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べる", "furigana": "食[た]べる", "en": "eat" },
      { "ja": "ように", "furigana": "ように", "en": "so as to" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "飲む", "furigana": "飲[の]む", "en": "drink" },
      { "ja": "肉", "furigana": "肉[にく]", "en": "meat" }
    ]
  },
  {
    "kanji": "来月引っ越すことになりました",
    "kana": "らいげつひっこすことになりました",
    "furigana": "来月[らいげつ]引[ひ]っ越[こ]すことになりました",
    "translation": "It has been decided that we move next month.",
    "distractors": ["It has been decided that we move next year.", "I have decided to move next month."],
    "pattern": "p39",
    "wordBank": [
      { "ja": "来月", "furigana": "来月[らいげつ]", "en": "next month" },
      { "ja": "引っ越す", "furigana": "引[ひ]っ越[こ]す", "en": "move house" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "なりました", "furigana": "なりました", "en": "became" },
      { "ja": "帰る", "furigana": "帰[かえ]る", "en": "return" },
      { "ja": "決めました", "furigana": "決[き]めました", "en": "decided" }
    ]
  },
  {
    "kanji": "会議は三時から行うことになりました",
    "kana": "かいぎはさんじからおこなうことになりました",
    "furigana": "会議[かいぎ]は三時[さんじ]から行[おこな]うことになりました",
    "translation": "It has been decided that the meeting will run from three.",
    "distractors": ["It has been decided that the meeting will run from four.", "It has been decided that the meeting will be cancelled."],
    "pattern": "p39",
    "wordBank": [
      { "ja": "会議", "furigana": "会議[かいぎ]", "en": "meeting" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "三時", "furigana": "三時[さんじ]", "en": "three o'clock" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "行う", "furigana": "行[おこな]う", "en": "carry out" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "なりました", "furigana": "なりました", "en": "became" },
      { "ja": "終わる", "furigana": "終[お]わる", "en": "end" },
      { "ja": "始まる", "furigana": "始[はじ]まる", "en": "begin" }
    ]
  },
  {
    "kanji": "毎朝走ることにしました",
    "kana": "まいあさはしることにしました",
    "furigana": "毎朝[まいあさ]走[はし]ることにしました",
    "translation": "I have decided to run every morning.",
    "distractors": ["I have decided to run every evening.", "It has been decided that I run every morning."],
    "pattern": "p40",
    "wordBank": [
      { "ja": "毎朝", "furigana": "毎朝[まいあさ]", "en": "every morning" },
      { "ja": "走る", "furigana": "走[はし]る", "en": "run" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "しました", "furigana": "しました", "en": "did" },
      { "ja": "歩く", "furigana": "歩[ある]く", "en": "walk" },
      { "ja": "決めました", "furigana": "決[き]めました", "en": "decided" }
    ]
  },
  {
    "kanji": "今年は日本へ行くことにしました",
    "kana": "ことしはにほんへいくことにしました",
    "furigana": "今年[ことし]は日本[にほん]へ行[い]くことにしました",
    "translation": "I have decided to go to Japan this year.",
    "distractors": ["I have decided to go to Japan next year.", "I have decided not to go to Japan this year."],
    "pattern": "p40",
    "wordBank": [
      { "ja": "今年", "furigana": "今年[ことし]", "en": "this year" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "日本", "furigana": "日本[にほん]", "en": "Japan" },
      { "ja": "へ", "furigana": "へ", "en": "to" },
      { "ja": "行く", "furigana": "行[い]く", "en": "go" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "しました", "furigana": "しました", "en": "did" },
      { "ja": "来る", "furigana": "来[く]る", "en": "come" },
      { "ja": "帰る", "furigana": "帰[かえ]る", "en": "return" }
    ]
  },
  {
    "kanji": "安いながらも美味しいです",
    "kana": "やすいながらもおいしいです",
    "furigana": "安[やす]いながらも美味[おい]しいです",
    "translation": "It is cheap but delicious.",
    "distractors": ["It is cheap and not delicious.", "It is expensive but delicious."],
    "pattern": "p36",
    "wordBank": [
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" },
      { "ja": "ながらも", "furigana": "ながらも", "en": "although" },
      { "ja": "美味しい", "furigana": "美味[おい]しい", "en": "delicious" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "まずい", "furigana": "まずい", "en": "bad tasting" }
    ]
  },
  {
    "kanji": "忙しいながらも楽しく働いています",
    "kana": "いそがしいながらもたのしくはたらいています",
    "furigana": "忙[いそが]しいながらも楽[たの]しく働[はたら]いています",
    "translation": "I am busy but enjoying my work.",
    "distractors": ["I am busy and not enjoying my work.", "I am free but enjoying my work."],
    "pattern": "p36",
    "wordBank": [
      { "ja": "忙しい", "furigana": "忙[いそが]しい", "en": "busy" },
      { "ja": "ながらも", "furigana": "ながらも", "en": "although" },
      { "ja": "楽しく", "furigana": "楽[たの]しく", "en": "enjoyably" },
      { "ja": "働いて", "furigana": "働[はたら]いて", "en": "work" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "暇", "furigana": "暇[ひま]", "en": "free" },
      { "ja": "休んで", "furigana": "休[やす]んで", "en": "rest" }
    ]
  },
  {
    "kanji": "子供ながらもよくわかっています",
    "kana": "こどもながらもよくわかっています",
    "furigana": "子供[こども]ながらもよくわかっています",
    "translation": "Even as a child, he understands well.",
    "distractors": ["Even as an adult, he understands well.", "Even as a child, he doesn't understand."],
    "pattern": "p36",
    "wordBank": [
      { "ja": "子供", "furigana": "子供[こども]", "en": "child" },
      { "ja": "ながらも", "furigana": "ながらも", "en": "although" },
      { "ja": "よく", "furigana": "よく", "en": "well" },
      { "ja": "わかって", "furigana": "わかって", "en": "understand" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "大人", "furigana": "大人[おとな]", "en": "adult" },
      { "ja": "忘れて", "furigana": "忘[わす]れて", "en": "forget" }
    ]
  },
  {
    "kanji": "短いながらも楽しい旅行でした",
    "kana": "みじかいながらもたのしいりょこうでした",
    "furigana": "短[みじか]いながらも楽[たの]しい旅行[りょこう]でした",
    "translation": "It was a short but enjoyable trip.",
    "distractors": ["It was a long but enjoyable trip.", "It was a short and boring trip."],
    "pattern": "p36",
    "wordBank": [
      { "ja": "短い", "furigana": "短[みじか]い", "en": "short" },
      { "ja": "ながらも", "furigana": "ながらも", "en": "although" },
      { "ja": "楽しい", "furigana": "楽[たの]しい", "en": "enjoyable" },
      { "ja": "旅行", "furigana": "旅行[りょこう]", "en": "trip" },
      { "ja": "でした", "furigana": "でした", "en": "was" },
      { "ja": "長い", "furigana": "長[なが]い", "en": "long" },
      { "ja": "つまらない", "furigana": "つまらない", "en": "boring" }
    ]
  },
  {
    "kanji": "試験のために毎日勉強しています",
    "kana": "しけんのためにまいにちべんきょうしています",
    "furigana": "試験[しけん]のために毎日[まいにち]勉強[べんきょう]しています",
    "translation": "I study every day for the exam.",
    "distractors": ["I study every day for work.", "I study every week for the exam."],
    "pattern": "p37",
    "wordBank": [
      { "ja": "試験", "furigana": "試験[しけん]", "en": "exam" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "ため", "furigana": "ため", "en": "sake" },
      { "ja": "に", "furigana": "に", "en": "for" },
      { "ja": "毎日", "furigana": "毎日[まいにち]", "en": "every day" },
      { "ja": "勉強", "furigana": "勉強[べんきょう]", "en": "study" },
      { "ja": "しています", "furigana": "しています", "en": "am doing" },
      { "ja": "仕事", "furigana": "仕事[しごと]", "en": "work" },
      { "ja": "遊んで", "furigana": "遊[あそ]んで", "en": "play" }
    ]
  },
  {
    "kanji": "体のために野菜を食べます",
    "kana": "からだのためにやさいをたべます",
    "furigana": "体[からだ]のために野菜[やさい]を食[た]べます",
    "translation": "I eat vegetables for my health.",
    "distractors": ["I eat vegetables for fun.", "I eat fruit for my health."],
    "pattern": "p37",
    "wordBank": [
      { "ja": "体", "furigana": "体[からだ]", "en": "body" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "ため", "furigana": "ため", "en": "sake" },
      { "ja": "に", "furigana": "に", "en": "for" },
      { "ja": "野菜", "furigana": "野菜[やさい]", "en": "vegetables" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べます", "furigana": "食[た]べます", "en": "eat" },
      { "ja": "肉", "furigana": "肉[にく]", "en": "meat" },
      { "ja": "飲みます", "furigana": "飲[の]みます", "en": "drink" }
    ]
  },
  {
    "kanji": "家族のために料理を作ります",
    "kana": "かぞくのためにりょうりをつくります",
    "furigana": "家族[かぞく]のために料理[りょうり]を作[つく]ります",
    "translation": "I cook for my family.",
    "distractors": ["I cook for my friends.", "I cook with my family."],
    "pattern": "p37",
    "wordBank": [
      { "ja": "家族", "furigana": "家族[かぞく]", "en": "family" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "ため", "furigana": "ため", "en": "sake" },
      { "ja": "に", "furigana": "に", "en": "for" },
      { "ja": "料理", "furigana": "料理[りょうり]", "en": "cooking" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "作ります", "furigana": "作[つく]ります", "en": "make" },
      { "ja": "食べます", "furigana": "食[た]べます", "en": "eat" },
      { "ja": "買います", "furigana": "買[か]います", "en": "buy" }
    ]
  },
  {
    "kanji": "将来のために貯金しています",
    "kana": "しょうらいのためにちょきんしています",
    "furigana": "将来[しょうらい]のために貯金[ちょきん]しています",
    "translation": "I am saving for the future.",
    "distractors": ["I am saving for a house.", "I am not saving for the future."],
    "pattern": "p37",
    "wordBank": [
      { "ja": "将来", "furigana": "将来[しょうらい]", "en": "future" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "ため", "furigana": "ため", "en": "sake" },
      { "ja": "に", "furigana": "に", "en": "for" },
      { "ja": "貯金", "furigana": "貯金[ちょきん]", "en": "savings" },
      { "ja": "しています", "furigana": "しています", "en": "am doing" },
      { "ja": "使って", "furigana": "使[つか]って", "en": "use" },
      { "ja": "借りて", "furigana": "借[か]りて", "en": "borrow" }
    ]
  },
  {
    "kanji": "毎日運動するようにしています",
    "kana": "まいにちうんどうするようにしています",
    "furigana": "毎日[まいにち]運動[うんどう]するようにしています",
    "translation": "I try to exercise every day.",
    "distractors": ["I try to exercise every week.", "I gave up exercising every day."],
    "pattern": "p38",
    "wordBank": [
      { "ja": "毎日", "furigana": "毎日[まいにち]", "en": "every day" },
      { "ja": "運動する", "furigana": "運動[うんどう]する", "en": "exercise" },
      { "ja": "ように", "furigana": "ように", "en": "so as to" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "休む", "furigana": "休[やす]む", "en": "rest" },
      { "ja": "寝る", "furigana": "寝[ね]る", "en": "sleep" }
    ]
  },
  {
    "kanji": "甘いものを食べないようにしています",
    "kana": "あまいものをたべないようにしています",
    "furigana": "甘[あま]いものを食[た]べないようにしています",
    "translation": "I try not to eat sweet things.",
    "distractors": ["I try to eat sweet things.", "I try not to eat spicy things."],
    "pattern": "p38",
    "wordBank": [
      { "ja": "甘い", "furigana": "甘[あま]い", "en": "sweet" },
      { "ja": "もの", "furigana": "もの", "en": "thing" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べない", "furigana": "食[た]べない", "en": "not eat" },
      { "ja": "ように", "furigana": "ように", "en": "so as to" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "飲む", "furigana": "飲[の]む", "en": "drink" },
      { "ja": "作る", "furigana": "作[つく]る", "en": "make" }
    ]
  },
  {
    "kanji": "時間を守るようにしてください",
    "kana": "じかんをまもるようにしてください",
    "furigana": "時間[じかん]を守[まも]るようにしてください",
    "translation": "Please make sure you are on time.",
    "distractors": ["Please make sure you are late.", "Please make sure you finish on time."],
    "pattern": "p38",
    "wordBank": [
      { "ja": "時間", "furigana": "時間[じかん]", "en": "time" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "守る", "furigana": "守[まも]る", "en": "keep" },
      { "ja": "ように", "furigana": "ように", "en": "so as to" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "忘れる", "furigana": "忘[わす]れる", "en": "forget" },
      { "ja": "遅れる", "furigana": "遅[おく]れる", "en": "be late" }
    ]
  },
  {
    "kanji": "忘れ物をしないようにしてください",
    "kana": "わすれものをしないようにしてください",
    "furigana": "忘[わす]れ物[もの]をしないようにしてください",
    "translation": "Please try not to leave anything behind.",
    "distractors": ["Please try to leave something behind.", "Please try not to forget your key."],
    "pattern": "p38",
    "wordBank": [
      { "ja": "忘れ物", "furigana": "忘[わす]れ物[もの]", "en": "forgotten item" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "しない", "furigana": "しない", "en": "not do" },
      { "ja": "ように", "furigana": "ように", "en": "so as to" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "する", "furigana": "する", "en": "do" },
      { "ja": "忘れる", "furigana": "忘[わす]れる", "en": "forget" }
    ]
  },
  {
    "kanji": "来年大阪で働くことになりました",
    "kana": "らいねんおおさかではたらくことになりました",
    "furigana": "来年[らいねん]大阪[おおさか]で働[はたら]くことになりました",
    "translation": "It has been decided that I will work in Osaka next year.",
    "distractors": ["It has been decided that I will work in Tokyo next year.", "I have decided to work in Osaka next year."],
    "pattern": "p39",
    "wordBank": [
      { "ja": "来年", "furigana": "来年[らいねん]", "en": "next year" },
      { "ja": "大阪", "furigana": "大阪[おおさか]", "en": "Osaka" },
      { "ja": "で", "furigana": "で", "en": "in" },
      { "ja": "働く", "furigana": "働[はたら]く", "en": "work" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "なりました", "furigana": "なりました", "en": "became" },
      { "ja": "東京", "furigana": "東京[とうきょう]", "en": "Tokyo" },
      { "ja": "決めました", "furigana": "決[き]めました", "en": "decided" }
    ]
  },
  {
    "kanji": "会議は来週に延期することになりました",
    "kana": "かいぎはらいしゅうにえんきすることになりました",
    "furigana": "会議[かいぎ]は来週[らいしゅう]に延期[えんき]することになりました",
    "translation": "It has been decided that the meeting is postponed to next week.",
    "distractors": ["It has been decided that the meeting is brought forward to this week.", "It has been decided that the meeting is cancelled."],
    "pattern": "p39",
    "wordBank": [
      { "ja": "会議", "furigana": "会議[かいぎ]", "en": "meeting" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "来週", "furigana": "来週[らいしゅう]", "en": "next week" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "延期", "furigana": "延期[えんき]", "en": "postponement" },
      { "ja": "する", "furigana": "する", "en": "do" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "なりました", "furigana": "なりました", "en": "became" },
      { "ja": "中止", "furigana": "中止[ちゅうし]", "en": "cancellation" },
      { "ja": "始めました", "furigana": "始[はじ]めました", "en": "started" }
    ]
  },
  {
    "kanji": "来月から夜の仕事をすることになりました",
    "kana": "らいげつからよるのしごとをすることになりました",
    "furigana": "来月[らいげつ]から夜[よる]の仕事[しごと]をすることになりました",
    "translation": "It has been decided that I will do night work from next month.",
    "distractors": ["It has been decided that I will do night work from next week.", "It has been decided that I will do day work from next month."],
    "pattern": "p39",
    "wordBank": [
      { "ja": "来月", "furigana": "来月[らいげつ]", "en": "next month" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "夜", "furigana": "夜[よる]", "en": "night" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "仕事", "furigana": "仕事[しごと]", "en": "work" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "する", "furigana": "する", "en": "do" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "なりました", "furigana": "なりました", "en": "became" },
      { "ja": "朝", "furigana": "朝[あさ]", "en": "morning" },
      { "ja": "休みます", "furigana": "休[やす]みます", "en": "rest" }
    ]
  },
  {
    "kanji": "クラスで発表することになりました",
    "kana": "クラスではっぴょうすることになりました",
    "furigana": "クラスで発表[はっぴょう]することになりました",
    "translation": "It has been decided that I will present to the class.",
    "distractors": ["It has been decided that I will present to the teachers.", "It has been decided that someone else will present to the class."],
    "pattern": "p39",
    "wordBank": [
      { "ja": "クラス", "furigana": "クラス", "en": "class" },
      { "ja": "で", "furigana": "で", "en": "in" },
      { "ja": "発表", "furigana": "発表[はっぴょう]", "en": "presentation" },
      { "ja": "する", "furigana": "する", "en": "do" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "なりました", "furigana": "なりました", "en": "became" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "listen" },
      { "ja": "決めました", "furigana": "決[き]めました", "en": "decided" }
    ]
  },
  {
    "kanji": "来年から日本語を教えることにしました",
    "kana": "らいねんからにほんごをおしえることにしました",
    "furigana": "来年[らいねん]から日本語[にほんご]を教[おし]えることにしました",
    "translation": "I have decided to teach Japanese from next year.",
    "distractors": ["I have decided to teach Japanese from this year.", "I have decided to learn Japanese from next year."],
    "pattern": "p40",
    "wordBank": [
      { "ja": "来年", "furigana": "来年[らいねん]", "en": "next year" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "教える", "furigana": "教[おし]える", "en": "teach" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "しました", "furigana": "しました", "en": "did" },
      { "ja": "習う", "furigana": "習[なら]う", "en": "learn" },
      { "ja": "やめる", "furigana": "やめる", "en": "stop" }
    ]
  },
  {
    "kanji": "タバコをやめることにしました",
    "kana": "タバコをやめることにしました",
    "furigana": "タバコをやめることにしました",
    "translation": "I have decided to give up smoking.",
    "distractors": ["I have decided to start smoking.", "I have decided to give up drinking."],
    "pattern": "p40",
    "wordBank": [
      { "ja": "タバコ", "furigana": "タバコ", "en": "cigarettes" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "やめる", "furigana": "やめる", "en": "give up" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "しました", "furigana": "しました", "en": "did" },
      { "ja": "吸う", "furigana": "吸[す]う", "en": "smoke" },
      { "ja": "続ける", "furigana": "続[つづ]ける", "en": "continue" }
    ]
  },
  {
    "kanji": "毎日一時間歩くことにしました",
    "kana": "まいにちいちじかんあるくことにしました",
    "furigana": "毎日[まいにち]一時間[いちじかん]歩[ある]くことにしました",
    "translation": "I have decided to walk for an hour every day.",
    "distractors": ["I have decided to walk for an hour every week.", "I have decided to run for an hour every day."],
    "pattern": "p40",
    "wordBank": [
      { "ja": "毎日", "furigana": "毎日[まいにち]", "en": "every day" },
      { "ja": "一時間", "furigana": "一時間[いちじかん]", "en": "one hour" },
      { "ja": "歩く", "furigana": "歩[ある]く", "en": "walk" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "しました", "furigana": "しました", "en": "did" },
      { "ja": "走る", "furigana": "走[はし]る", "en": "run" },
      { "ja": "決めました", "furigana": "決[き]めました", "en": "decided" }
    ]
  },
  {
    "kanji": "週末は家で休むことにしました",
    "kana": "しゅうまつはいえでやすむことにしました",
    "furigana": "週末[しゅうまつ]は家[いえ]で休[やす]むことにしました",
    "translation": "I have decided to rest at home this weekend.",
    "distractors": ["I have decided to work at home this weekend.", "I have decided to rest at home next weekend."],
    "pattern": "p40",
    "wordBank": [
      { "ja": "週末", "furigana": "週末[しゅうまつ]", "en": "weekend" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "家", "furigana": "家[いえ]", "en": "house" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "休む", "furigana": "休[やす]む", "en": "rest" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "しました", "furigana": "しました", "en": "did" },
      { "ja": "働く", "furigana": "働[はたら]く", "en": "work" },
      { "ja": "出かける", "furigana": "出[で]かける", "en": "go out" }
    ]
  },
  {
    "kanji": "今帰ってきたばかりです",
    "kana": "いまかえってきたばかりです",
    "furigana": "今[いま]帰[かえ]ってきたばかりです",
    "translation": "I have just got home.",
    "distractors": ["I got home a long time ago.", "I have just left home."],
    "pattern": "p41",
    "wordBank": [
      { "ja": "今", "furigana": "今[いま]", "en": "now" },
      { "ja": "帰って", "furigana": "帰[かえ]って", "en": "go home" },
      { "ja": "きた", "furigana": "きた", "en": "came" },
      { "ja": "ばかり", "furigana": "ばかり", "en": "just" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "行って", "furigana": "行[い]って", "en": "go" },
      { "ja": "出かけて", "furigana": "出[で]かけて", "en": "go out" }
    ]
  },
  {
    "kanji": "昼ご飯を食べたばかりです",
    "kana": "ひるごはんをたべたばかりです",
    "furigana": "昼[ひる]ご飯[はん]を食[た]べたばかりです",
    "translation": "I have just eaten lunch.",
    "distractors": ["I have just eaten breakfast.", "I haven't eaten lunch yet."],
    "pattern": "p41",
    "wordBank": [
      { "ja": "昼", "furigana": "昼[ひる]", "en": "noon" },
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べた", "furigana": "食[た]べた", "en": "ate" },
      { "ja": "ばかり", "furigana": "ばかり", "en": "just" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "飲んだ", "furigana": "飲[の]んだ", "en": "drank" },
      { "ja": "作った", "furigana": "作[つく]った", "en": "made" }
    ]
  },
  {
    "kanji": "この靴は買ったばかりです",
    "kana": "このくつはかったばかりです",
    "furigana": "この靴[くつ]は買[か]ったばかりです",
    "translation": "These shoes were just bought.",
    "distractors": ["These shoes were bought long ago.", "This bag was just bought."],
    "pattern": "p41",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "靴", "furigana": "靴[くつ]", "en": "shoes" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "買った", "furigana": "買[か]った", "en": "bought" },
      { "ja": "ばかり", "furigana": "ばかり", "en": "just" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "売った", "furigana": "売[う]った", "en": "sold" },
      { "ja": "洗った", "furigana": "洗[あら]った", "en": "washed" }
    ]
  },
  {
    "kanji": "彼は文句ばかり言っています",
    "kana": "かれはもんくばかりいっています",
    "furigana": "彼[かれ]は文句[もんく]ばかり言[い]っています",
    "translation": "He does nothing but complain.",
    "distractors": ["He does nothing but laugh.", "She does nothing but complain."],
    "pattern": "p41",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "文句", "furigana": "文句[もんく]", "en": "complaint" },
      { "ja": "ばかり", "furigana": "ばかり", "en": "only" },
      { "ja": "言って", "furigana": "言[い]って", "en": "say" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "listen" },
      { "ja": "働いて", "furigana": "働[はたら]いて", "en": "work" }
    ]
  },
  {
    "kanji": "日本料理ばかり食べています",
    "kana": "にほんりょうりばかりたべています",
    "furigana": "日本料理[にほんりょうり]ばかり食[た]べています",
    "translation": "I eat nothing but Japanese food.",
    "distractors": ["I eat nothing but Chinese food.", "I eat Japanese food occasionally."],
    "pattern": "p41",
    "wordBank": [
      { "ja": "日本料理", "furigana": "日本料理[にほんりょうり]", "en": "Japanese food" },
      { "ja": "ばかり", "furigana": "ばかり", "en": "only" },
      { "ja": "食べて", "furigana": "食[た]べて", "en": "eat" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" },
      { "ja": "飲んで", "furigana": "飲[の]んで", "en": "drink" }
    ]
  },
  {
    "kanji": "始めたばかりなので、まだ下手です",
    "kana": "はじめたばかりなので、まだへたです",
    "furigana": "始[はじ]めたばかりなので、まだ下手[へた]です",
    "translation": "I have only just started, so I am still bad at it.",
    "distractors": ["I started long ago, so I am still bad at it.", "I have only just started, so I am already good at it."],
    "pattern": "p41",
    "wordBank": [
      { "ja": "始めた", "furigana": "始[はじ]めた", "en": "started" },
      { "ja": "ばかり", "furigana": "ばかり", "en": "just" },
      { "ja": "なので", "furigana": "なので", "en": "because" },
      { "ja": "まだ", "furigana": "まだ", "en": "still" },
      { "ja": "下手", "furigana": "下手[へた]", "en": "poor at" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "上手", "furigana": "上手[じょうず]", "en": "skilful" },
      { "ja": "終わった", "furigana": "終[お]わった", "en": "finished" }
    ]
  },
  {
    "kanji": "今から出かけるところです",
    "kana": "いまからでかけるところです",
    "furigana": "今[いま]から出[で]かけるところです",
    "translation": "I am about to go out.",
    "distractors": ["I have just come back.", "I am about to go to bed."],
    "pattern": "p42",
    "wordBank": [
      { "ja": "今", "furigana": "今[いま]", "en": "now" },
      { "ja": "から", "furigana": "から", "en": "from" },
      { "ja": "出かける", "furigana": "出[で]かける", "en": "go out" },
      { "ja": "ところ", "furigana": "ところ", "en": "point (in time)" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "帰る", "furigana": "帰[かえ]る", "en": "return" },
      { "ja": "寝る", "furigana": "寝[ね]る", "en": "sleep" }
    ]
  },
  {
    "kanji": "今ご飯を食べているところです",
    "kana": "いまごはんをたべているところです",
    "furigana": "今[いま]ご飯[はん]を食[た]べているところです",
    "translation": "I am in the middle of eating.",
    "distractors": ["I have just finished eating.", "I am about to eat."],
    "pattern": "p42",
    "wordBank": [
      { "ja": "今", "furigana": "今[いま]", "en": "now" },
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べて", "furigana": "食[た]べて", "en": "eat" },
      { "ja": "いる", "furigana": "いる", "en": "be" },
      { "ja": "ところ", "furigana": "ところ", "en": "point (in time)" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "飲んで", "furigana": "飲[の]んで", "en": "drink" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" }
    ]
  },
  {
    "kanji": "ちょうど帰ってきたところです",
    "kana": "ちょうどかえってきたところです",
    "furigana": "ちょうど帰[かえ]ってきたところです",
    "translation": "I have just got back.",
    "distractors": ["I am about to go out.", "I got back a long time ago."],
    "pattern": "p42",
    "wordBank": [
      { "ja": "ちょうど", "furigana": "ちょうど", "en": "just" },
      { "ja": "帰って", "furigana": "帰[かえ]って", "en": "go home" },
      { "ja": "きた", "furigana": "きた", "en": "came" },
      { "ja": "ところ", "furigana": "ところ", "en": "point (in time)" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "行って", "furigana": "行[い]って", "en": "go" },
      { "ja": "出かけて", "furigana": "出[で]かけて", "en": "go out" }
    ]
  },
  {
    "kanji": "これから昼ご飯を作るところです",
    "kana": "これからひるごはんをつくるところです",
    "furigana": "これから昼[ひる]ご飯[はん]を作[つく]るところです",
    "translation": "I am about to make lunch now.",
    "distractors": ["I have just made lunch.", "I am in the middle of making lunch."],
    "pattern": "p42",
    "wordBank": [
      { "ja": "これから", "furigana": "これから", "en": "from now" },
      { "ja": "昼", "furigana": "昼[ひる]", "en": "noon" },
      { "ja": "ご飯", "furigana": "ご飯[はん]", "en": "meal" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "作る", "furigana": "作[つく]る", "en": "make" },
      { "ja": "ところ", "furigana": "ところ", "en": "point (in time)" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "食べる", "furigana": "食[た]べる", "en": "eat" },
      { "ja": "買う", "furigana": "買[か]う", "en": "buy" }
    ]
  },
  {
    "kanji": "会議は今終わったところです",
    "kana": "かいぎはいまおわったところです",
    "furigana": "会議[かいぎ]は今[いま]終[お]わったところです",
    "translation": "The meeting has just finished.",
    "distractors": ["The meeting is about to start.", "The meeting has been going on for a while."],
    "pattern": "p42",
    "wordBank": [
      { "ja": "会議", "furigana": "会議[かいぎ]", "en": "meeting" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "今", "furigana": "今[いま]", "en": "now" },
      { "ja": "終わった", "furigana": "終[お]わった", "en": "finished" },
      { "ja": "ところ", "furigana": "ところ", "en": "point (in time)" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "始まった", "furigana": "始[はじ]まった", "en": "started" },
      { "ja": "続いた", "furigana": "続[つづ]いた", "en": "continued" }
    ]
  },
  {
    "kanji": "駅に着いたところです",
    "kana": "えきについたところです",
    "furigana": "駅[えき]に着[つ]いたところです",
    "translation": "I have just arrived at the station.",
    "distractors": ["I arrived at the station a long time ago.", "I have just left the station."],
    "pattern": "p42",
    "wordBank": [
      { "ja": "駅", "furigana": "駅[えき]", "en": "station" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "着いた", "furigana": "着[つ]いた", "en": "arrived" },
      { "ja": "ところ", "furigana": "ところ", "en": "point (in time)" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "出た", "furigana": "出[で]た", "en": "left" },
      { "ja": "待った", "furigana": "待[ま]った", "en": "waited" }
    ]
  },
  {
    "kanji": "このケーキは美味しそうです",
    "kana": "このケーキはおいしそうです",
    "furigana": "このケーキは美味[おい]しそうです",
    "translation": "This cake looks delicious.",
    "distractors": ["This cake looks terrible.", "That cake looks delicious."],
    "pattern": "p43",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "ケーキ", "furigana": "ケーキ", "en": "cake" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "美味し", "furigana": "美味[おい]し", "en": "delicious" },
      { "ja": "そうです", "furigana": "そうです", "en": "looks like" },
      { "ja": "まず", "furigana": "まず", "en": "bad tasting" },
      { "ja": "高", "furigana": "高[たか]", "en": "expensive" }
    ]
  },
  {
    "kanji": "雨が降りそうです",
    "kana": "あめがふりそうです",
    "furigana": "雨[あめ]が降[ふ]りそうです",
    "translation": "It looks like it is going to rain.",
    "distractors": ["It looks like it is going to snow.", "It doesn't look like it is going to rain."],
    "pattern": "p43",
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降り", "furigana": "降[ふ]り", "en": "fall" },
      { "ja": "そうです", "furigana": "そうです", "en": "looks like" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "止み", "furigana": "止[や]み", "en": "stop" }
    ]
  },
  {
    "kanji": "その本は難しそうです",
    "kana": "そのほんはむずかしそうです",
    "furigana": "その本[ほん]は難[むずか]しそうです",
    "translation": "That book looks difficult.",
    "distractors": ["That book looks easy.", "This book looks difficult."],
    "pattern": "p43",
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "that" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "難し", "furigana": "難[むずか]し", "en": "difficult" },
      { "ja": "そうです", "furigana": "そうです", "en": "looks like" },
      { "ja": "易し", "furigana": "易[やさ]し", "en": "easy" },
      { "ja": "薄", "furigana": "薄[うす]", "en": "thin" }
    ]
  },
  {
    "kanji": "彼は元気そうです",
    "kana": "かれはげんきそうです",
    "furigana": "彼[かれ]は元気[げんき]そうです",
    "translation": "He looks well.",
    "distractors": ["He looks ill.", "She looks well."],
    "pattern": "p43",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" },
      { "ja": "そうです", "furigana": "そうです", "en": "looks like" },
      { "ja": "病気", "furigana": "病気[びょうき]", "en": "illness" },
      { "ja": "疲れ", "furigana": "疲[つか]れ", "en": "tired" }
    ]
  },
  {
    "kanji": "この料理は辛そうです",
    "kana": "このりょうりはからそうです",
    "furigana": "この料理[りょうり]は辛[から]そうです",
    "translation": "This dish looks spicy.",
    "distractors": ["This dish looks sweet.", "That dish looks spicy."],
    "pattern": "p43",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "料理", "furigana": "料理[りょうり]", "en": "dish" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "辛", "furigana": "辛[から]", "en": "spicy" },
      { "ja": "そうです", "furigana": "そうです", "en": "looks like" },
      { "ja": "甘", "furigana": "甘[あま]", "en": "sweet" },
      { "ja": "冷た", "furigana": "冷[つめ]た", "en": "cold" }
    ]
  },
  {
    "kanji": "彼女は嬉しそうです",
    "kana": "かのじょはうれしそうです",
    "furigana": "彼女[かのじょ]は嬉[うれ]しそうです",
    "translation": "She looks happy.",
    "distractors": ["She looks sad.", "He looks happy."],
    "pattern": "p43",
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "she" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "嬉し", "furigana": "嬉[うれ]し", "en": "glad" },
      { "ja": "そうです", "furigana": "そうです", "en": "looks like" },
      { "ja": "悲し", "furigana": "悲[かな]し", "en": "sad" },
      { "ja": "寂し", "furigana": "寂[さび]し", "en": "lonely" }
    ]
  },
  {
    "kanji": "明日は雨らしいです",
    "kana": "あしたはあめらしいです",
    "furigana": "明日[あした]は雨[あめ]らしいです",
    "translation": "Apparently it will rain tomorrow.",
    "distractors": ["Apparently it will snow tomorrow.", "Apparently it will rain today."],
    "pattern": "p44",
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "らしい", "furigana": "らしい", "en": "apparently" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "でしょう", "furigana": "でしょう", "en": "probably" }
    ]
  },
  {
    "kanji": "彼は来ないらしいです",
    "kana": "かれはこないらしいです",
    "furigana": "彼[かれ]は来[こ]ないらしいです",
    "translation": "Apparently he is not coming.",
    "distractors": ["Apparently he is coming.", "Apparently she is not coming."],
    "pattern": "p44",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "来ない", "furigana": "来[こ]ない", "en": "not come" },
      { "ja": "らしい", "furigana": "らしい", "en": "apparently" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "来る", "furigana": "来[く]る", "en": "come" },
      { "ja": "帰る", "furigana": "帰[かえ]る", "en": "return" }
    ]
  },
  {
    "kanji": "この店は人気らしいです",
    "kana": "このみせはにんきらしいです",
    "furigana": "この店[みせ]は人気[にんき]らしいです",
    "translation": "Apparently this shop is popular.",
    "distractors": ["Apparently this shop is unpopular.", "Apparently that shop is popular."],
    "pattern": "p44",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "店", "furigana": "店[みせ]", "en": "shop" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "人気", "furigana": "人気[にんき]", "en": "popular" },
      { "ja": "らしい", "furigana": "らしい", "en": "apparently" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "静か", "furigana": "静[しず]か", "en": "quiet" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" }
    ]
  },
  {
    "kanji": "田中さんは病気らしいです",
    "kana": "たなかさんはびょうきらしいです",
    "furigana": "田中[たなか]さんは病気[びょうき]らしいです",
    "translation": "Apparently Mr Tanaka is ill.",
    "distractors": ["Apparently Mr Tanaka is well.", "Apparently Ms Tanaka is ill."],
    "pattern": "p44",
    "wordBank": [
      { "ja": "田中", "furigana": "田中[たなか]", "en": "Tanaka" },
      { "ja": "さん", "furigana": "さん", "en": "Mr." },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "病気", "furigana": "病気[びょうき]", "en": "illness" },
      { "ja": "らしい", "furigana": "らしい", "en": "apparently" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" },
      { "ja": "忙しい", "furigana": "忙[いそが]しい", "en": "busy" }
    ]
  },
  {
    "kanji": "その話は本当らしいです",
    "kana": "そのはなしはほんとうらしいです",
    "furigana": "その話[はなし]は本当[ほんとう]らしいです",
    "translation": "Apparently that story is true.",
    "distractors": ["Apparently that story is false.", "Apparently this story is true."],
    "pattern": "p44",
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "that" },
      { "ja": "話", "furigana": "話[はなし]", "en": "story" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "本当", "furigana": "本当[ほんとう]", "en": "true" },
      { "ja": "らしい", "furigana": "らしい", "en": "apparently" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "嘘", "furigana": "嘘[うそ]", "en": "lie" },
      { "ja": "変", "furigana": "変[へん]", "en": "strange" }
    ]
  },
  {
    "kanji": "道が混んでいるらしいです",
    "kana": "みちがこんでいるらしいです",
    "furigana": "道[みち]が混[こ]んでいるらしいです",
    "translation": "Apparently the roads are crowded.",
    "distractors": ["Apparently the roads are empty.", "Apparently the trains are crowded."],
    "pattern": "p44",
    "wordBank": [
      { "ja": "道", "furigana": "道[みち]", "en": "road" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "混んで", "furigana": "混[こ]んで", "en": "be crowded" },
      { "ja": "いる", "furigana": "いる", "en": "be" },
      { "ja": "らしい", "furigana": "らしい", "en": "apparently" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "空いて", "furigana": "空[あ]いて", "en": "be empty" },
      { "ja": "止まって", "furigana": "止[と]まって", "en": "stop" }
    ]
  },
  {
    "kanji": "これはケーキみたいです",
    "kana": "これはケーキみたいです",
    "furigana": "これはケーキみたいです",
    "translation": "This is like a cake.",
    "distractors": ["This is like bread.", "That is like a cake."],
    "pattern": "p45",
    "wordBank": [
      { "ja": "これ", "furigana": "これ", "en": "this" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ケーキ", "furigana": "ケーキ", "en": "cake" },
      { "ja": "みたい", "furigana": "みたい", "en": "like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "パン", "furigana": "パン", "en": "bread" },
      { "ja": "らしい", "furigana": "らしい", "en": "apparently" }
    ]
  },
  {
    "kanji": "彼は子供みたいです",
    "kana": "かれはこどもみたいです",
    "furigana": "彼[かれ]は子供[こども]みたいです",
    "translation": "He is like a child.",
    "distractors": ["He is like an adult.", "She is like a child."],
    "pattern": "p45",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "子供", "furigana": "子供[こども]", "en": "child" },
      { "ja": "みたい", "furigana": "みたい", "en": "like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "大人", "furigana": "大人[おとな]", "en": "adult" },
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" }
    ]
  },
  {
    "kanji": "雨みたいです",
    "kana": "あめみたいです",
    "furigana": "雨[あめ]みたいです",
    "translation": "It looks like rain.",
    "distractors": ["It looks like snow.", "It looks like sunshine."],
    "pattern": "p45",
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "みたい", "furigana": "みたい", "en": "like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "らしい", "furigana": "らしい", "en": "apparently" }
    ]
  },
  {
    "kanji": "夢みたいです",
    "kana": "ゆめみたいです",
    "furigana": "夢[ゆめ]みたいです",
    "translation": "It is like a dream.",
    "distractors": ["It is like a nightmare.", "It is reality."],
    "pattern": "p45",
    "wordBank": [
      { "ja": "夢", "furigana": "夢[ゆめ]", "en": "dream" },
      { "ja": "みたい", "furigana": "みたい", "en": "like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "話", "furigana": "話[はなし]", "en": "story" },
      { "ja": "本当", "furigana": "本当[ほんとう]", "en": "true" }
    ]
  },
  {
    "kanji": "誰か来たみたいです",
    "kana": "だれかきたみたいです",
    "furigana": "誰[だれ]か来[き]たみたいです",
    "translation": "It looks like someone has come.",
    "distractors": ["It looks like someone has left.", "It looks like nobody has come."],
    "pattern": "p45",
    "wordBank": [
      { "ja": "誰か", "furigana": "誰[だれ]か", "en": "someone" },
      { "ja": "来た", "furigana": "来[き]た", "en": "came" },
      { "ja": "みたい", "furigana": "みたい", "en": "like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "帰った", "furigana": "帰[かえ]った", "en": "went home" },
      { "ja": "出た", "furigana": "出[で]た", "en": "left" }
    ]
  },
  {
    "kanji": "この店は安いみたいです",
    "kana": "このみせはやすいみたいです",
    "furigana": "この店[みせ]は安[やす]いみたいです",
    "translation": "This shop seems cheap.",
    "distractors": ["This shop seems expensive.", "That shop seems cheap."],
    "pattern": "p45",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "店", "furigana": "店[みせ]", "en": "shop" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" },
      { "ja": "みたい", "furigana": "みたい", "en": "like" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "静か", "furigana": "静[しず]か", "en": "quiet" }
    ]
  },
  {
    "kanji": "彼がそんなことをするはずがない",
    "kana": "かれがそんなことをするはずがない",
    "furigana": "彼[かれ]がそんなことをするはずがない",
    "translation": "He would never do such a thing.",
    "distractors": ["He would probably do such a thing.", "She would never do such a thing."],
    "pattern": "p46",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "そんな", "furigana": "そんな", "en": "such" },
      { "ja": "こと", "furigana": "こと", "en": "thing" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "する", "furigana": "する", "en": "do" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "言う", "furigana": "言[い]う", "en": "say" },
      { "ja": "ある", "furigana": "ある", "en": "be" }
    ]
  },
  {
    "kanji": "こんなに安いはずがない",
    "kana": "こんなにやすいはずがない",
    "furigana": "こんなに安[やす]いはずがない",
    "translation": "It cannot be this cheap.",
    "distractors": ["It must be this cheap.", "It cannot be this expensive."],
    "pattern": "p46",
    "wordBank": [
      { "ja": "こんなに", "furigana": "こんなに", "en": "this much" },
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "ある", "furigana": "ある", "en": "be" }
    ]
  },
  {
    "kanji": "彼女がうそをつくはずがない",
    "kana": "かのじょがうそをつくはずがない",
    "furigana": "彼女[かのじょ]がうそをつくはずがない",
    "translation": "She would not tell a lie.",
    "distractors": ["She would probably tell a lie.", "He would not tell a lie."],
    "pattern": "p46",
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "she" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "うそ", "furigana": "うそ", "en": "lie" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "つく", "furigana": "つく", "en": "tell (a lie)" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "話す", "furigana": "話[はな]す", "en": "speak" },
      { "ja": "ある", "furigana": "ある", "en": "be" }
    ]
  },
  {
    "kanji": "明日までに終わるはずがない",
    "kana": "あしたまでにおわるはずがない",
    "furigana": "明日[あした]までに終[お]わるはずがない",
    "translation": "It cannot be finished by tomorrow.",
    "distractors": ["It must be finished by tomorrow.", "It cannot be finished by today."],
    "pattern": "p46",
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "まで", "furigana": "まで", "en": "until" },
      { "ja": "に", "furigana": "に", "en": "by" },
      { "ja": "終わる", "furigana": "終[お]わる", "en": "finish" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "始まる", "furigana": "始[はじ]まる", "en": "begin" },
      { "ja": "ある", "furigana": "ある", "en": "be" }
    ]
  },
  {
    "kanji": "そんなに早く来るはずがない",
    "kana": "そんなにはやくくるはずがない",
    "furigana": "そんなに早[はや]く来[く]るはずがない",
    "translation": "He cannot be coming that early.",
    "distractors": ["He is probably coming that early.", "He cannot be coming that late."],
    "pattern": "p46",
    "wordBank": [
      { "ja": "そんなに", "furigana": "そんなに", "en": "that much" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "来る", "furigana": "来[く]る", "en": "come" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "遅く", "furigana": "遅[おそ]く", "en": "late" },
      { "ja": "帰る", "furigana": "帰[かえ]る", "en": "return" }
    ]
  },
  {
    "kanji": "この問題がわかるはずがない",
    "kana": "このもんだいがわかるはずがない",
    "furigana": "この問題[もんだい]がわかるはずがない",
    "translation": "There is no way he understands this problem.",
    "distractors": ["There is no way he misunderstands this problem.", "There is no way she understands this problem."],
    "pattern": "p46",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "問題", "furigana": "問題[もんだい]", "en": "problem" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "わかる", "furigana": "わかる", "en": "understand" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "教える", "furigana": "教[おし]える", "en": "teach" },
      { "ja": "ある", "furigana": "ある", "en": "be" }
    ]
  },
  {
    "kanji": "だから寒いわけです",
    "kana": "だからさむいわけです",
    "furigana": "だから寒[さむ]いわけです",
    "translation": "That is why it is cold.",
    "distractors": ["That is why it is warm.", "That is why it is raining."],
    "pattern": "p47",
    "wordBank": [
      { "ja": "だから", "furigana": "だから", "en": "therefore" },
      { "ja": "寒い", "furigana": "寒[さむ]い", "en": "cold" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "暑い", "furigana": "暑[あつ]い", "en": "hot" },
      { "ja": "でも", "furigana": "でも", "en": "but" }
    ]
  },
  {
    "kanji": "彼が怒るわけです",
    "kana": "かれがおこるわけです",
    "furigana": "彼[かれ]が怒[おこ]るわけです",
    "translation": "No wonder he is angry.",
    "distractors": ["No wonder he is happy.", "No wonder she is angry."],
    "pattern": "p47",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "怒る", "furigana": "怒[おこ]る", "en": "get angry" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "笑う", "furigana": "笑[わら]う", "en": "laugh" },
      { "ja": "泣く", "furigana": "泣[な]く", "en": "cry" }
    ]
  },
  {
    "kanji": "そういうわけで今日は休みます",
    "kana": "そういうわけできょうはやすみます",
    "furigana": "そういうわけで今日[きょう]は休[やす]みます",
    "translation": "That is why I am resting today.",
    "distractors": ["That is why I am working today.", "That is why I am resting tomorrow."],
    "pattern": "p47",
    "wordBank": [
      { "ja": "そういう", "furigana": "そういう", "en": "that kind of" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "で", "furigana": "で", "en": "so" },
      { "ja": "今日", "furigana": "今日[きょう]", "en": "today" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "休みます", "furigana": "休[やす]みます", "en": "rest" },
      { "ja": "働きます", "furigana": "働[はたら]きます", "en": "work" },
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" }
    ]
  },
  {
    "kanji": "十年も住んでいたわけですか",
    "kana": "じゅうねんもすんでいたわけですか",
    "furigana": "十年[じゅうねん]も住[す]んでいたわけですか",
    "translation": "So you lived there for ten years.",
    "distractors": ["So you lived there for one year.", "So you worked there for ten years."],
    "pattern": "p47",
    "wordBank": [
      { "ja": "十年", "furigana": "十年[じゅうねん]", "en": "ten years" },
      { "ja": "も", "furigana": "も", "en": "as many as" },
      { "ja": "住んで", "furigana": "住[す]んで", "en": "live" },
      { "ja": "いた", "furigana": "いた", "en": "was" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "働いて", "furigana": "働[はたら]いて", "en": "work" },
      { "ja": "五年", "furigana": "五年[ごねん]", "en": "five years" }
    ]
  },
  {
    "kanji": "電気が消えているわけです",
    "kana": "でんきがけえているわけです",
    "furigana": "電気[でんき]が消[け]えているわけです",
    "translation": "No wonder the lights are off.",
    "distractors": ["No wonder the lights are on.", "No wonder the TV is off."],
    "pattern": "p47",
    "wordBank": [
      { "ja": "電気", "furigana": "電気[でんき]", "en": "light" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "消えて", "furigana": "消[け]えて", "en": "be off" },
      { "ja": "いる", "furigana": "いる", "en": "be" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "ついて", "furigana": "ついて", "en": "be on" },
      { "ja": "壊れて", "furigana": "壊[こわ]れて", "en": "break" }
    ]
  },
  {
    "kanji": "知らなかったわけです",
    "kana": "しらなかったわけです",
    "furigana": "知[し]らなかったわけです",
    "translation": "So that is why you did not know.",
    "distractors": ["So that is why you knew.", "So that is why I did not know."],
    "pattern": "p47",
    "wordBank": [
      { "ja": "知らなかった", "furigana": "知[し]らなかった", "en": "did not know" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "忘れた", "furigana": "忘[わす]れた", "en": "forgot" },
      { "ja": "聞いた", "furigana": "聞[き]いた", "en": "heard" }
    ]
  },
  {
    "kanji": "先生のおかげで合格しました",
    "kana": "せんせいのおかげでごうかくしました",
    "furigana": "先生[せんせい]のおかげで合格[ごうかく]しました",
    "translation": "Thanks to my teacher, I passed.",
    "distractors": ["Because of my teacher, I failed.", "Thanks to my friend, I passed."],
    "pattern": "p48",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "おかげ", "furigana": "おかげ", "en": "thanks" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "合格", "furigana": "合格[ごうかく]", "en": "passing" },
      { "ja": "しました", "furigana": "しました", "en": "did" },
      { "ja": "失敗", "furigana": "失敗[しっぱい]", "en": "failure" },
      { "ja": "落ちました", "furigana": "落[お]ちました", "en": "failed" }
    ]
  },
  {
    "kanji": "薬のおかげで元気になりました",
    "kana": "くすりのおかげでげんきになりました",
    "furigana": "薬[くすり]のおかげで元気[げんき]になりました",
    "translation": "Thanks to the medicine, I got well.",
    "distractors": ["Because of the medicine, I got worse.", "Thanks to the rest, I got well."],
    "pattern": "p48",
    "wordBank": [
      { "ja": "薬", "furigana": "薬[くすり]", "en": "medicine" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "おかげ", "furigana": "おかげ", "en": "thanks" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" },
      { "ja": "に", "furigana": "に", "en": "into" },
      { "ja": "なりました", "furigana": "なりました", "en": "became" },
      { "ja": "病気", "furigana": "病気[びょうき]", "en": "illness" },
      { "ja": "休みました", "furigana": "休[やす]みました", "en": "rested" }
    ]
  },
  {
    "kanji": "友達のおかげで楽しかったです",
    "kana": "ともだちのおかげでたのしかったです",
    "furigana": "友達[ともだち]のおかげで楽[たの]しかったです",
    "translation": "Thanks to my friends, it was fun.",
    "distractors": ["Because of my friends, it was boring.", "Thanks to my family, it was fun."],
    "pattern": "p48",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "おかげ", "furigana": "おかげ", "en": "thanks" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "楽しかった", "furigana": "楽[たの]しかった", "en": "was enjoyable" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "つまらなかった", "furigana": "つまらなかった", "en": "was boring" },
      { "ja": "寂しかった", "furigana": "寂[さび]しかった", "en": "was lonely" }
    ]
  },
  {
    "kanji": "天気のおかげで気持ちがいいです",
    "kana": "てんきのおかげできもちがいいです",
    "furigana": "天気[てんき]のおかげで気持[きも]ちがいいです",
    "translation": "Thanks to the weather, I feel good.",
    "distractors": ["Because of the weather, I feel bad.", "Thanks to the food, I feel good."],
    "pattern": "p48",
    "wordBank": [
      { "ja": "天気", "furigana": "天気[てんき]", "en": "weather" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "おかげ", "furigana": "おかげ", "en": "thanks" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "気持ち", "furigana": "気持[きも]ち", "en": "feeling" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "悪い", "furigana": "悪[わる]い", "en": "bad" },
      { "ja": "せい", "furigana": "せい", "en": "fault" }
    ]
  },
  {
    "kanji": "家族のおかげで生活できます",
    "kana": "かぞくのおかげでせいかつできます",
    "furigana": "家族[かぞく]のおかげで生活[せいかつ]できます",
    "translation": "Thanks to my family, I can live.",
    "distractors": ["Thanks to my work, I can live.", "Because of my family, I cannot live."],
    "pattern": "p48",
    "wordBank": [
      { "ja": "家族", "furigana": "家族[かぞく]", "en": "family" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "おかげ", "furigana": "おかげ", "en": "thanks" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "生活", "furigana": "生活[せいかつ]", "en": "living" },
      { "ja": "できます", "furigana": "できます", "en": "can do" },
      { "ja": "働きます", "furigana": "働[はたら]きます", "en": "work" },
      { "ja": "休みます", "furigana": "休[やす]みます", "en": "rest" }
    ]
  },
  {
    "kanji": "あなたのおかげで間に合いました",
    "kana": "あなたのおかげでまにあいました",
    "furigana": "あなたのおかげで間[ま]に合[あ]いました",
    "translation": "Thanks to you, I was in time.",
    "distractors": ["Because of you, I was late.", "Thanks to my friend, I was in time."],
    "pattern": "p48",
    "wordBank": [
      { "ja": "あなた", "furigana": "あなた", "en": "you" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "おかげ", "furigana": "おかげ", "en": "thanks" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "間に", "furigana": "間[ま]に", "en": "in time" },
      { "ja": "合いました", "furigana": "合[あ]いました", "en": "was in time" },
      { "ja": "遅れました", "furigana": "遅[おく]れました", "en": "was late" },
      { "ja": "休みました", "furigana": "休[やす]みました", "en": "rested" }
    ]
  },
  {
    "kanji": "雨のせいで試合が中止になりました",
    "kana": "あめのせいでしあいがちゅうしになりました",
    "furigana": "雨[あめ]のせいで試合[しあい]が中止[ちゅうし]になりました",
    "translation": "Because of the rain, the match was cancelled.",
    "distractors": ["Thanks to the rain, the match was cancelled.", "Because of the rain, the match was held."],
    "pattern": "p49",
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "せい", "furigana": "せい", "en": "fault" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "試合", "furigana": "試合[しあい]", "en": "match" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "中止", "furigana": "中止[ちゅうし]", "en": "cancellation" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "なりました", "furigana": "なりました", "en": "became" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "続きました", "furigana": "続[つづ]きました", "en": "continued" }
    ]
  },
  {
    "kanji": "寝坊したせいで電車に遅れました",
    "kana": "ねぼうしたせいででんしゃにおくれました",
    "furigana": "寝坊[ねぼう]したせいで電車[でんしゃ]に遅[おく]れました",
    "translation": "Because I overslept, I was late for the train.",
    "distractors": ["Because I overslept, I caught the train.", "Because I stayed up late, I was late for the train."],
    "pattern": "p49",
    "wordBank": [
      { "ja": "寝坊", "furigana": "寝坊[ねぼう]", "en": "oversleeping" },
      { "ja": "した", "furigana": "した", "en": "did" },
      { "ja": "せい", "furigana": "せい", "en": "fault" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "電車", "furigana": "電車[でんしゃ]", "en": "train" },
      { "ja": "に", "furigana": "に", "en": "for" },
      { "ja": "遅れました", "furigana": "遅[おく]れました", "en": "was late" },
      { "ja": "起きた", "furigana": "起[お]きた", "en": "got up" },
      { "ja": "間に合いました", "furigana": "間[ま]に合[あ]いました", "en": "was in time" }
    ]
  },
  {
    "kanji": "彼のせいで仕事が増えました",
    "kana": "かれのせいでしごとがふえました",
    "furigana": "彼[かれ]のせいで仕事[しごと]が増[ふ]えました",
    "translation": "Because of him, my work increased.",
    "distractors": ["Thanks to him, my work increased.", "Because of him, my work decreased."],
    "pattern": "p49",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "せい", "furigana": "せい", "en": "fault" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "仕事", "furigana": "仕事[しごと]", "en": "work" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "増えました", "furigana": "増[ふ]えました", "en": "increased" },
      { "ja": "減りました", "furigana": "減[へ]りました", "en": "decreased" },
      { "ja": "終わりました", "furigana": "終[お]わりました", "en": "finished" }
    ]
  },
  {
    "kanji": "かぜのせいで頭が痛いです",
    "kana": "かぜのせいであたまがいたいです",
    "furigana": "かぜのせいで頭[あたま]が痛[いた]いです",
    "translation": "Because of my cold, my head hurts.",
    "distractors": ["Because of my cold, my stomach hurts.", "Thanks to my cold, my head hurts."],
    "pattern": "p49",
    "wordBank": [
      { "ja": "かぜ", "furigana": "かぜ", "en": "cold" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "せい", "furigana": "せい", "en": "fault" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "頭", "furigana": "頭[あたま]", "en": "head" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "痛い", "furigana": "痛[いた]い", "en": "painful" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" },
      { "ja": "おかげ", "furigana": "おかげ", "en": "thanks" }
    ]
  },
  {
    "kanji": "私のせいでみんなが待っています",
    "kana": "わたしのせいでみんながまっています",
    "furigana": "私[わたし]のせいでみんなが待[ま]っています",
    "translation": "Because of me, everyone is waiting.",
    "distractors": ["Thanks to me, everyone is waiting.", "Because of me, everyone has left."],
    "pattern": "p49",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "せい", "furigana": "せい", "en": "fault" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "みんな", "furigana": "みんな", "en": "everyone" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "待って", "furigana": "待[ま]って", "en": "wait" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "帰って", "furigana": "帰[かえ]って", "en": "go home" },
      { "ja": "おかげ", "furigana": "おかげ", "en": "thanks" }
    ]
  },
  {
    "kanji": "台風のせいで学校が休みです",
    "kana": "たいふうのせいでがっこうがやすみです",
    "furigana": "台風[たいふう]のせいで学校[がっこう]が休[やす]みです",
    "translation": "Because of the typhoon, school is closed.",
    "distractors": ["Because of the typhoon, school is open.", "Because of the rain, school is closed."],
    "pattern": "p49",
    "wordBank": [
      { "ja": "台風", "furigana": "台風[たいふう]", "en": "typhoon" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "せい", "furigana": "せい", "en": "fault" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "学校", "furigana": "学校[がっこう]", "en": "school" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "休み", "furigana": "休[やす]み", "en": "holiday" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "始まり", "furigana": "始[はじ]まり", "en": "start" },
      { "ja": "おかげ", "furigana": "おかげ", "en": "thanks" }
    ]
  },
  {
    "kanji": "早く来てほしいです",
    "kana": "はやくきてほしいです",
    "furigana": "早[はや]く来[き]てほしいです",
    "translation": "I want you to come early.",
    "distractors": ["I want you to come late.", "I don't want you to come."],
    "pattern": "p50",
    "wordBank": [
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "来て", "furigana": "来[き]て", "en": "come" },
      { "ja": "ほしい", "furigana": "ほしい", "en": "want" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "帰って", "furigana": "帰[かえ]って", "en": "go home" },
      { "ja": "遅く", "furigana": "遅[おそ]く", "en": "late" }
    ]
  },
  {
    "kanji": "もう少し静かにしてほしいです",
    "kana": "もうすこししずかにしてほしいです",
    "furigana": "もう少[すこ]し静[しず]かにしてほしいです",
    "translation": "I want you to be a little quieter.",
    "distractors": ["I want you to be a little louder.", "I want them to be a little quieter."],
    "pattern": "p50",
    "wordBank": [
      { "ja": "もう", "furigana": "もう", "en": "more" },
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "静か", "furigana": "静[しず]か", "en": "quiet" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "ほしい", "furigana": "ほしい", "en": "want" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "lively" },
      { "ja": "ほしくない", "furigana": "ほしくない", "en": "do not want" }
    ]
  },
  {
    "kanji": "友達にもっと日本語を教えてほしいです",
    "kana": "ともだちにもっとにほんごをおしえてほしいです",
    "furigana": "友達[ともだち]にもっと日本語[にほんご]を教[おし]えてほしいです",
    "translation": "I want my friend to teach me more Japanese.",
    "distractors": ["I want my friend to teach me more English.", "I want to teach my friend more Japanese."],
    "pattern": "p50",
    "wordBank": [
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "from" },
      { "ja": "もっと", "furigana": "もっと", "en": "more" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "teach" },
      { "ja": "ほしい", "furigana": "ほしい", "en": "want" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "習って", "furigana": "習[なら]って", "en": "learn" },
      { "ja": "英語", "furigana": "英語[えいご]", "en": "English" }
    ]
  },
  {
    "kanji": "先生に説明してほしいです",
    "kana": "せんせいにせつめいしてほしいです",
    "furigana": "先生[せんせい]に説明[せつめい]してほしいです",
    "translation": "I want the teacher to explain.",
    "distractors": ["I want the student to explain.", "I don't want the teacher to explain."],
    "pattern": "p50",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "by" },
      { "ja": "説明", "furigana": "説明[せつめい]", "en": "explanation" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "ほしい", "furigana": "ほしい", "en": "want" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "質問", "furigana": "質問[しつもん]", "en": "question" },
      { "ja": "答えて", "furigana": "答[こた]えて", "en": "answer" }
    ]
  },
  {
    "kanji": "母に料理を作ってほしいです",
    "kana": "ははにりょうりをつくってほしいです",
    "furigana": "母[はは]に料理[りょうり]を作[つく]ってほしいです",
    "translation": "I want my mother to cook for me.",
    "distractors": ["I want to cook for my mother.", "I want my father to cook for me."],
    "pattern": "p50",
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "に", "furigana": "に", "en": "by" },
      { "ja": "料理", "furigana": "料理[りょうり]", "en": "cooking" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "作って", "furigana": "作[つく]って", "en": "make" },
      { "ja": "ほしい", "furigana": "ほしい", "en": "want" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "買って", "furigana": "買[か]って", "en": "buy" },
      { "ja": "食べて", "furigana": "食[た]べて", "en": "eat" }
    ]
  },
  {
    "kanji": "誰かに手伝ってほしいです",
    "kana": "だれかにてつだってほしいです",
    "furigana": "誰[だれ]かに手伝[てつだ]ってほしいです",
    "translation": "I want someone to help me.",
    "distractors": ["I want to help someone.", "I don't want anyone to help me."],
    "pattern": "p50",
    "wordBank": [
      { "ja": "誰か", "furigana": "誰[だれ]か", "en": "someone" },
      { "ja": "に", "furigana": "に", "en": "by" },
      { "ja": "手伝って", "furigana": "手伝[てつだ]って", "en": "help" },
      { "ja": "ほしい", "furigana": "ほしい", "en": "want" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "教えて", "furigana": "教[おし]えて", "en": "teach" },
      { "ja": "待って", "furigana": "待[ま]って", "en": "wait" }
    ]
  },
  {
    "kanji": "これからも日本語を勉強していきます",
    "kana": "これからもにほんごをべんきょうしていきます",
    "furigana": "これからも日本語[にほんご]を勉強[べんきょう]していきます",
    "translation": "I will keep studying Japanese from now on.",
    "distractors": ["I will stop studying Japanese from now on.", "I will keep studying Chinese from now on."],
    "pattern": "p51",
    "wordBank": [
      { "ja": "これから", "furigana": "これから", "en": "from now on" },
      { "ja": "も", "furigana": "も", "en": "too" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "勉強", "furigana": "勉強[べんきょう]", "en": "study" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "いきます", "furigana": "いきます", "en": "go on" },
      { "ja": "やめます", "furigana": "やめます", "en": "stop" },
      { "ja": "英語", "furigana": "英語[えいご]", "en": "English" }
    ]
  },
  {
    "kanji": "だんだん寒くなってきました",
    "kana": "だんだんさむくなってきました",
    "furigana": "だんだん寒[さむ]くなってきました",
    "translation": "It has gradually become colder.",
    "distractors": ["It has gradually become warmer.", "It has suddenly become colder."],
    "pattern": "p51",
    "wordBank": [
      { "ja": "だんだん", "furigana": "だんだん", "en": "gradually" },
      { "ja": "寒く", "furigana": "寒[さむ]く", "en": "cold" },
      { "ja": "なって", "furigana": "なって", "en": "become" },
      { "ja": "きました", "furigana": "きました", "en": "came" },
      { "ja": "暑く", "furigana": "暑[あつ]く", "en": "hot" },
      { "ja": "いきます", "furigana": "いきます", "en": "go on" }
    ]
  },
  {
    "kanji": "日本語がわかってきました",
    "kana": "にほんごがわかってきました",
    "furigana": "日本語[にほんご]がわかってきました",
    "translation": "I am starting to understand Japanese.",
    "distractors": ["I am starting to forget Japanese.", "I am starting to understand Chinese."],
    "pattern": "p51",
    "wordBank": [
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "わかって", "furigana": "わかって", "en": "understand" },
      { "ja": "きました", "furigana": "きました", "en": "came" },
      { "ja": "忘れて", "furigana": "忘[わす]れて", "en": "forget" },
      { "ja": "いきます", "furigana": "いきます", "en": "go on" }
    ]
  },
  {
    "kanji": "これからもっと忙しくなっていくでしょう",
    "kana": "これからもっといそがしくなっていくでしょう",
    "furigana": "これからもっと忙[いそが]しくなっていくでしょう",
    "translation": "It will become busier from now on.",
    "distractors": ["It will become less busy from now on.", "It will become busier next year."],
    "pattern": "p51",
    "wordBank": [
      { "ja": "これから", "furigana": "これから", "en": "from now on" },
      { "ja": "もっと", "furigana": "もっと", "en": "more" },
      { "ja": "忙しく", "furigana": "忙[いそが]しく", "en": "busy" },
      { "ja": "なって", "furigana": "なって", "en": "become" },
      { "ja": "いく", "furigana": "いく", "en": "go on" },
      { "ja": "でしょう", "furigana": "でしょう", "en": "probably" },
      { "ja": "暇", "furigana": "暇[ひま]", "en": "free" },
      { "ja": "きました", "furigana": "きました", "en": "came" }
    ]
  },
  {
    "kanji": "お腹が空いてきました",
    "kana": "おなかがすいてきました",
    "furigana": "お腹[なか]が空[す]いてきました",
    "translation": "I am getting hungry.",
    "distractors": ["I am getting thirsty.", "I am getting full."],
    "pattern": "p51",
    "wordBank": [
      { "ja": "お腹", "furigana": "お腹[なか]", "en": "stomach" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "空いて", "furigana": "空[す]いて", "en": "become empty" },
      { "ja": "きました", "furigana": "きました", "en": "came" },
      { "ja": "いっぱい", "furigana": "いっぱい", "en": "full" },
      { "ja": "減って", "furigana": "減[へ]って", "en": "decrease" }
    ]
  },
  {
    "kanji": "雨が降ってきました",
    "kana": "あめがふってきました",
    "furigana": "雨[あめ]が降[ふ]ってきました",
    "translation": "It has started to rain.",
    "distractors": ["It has started to snow.", "It has stopped raining."],
    "pattern": "p51",
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降って", "furigana": "降[ふ]って", "en": "fall" },
      { "ja": "きました", "furigana": "きました", "en": "came" },
      { "ja": "止んで", "furigana": "止[や]んで", "en": "stop" },
      { "ja": "いきます", "furigana": "いきます", "en": "go on" }
    ]
  },
  {
    "kanji": "先生にほめられました",
    "kana": "せんせいにほめられました",
    "furigana": "先生[せんせい]にほめられました",
    "translation": "I was praised by my teacher.",
    "distractors": ["I was scolded by my teacher.", "I praised my teacher."],
    "pattern": "p52",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "by" },
      { "ja": "ほめられました", "furigana": "ほめられました", "en": "was praised" },
      { "ja": "ほめました", "furigana": "ほめました", "en": "praised" },
      { "ja": "叱られました", "furigana": "叱[しか]られました", "en": "was scolded" }
    ]
  },
  {
    "kanji": "弟にケーキを食べられました",
    "kana": "おとうとにケーキをたべられました",
    "furigana": "弟[おとうと]にケーキを食[た]べられました",
    "translation": "My little brother ate my cake on me.",
    "distractors": ["I ate my little brother's cake.", "My little brother ate my pudding."],
    "pattern": "p52",
    "wordBank": [
      { "ja": "弟", "furigana": "弟[おとうと]", "en": "little brother" },
      { "ja": "に", "furigana": "に", "en": "by" },
      { "ja": "ケーキ", "furigana": "ケーキ", "en": "cake" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べられました", "furigana": "食[た]べられました", "en": "was eaten" },
      { "ja": "食べました", "furigana": "食[た]べました", "en": "ate" },
      { "ja": "作られました", "furigana": "作[つく]られました", "en": "was made" }
    ]
  },
  {
    "kanji": "雨に降られました",
    "kana": "あめにふられました",
    "furigana": "雨[あめ]に降[ふ]られました",
    "translation": "I got rained on.",
    "distractors": ["I got snowed on.", "I avoided the rain."],
    "pattern": "p52",
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "に", "furigana": "に", "en": "by" },
      { "ja": "降られました", "furigana": "降[ふ]られました", "en": "was fallen on" },
      { "ja": "降りました", "furigana": "降[ふ]りました", "en": "fell" },
      { "ja": "止みました", "furigana": "止[や]みました", "en": "stopped" }
    ]
  },
  {
    "kanji": "この本はたくさんの人に読まれています",
    "kana": "このほんはたくさんのひとによまれています",
    "furigana": "この本[ほん]はたくさんの人[ひと]に読[よ]まれています",
    "translation": "This book is read by many people.",
    "distractors": ["This book is read by few people.", "This magazine is read by many people."],
    "pattern": "p52",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "たくさんの", "furigana": "たくさんの", "en": "many" },
      { "ja": "人", "furigana": "人[ひと]", "en": "person" },
      { "ja": "に", "furigana": "に", "en": "by" },
      { "ja": "読まれて", "furigana": "読[よ]まれて", "en": "be read" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "書かれて", "furigana": "書[か]かれて", "en": "be written" },
      { "ja": "売られて", "furigana": "売[う]られて", "en": "be sold" }
    ]
  },
  {
    "kanji": "駅で財布を盗まれました",
    "kana": "えきでさいふをぬすまれました",
    "furigana": "駅[えき]で財布[さいふ]を盗[ぬす]まれました",
    "translation": "My wallet was stolen at the station.",
    "distractors": ["My wallet was stolen at the airport.", "My bag was stolen at the station."],
    "pattern": "p52",
    "wordBank": [
      { "ja": "駅", "furigana": "駅[えき]", "en": "station" },
      { "ja": "で", "furigana": "で", "en": "at" },
      { "ja": "財布", "furigana": "財布[さいふ]", "en": "wallet" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "盗まれました", "furigana": "盗[ぬす]まれました", "en": "was stolen" },
      { "ja": "盗みました", "furigana": "盗[ぬす]みました", "en": "stole" },
      { "ja": "拾いました", "furigana": "拾[ひろ]いました", "en": "picked up" }
    ]
  },
  {
    "kanji": "彼に笑われました",
    "kana": "かれにわらわれました",
    "furigana": "彼[かれ]に笑[わら]われました",
    "translation": "I was laughed at by him.",
    "distractors": ["I laughed at him.", "I was praised by him."],
    "pattern": "p52",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "に", "furigana": "に", "en": "by" },
      { "ja": "笑われました", "furigana": "笑[わら]われました", "en": "was laughed at" },
      { "ja": "笑いました", "furigana": "笑[わら]いました", "en": "laughed" },
      { "ja": "怒られました", "furigana": "怒[おこ]られました", "en": "was scolded" }
    ]
  },
  {
    "kanji": "母は私に野菜を食べさせました",
    "kana": "はははわたしにやさいをたべさせました",
    "furigana": "母[はは]は私[わたし]に野菜[やさい]を食[た]べさせました",
    "translation": "My mother made me eat vegetables.",
    "distractors": ["My mother let me eat vegetables.", "My mother made me eat fruit."],
    "pattern": "p53",
    "wordBank": [
      { "ja": "母", "furigana": "母[はは]", "en": "mother" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "私", "furigana": "私[わたし]", "en": "me" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "野菜", "furigana": "野菜[やさい]", "en": "vegetables" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "食べさせました", "furigana": "食[た]べさせました", "en": "made eat" },
      { "ja": "食べました", "furigana": "食[た]べました", "en": "ate" },
      { "ja": "飲ませました", "furigana": "飲[の]ませました", "en": "made drink" }
    ]
  },
  {
    "kanji": "先生は学生に本を読ませました",
    "kana": "せんせいはがくせいにほんをよませました",
    "furigana": "先生[せんせい]は学生[がくせい]に本[ほん]を読[よ]ませました",
    "translation": "The teacher made the students read the book.",
    "distractors": ["The teacher let the students read the book.", "The teacher made the students write a book."],
    "pattern": "p53",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "学生", "furigana": "学生[がくせい]", "en": "student" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "読ませました", "furigana": "読[よ]ませました", "en": "made read" },
      { "ja": "読みました", "furigana": "読[よ]みました", "en": "read" },
      { "ja": "書かせました", "furigana": "書[か]かせました", "en": "made write" }
    ]
  },
  {
    "kanji": "父は弟を買い物に行かせました",
    "kana": "ちちはおとうとをかいものにいかせました",
    "furigana": "父[ちち]は弟[おとうと]を買[か]い物[もの]に行[い]かせました",
    "translation": "My father sent my brother shopping.",
    "distractors": ["My father went shopping with my brother.", "My father sent me shopping."],
    "pattern": "p53",
    "wordBank": [
      { "ja": "父", "furigana": "父[ちち]", "en": "father" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "弟", "furigana": "弟[おとうと]", "en": "little brother" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買い物", "furigana": "買[か]い物[もの]", "en": "shopping" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "行かせました", "furigana": "行[い]かせました", "en": "made go" },
      { "ja": "行きました", "furigana": "行[い]きました", "en": "went" },
      { "ja": "来させました", "furigana": "来[こ]させました", "en": "made come" }
    ]
  },
  {
    "kanji": "部長は私を待たせました",
    "kana": "ぶちょうはわたしをまたせました",
    "furigana": "部長[ぶちょう]は私[わたし]を待[ま]たせました",
    "translation": "The manager kept me waiting.",
    "distractors": ["The manager waited for me.", "The manager kept him waiting."],
    "pattern": "p53",
    "wordBank": [
      { "ja": "部長", "furigana": "部長[ぶちょう]", "en": "manager" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "私", "furigana": "私[わたし]", "en": "me" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "待たせました", "furigana": "待[ま]たせました", "en": "made wait" },
      { "ja": "待ちました", "furigana": "待[ま]ちました", "en": "waited" },
      { "ja": "休ませました", "furigana": "休[やす]ませました", "en": "let rest" }
    ]
  },
  {
    "kanji": "子供を遊ばせました",
    "kana": "こどもをあそばせました",
    "furigana": "子供[こども]を遊[あそ]ばせました",
    "translation": "I let my child play.",
    "distractors": ["I made my child play.", "I let my child study."],
    "pattern": "p53",
    "wordBank": [
      { "ja": "子供", "furigana": "子供[こども]", "en": "child" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "遊ばせました", "furigana": "遊[あそ]ばせました", "en": "let play" },
      { "ja": "遊びました", "furigana": "遊[あそ]びました", "en": "played" },
      { "ja": "寝させました", "furigana": "寝[ね]させました", "en": "let sleep" }
    ]
  },
  {
    "kanji": "先生は私に日本語を話させました",
    "kana": "せんせいはわたしににほんごをはなさせました",
    "furigana": "先生[せんせい]は私[わたし]に日本語[にほんご]を話[はな]させました",
    "translation": "The teacher made me speak Japanese.",
    "distractors": ["The teacher let me speak Japanese.", "The teacher made me speak English."],
    "pattern": "p53",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "私", "furigana": "私[わたし]", "en": "me" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "話させました", "furigana": "話[はな]させました", "en": "made speak" },
      { "ja": "話しました", "furigana": "話[はな]しました", "en": "spoke" },
      { "ja": "聞かせました", "furigana": "聞[き]かせました", "en": "made listen" }
    ]
  },
  {
    "kanji": "そんなはずがない",
    "kana": "そんなはずがない",
    "furigana": "そんなはずがない",
    "translation": "That cannot be.",
    "distractors": ["That must be so.", "That might be so."],
    "pattern": "p46",
    "wordBank": [
      { "ja": "そんな", "furigana": "そんな", "en": "such" },
      { "ja": "はず", "furigana": "はず", "en": "should" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "ある", "furigana": "ある", "en": "be" },
      { "ja": "でしょう", "furigana": "でしょう", "en": "probably" }
    ]
  },
  {
    "kanji": "彼女のせいで遅れました",
    "kana": "かのじょのせいでおくれました",
    "furigana": "彼女[かのじょ]のせいで遅[おく]れました",
    "translation": "I was late because of her.",
    "distractors": ["I was late because of him.", "She was late because of me."],
    "pattern": "p49",
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "she" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "せい", "furigana": "せい", "en": "fault" },
      { "ja": "で", "furigana": "で", "en": "because of" },
      { "ja": "遅れました", "furigana": "遅[おく]れました", "en": "was late" },
      { "ja": "おかげ", "furigana": "おかげ", "en": "thanks" },
      { "ja": "間に合いました", "furigana": "間[ま]に合[あ]いました", "en": "was in time" }
    ]
  },
  {
    "kanji": "早く返してほしいです",
    "kana": "はやくかえしてほしいです",
    "furigana": "早[はや]く返[かえ]してほしいです",
    "translation": "I want you to give it back soon.",
    "distractors": ["I want you to give it back later.", "I don't want it back."],
    "pattern": "p50",
    "wordBank": [
      { "ja": "早く", "furigana": "早[はや]く", "en": "soon" },
      { "ja": "返して", "furigana": "返[かえ]して", "en": "give back" },
      { "ja": "ほしい", "furigana": "ほしい", "en": "want" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "借りて", "furigana": "借[か]りて", "en": "borrow" },
      { "ja": "待って", "furigana": "待[ま]って", "en": "wait" }
    ]
  },
  {
    "kanji": "先生に呼ばれました",
    "kana": "せんせいによばれました",
    "furigana": "先生[せんせい]に呼[よ]ばれました",
    "translation": "I was called by the teacher.",
    "distractors": ["I called the teacher.", "I was called by the manager."],
    "pattern": "p52",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "by" },
      { "ja": "呼ばれました", "furigana": "呼[よ]ばれました", "en": "was called" },
      { "ja": "呼びました", "furigana": "呼[よ]びました", "en": "called" },
      { "ja": "頼まれました", "furigana": "頼[たの]まれました", "en": "was asked" }
    ]
  }
];
