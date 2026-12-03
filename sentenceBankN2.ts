import { JapaneseSentence } from './types';

export const N2_SENTENCE_BANK: JapaneseSentence[] = [
  {
    "kanji": "彼が言ったことは嘘に違いありません",
    "kana": "かれがいったことはうそにちがいありません",
    "furigana": "彼[かれ]が言[い]ったことは嘘[うそ]に違[ちが]いありません",
    "translation": "There is no doubt that what he said is a lie.",
    "distractors": ["There is no doubt that what he said is true.", "There is no doubt that what she said is a lie."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "言った", "furigana": "言[い]った", "en": "said" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "嘘", "furigana": "嘘[うそ]", "en": "lie" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "違いありません", "furigana": "違[ちが]いありません", "en": "there is no doubt" },
      { "ja": "本当", "furigana": "本当[ほんとう]", "en": "truth " },
      { "ja": "を", "furigana": "を", "en": "object marker " }
    ]
  },
  {
    "kanji": "この問題は難しいからといって、諦めるわけにはいきません",
    "kana": "このもんだいはむずかしいからといって、あきらめるわけにはいきません",
    "furigana": "この問題[もんだい]は難[むずか]しいからといって、諦[あきら]めるわけにはいきません",
    "translation": "Just because this problem is difficult doesn't mean I can give up.",
    "distractors": ["Because this problem is difficult, I have to give up.", "Just because this problem is easy doesn't mean I can give up."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "問題", "furigana": "問題[もんだい]", "en": "problem" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "難しい", "furigana": "難[むずか]しい", "en": "difficult" },
      { "ja": "からといって", "furigana": "からといって", "en": "just because" },
      { "ja": "諦める", "furigana": "諦[あきら]める", "en": "to give up" },
      { "ja": "わけには", "furigana": "わけには", "en": "cannot (bring oneself to)" },
      { "ja": "いきません", "furigana": "いきません", "en": "cannot go" },
      { "ja": "簡単", "furigana": "簡単[かんたん]", "en": "easy " },
      { "ja": "いきます", "furigana": "いきます", "en": "can go" }
    ]
  },
  {
    "kanji": "上司の命令なので、残業せざるを得ません",
    "kana": "じょうしのめいれいなので、ざんぎょうせざるをえません",
    "furigana": "上司[じょうし]の命令[めいれい]なので、残業[ざんぎょう]せざるを得[え]ません",
    "translation": "Since it's my boss's order, I have no choice but to work overtime.",
    "distractors": ["Since it's my boss's order, I don't have to work overtime.", "Since it's my colleague's request, I have no choice but to work overtime."],
    "wordBank": [
      { "ja": "上司", "furigana": "上司[じょうし]", "en": "boss" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "命令", "furigana": "命令[めいれい]", "en": "order" },
      { "ja": "なので", "furigana": "なので", "en": "because" },
      { "ja": "残業", "furigana": "残業[ざんぎょう]", "en": "overtime" },
      { "ja": "せざるを", "furigana": "せざるを", "en": "have no choice but to" },
      { "ja": "得ません", "furigana": "得[え]ません", "en": "cannot" },
      { "ja": "同僚", "furigana": "同僚[どうりょう]", "en": "colleague " },
      { "ja": "得ます", "furigana": "得[え]ます", "en": "can" }
    ]
  },
  {
    "kanji": "このままでは、プロジェクトが失敗するおそれがあります",
    "kana": "このままでは、プロジェクトがしっぱいするおそれがあります",
    "furigana": "このままでは、プロジェクトが失敗[しっぱい]するおそれがあります",
    "translation": "If things continue like this, there is a risk that the project will fail.",
    "distractors": ["If things continue like this, there is no risk that the project will fail.", "If things continue like this, there is a risk that the plan will fail."],
    "wordBank": [
      { "ja": "このままでは", "furigana": "このままでは", "en": "if things continue like this" },
      { "ja": "プロジェクト", "furigana": "プロジェクト", "en": "project" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "失敗する", "furigana": "失敗[しっぱい]する", "en": "to fail" },
      { "ja": "おそれ", "furigana": "おそれ", "en": "risk" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "成功する", "furigana": "成功[せいこう]する", "en": "to succeed " },
      { "ja": "ありません", "furigana": "ありません", "en": "there is not" }
    ]
  },
  {
    "kanji": "彼女は英語が話せるわけではありません",
    "kana": "かのじょはえいごがはなせるわけではありません",
    "furigana": "彼女[かのじょ]は英語[えいご]が話[はな]せるわけではありません",
    "translation": "It's not that she can speak English (she can't).",
    "distractors": ["She can definitely speak English.", "It's not that she can speak French."],
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "she" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "英語", "furigana": "英語[えいご]", "en": "English" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "話せる", "furigana": "話[はな]せる", "en": "can speak" },
      { "ja": "わけでは", "furigana": "わけでは", "en": "it's not that" },
      { "ja": "ありません", "furigana": "ありません", "en": "is not" },
      { "ja": "あります", "furigana": "あります", "en": "is" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese " }
    ]
  },
  {
    "kanji": "明日の会議には、必ず出席すべきです",
    "kana": "あしたのかいぎには、かならずしゅっせきすべきです",
    "furigana": "明日[あした]の会議[かいぎ]には、必[かなら]ず出席[しゅっせき]すべきです",
    "translation": "You should definitely attend tomorrow's meeting.",
    "distractors": ["You shouldn't attend tomorrow's meeting.", "You should definitely attend today's meeting."],
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "会議", "furigana": "会議[かいぎ]", "en": "meeting" },
      { "ja": "には", "furigana": "には", "en": "at (the meeting)" },
      { "ja": "必ず", "furigana": "必[かなら]ず", "en": "definitely" },
      { "ja": "出席", "furigana": "出席[しゅっせき]", "en": "attendance" },
      { "ja": "すべき", "furigana": "すべき", "en": "should do" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "欠席", "furigana": "欠席[けっせき]", "en": "absence " },
      { "ja": "すべきではない", "furigana": "すべきではない", "en": "should not do" }
    ]
  },
  {
    "kanji": "彼は忙しいと言っているが、実際は暇なはずです",
    "kana": "かれはいそがしいといっているが、じっさいはひまなはずです",
    "furigana": "彼[かれ]は忙[いそが]しいと言[い]っているが、実際[じっさい]は暇[ひま]なはずです",
    "translation": "He says he's busy, but in reality, he should be free.",
    "distractors": ["He says he's busy, and in reality he is busy.", "He says he's free, but in reality he should be busy."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "忙しい", "furigana": "忙[いそが]しい", "en": "busy" },
      { "ja": "と", "furigana": "と", "en": "quotation particle" },
      { "ja": "言っている", "furigana": "言[い]っている", "en": "is saying" },
      { "ja": "が", "furigana": "が", "en": "but" },
      { "ja": "実際", "furigana": "実際[じっさい]", "en": "reality" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "暇", "furigana": "暇[ひま]", "en": "free" },
      { "ja": "な", "furigana": "な", "en": "na-adjective particle" },
      { "ja": "はず", "furigana": "はず", "en": "should be" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "暇なはずがない", "furigana": "暇[ひま]なはずがない", "en": "cannot be free" },
      { "ja": "本当に", "furigana": "本当[ほんとう]に", "en": "truly " }
    ]
  },
  {
    "kanji": "どんなにお金があっても、買えないものがあります",
    "kana": "どんなにおかねがあっても、かえないものがあります",
    "furigana": "どんなにお金[かね]があっても、買[か]えないものがあります",
    "translation": "No matter how much money you have, there are things you cannot buy.",
    "distractors": ["No matter how much money you have, you can buy anything.", "No matter how much time you have, there are things you cannot buy."],
    "wordBank": [
      { "ja": "どんなに", "furigana": "どんなに", "en": "no matter how" },
      { "ja": "お金", "furigana": "お金[かね]", "en": "money" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あっても", "furigana": "あっても", "en": "even if there is" },
      { "ja": "買えない", "furigana": "買[か]えない", "en": "cannot buy" },
      { "ja": "もの", "furigana": "もの", "en": "things" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there are" },
      { "ja": "買える", "furigana": "買[か]える", "en": "can buy" },
      { "ja": "なくても", "furigana": "なくても", "en": "even if there is not " }
    ]
  },
  {
    "kanji": "彼の話を聞いて、感動せずにはいられませんでした",
    "kana": "かれのはなしをきいて、かんどうせずにはいられませんでした",
    "furigana": "彼[かれ]の話[はなし]を聞[き]いて、感動[かんどう]せずにはいられませんでした",
    "translation": "I couldn't help but be moved by his story.",
    "distractors": ["I wasn't moved at all by his story.", "I couldn't help but laugh at his story."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "his" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "話", "furigana": "話[はなし]", "en": "story" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "listen to" },
      { "ja": "感動", "furigana": "感動[かんどう]", "en": "being moved" },
      { "ja": "せずには", "furigana": "せずには", "en": "without doing" },
      { "ja": "いられませんでした", "furigana": "いられませんでした", "en": "could not help but" },
      { "ja": "いられました", "furigana": "いられました", "en": "could help but" },
      { "ja": "笑って", "furigana": "笑[わら]って", "en": "laugh " }
    ]
  },
  {
    "kanji": "このレストランは値段が高いわりに、美味しくないです",
    "kana": "このレストランはねだんがたかいわりに、おいしくないです",
    "furigana": "このレストランは値段[ねだん]が高[たか]いわりに、美味[おい]しくないです",
    "translation": "This restaurant is not delicious considering how expensive it is.",
    "distractors": ["This restaurant is delicious considering how expensive it is.", "This restaurant is not delicious considering how cheap it is."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "レストラン", "furigana": "レストラン", "en": "restaurant" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "値段", "furigana": "値段[ねだん]", "en": "price" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "わりに", "furigana": "わりに", "en": "considering" },
      { "ja": "美味しくない", "furigana": "美味[おい]しくない", "en": "not delicious" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap " },
      { "ja": "美味しい", "furigana": "美味[おい]しい", "en": "delicious " }
    ]
  },
  {
    "kanji": "彼は大学を卒業したとたん、会社を辞めました",
    "kana": "かれはだいがくをそつぎょうしたとたん、かいしゃをやめました",
    "furigana": "彼[かれ]は大学[だいがく]を卒業[そつぎょう]したとたん、会社[かいしゃ]を辞[や]めました",
    "translation": "As soon as he graduated from university, he quit the company.",
    "distractors": ["As soon as he graduated from university, he joined the company.", "Long after he graduated from university, he quit the company."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "大学", "furigana": "大学[だいがく]", "en": "university" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "卒業した", "furigana": "卒業[そつぎょう]した", "en": "graduated" },
      { "ja": "とたん", "furigana": "とたん", "en": "as soon as" },
      { "ja": "会社", "furigana": "会社[かいしゃ]", "en": "company" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "辞めました", "furigana": "辞[や]めました", "en": "quit" },
      { "ja": "入社した", "furigana": "入社[にゅうしゃ]した", "en": "joined the company " },
      { "ja": "前に", "furigana": "前[まえ]に", "en": "before " }
    ]
  },
  {
    "kanji": "今回の試験は思ったより簡単でした",
    "kana": "こんかいのしけんはおもったよりかんたんでした",
    "furigana": "今回[こんかい]の試験[しけん]は思[おも]ったより簡単[かんたん]でした",
    "translation": "This time's exam was easier than I thought.",
    "distractors": ["This time's exam was harder than I thought.", "Last time's exam was easier than I thought."],
    "wordBank": [
      { "ja": "今回", "furigana": "今回[こんかい]", "en": "this time" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "試験", "furigana": "試験[しけん]", "en": "exam" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "思った", "furigana": "思[おも]った", "en": "thought" },
      { "ja": "より", "furigana": "より", "en": "than" },
      { "ja": "簡単", "furigana": "簡単[かんたん]", "en": "easy" },
      { "ja": "でした", "furigana": "でした", "en": "was" },
      { "ja": "難しい", "furigana": "難[むずか]しい", "en": "difficult " },
      { "ja": "ほど", "furigana": "ほど", "en": "to the extent of " }
    ]
  },
  {
    "kanji": "田中さんは怒りやすいことから、みんなに避けられています",
    "kana": "たなかさんはおこりやすいことから、みんなにさけられています",
    "furigana": "田中[たなか]さんは怒[おこ]りやすいことから、みんなに避[さ]けられています",
    "translation": "Because Mr. Tanaka gets angry easily, he is avoided by everyone.",
    "distractors": ["Because Mr. Tanaka is friendly, he is liked by everyone.", "Because Mr. Tanaka gets angry easily, he is respected by everyone."],
    "wordBank": [
      { "ja": "田中さん", "furigana": "田中[たなか]さん", "en": "Mr. Tanaka" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "怒りやすい", "furigana": "怒[おこ]りやすい", "en": "gets angry easily" },
      { "ja": "こと", "furigana": "こと", "en": "thing (nominalizer)" },
      { "ja": "から", "furigana": "から", "en": "because" },
      { "ja": "みんな", "furigana": "みんな", "en": "everyone" },
      { "ja": "に", "furigana": "に", "en": "by" },
      { "ja": "避けられています", "furigana": "避[さ]けられています", "en": "is being avoided" },
      { "ja": "好かれています", "furigana": "好[す]かれています", "en": "is being liked " },
      { "ja": "怒りにくい", "furigana": "怒[おこ]りにくい", "en": "doesn't get angry easily " }
    ]
  },
  {
    "kanji": "この薬を飲めば治るというものではありません",
    "kana": "このくすりをのめばなおるというものではありません",
    "furigana": "この薬[くすり]を飲[の]めば治[なお]るというものではありません",
    "translation": "It's not like you'll get better just by taking this medicine.",
    "distractors": ["You will definitely get better if you take this medicine.", "It's not like you'll get worse by taking this medicine."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "薬", "furigana": "薬[くすり]", "en": "medicine" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "飲めば", "furigana": "飲[の]めば", "en": "if you drink/take" },
      { "ja": "治る", "furigana": "治[なお]る", "en": "to get better" },
      { "ja": "という", "furigana": "という", "en": "called / that" },
      { "ja": "ものでは", "furigana": "ものでは", "en": "it's not that" },
      { "ja": "ありません", "furigana": "ありません", "en": "is not" },
      { "ja": "悪くなる", "furigana": "悪[わる]くなる", "en": "to get worse " },
      { "ja": "あります", "furigana": "あります", "en": "is" }
    ]
  },
  {
    "kanji": "彼が何を考えているか、私には見当もつきません",
    "kana": "かれがなにをかんがえているか、わたしにはけんとうもつきません",
    "furigana": "彼[かれ]が何[なに]を考[かんが]えているか、私[わたし]には見当[けんとう]もつきません",
    "translation": "I have no idea what he is thinking.",
    "distractors": ["I know exactly what he is thinking.", "I have no idea what she is thinking."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "何", "furigana": "何[なに]", "en": "what" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "考えている", "furigana": "考[かんが]えている", "en": "is thinking" },
      { "ja": "か", "furigana": "か", "en": "question particle" },
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "には", "furigana": "には", "en": "to me" },
      { "ja": "見当", "furigana": "見当[けんとう]", "en": "clue / idea" },
      { "ja": "も", "furigana": "も", "en": "even" },
      { "ja": "つきません", "furigana": "つきません", "en": "does not come (have no idea)" },
      { "ja": "つきます", "furigana": "つきます", "en": "comes" },
      { "ja": "感じている", "furigana": "感[かん]じている", "en": "is feeling " }
    ]
  },
  {
    "kanji": "彼女は歌手である反面、女優としても活躍しています",
    "kana": "かのじょはかしゅであるはんめん、じょゆうとしてもかつやくしています",
    "furigana": "彼女[かのじょ]は歌手[かしゅ]である反面[はんめん]、女優[じょゆう]としても活躍[かつやく]しています",
    "translation": "On one hand she is a singer, but on the other hand she is also active as an actress.",
    "distractors": ["She is a singer but not active as an actress.", "He is a singer and also active as an actor."],
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "she" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "歌手", "furigana": "歌手[かしゅ]", "en": "singer" },
      { "ja": "である", "furigana": "である", "en": "is (formal)" },
      { "ja": "反面", "furigana": "反面[はんめん]", "en": "on the other hand" },
      { "ja": "女優", "furigana": "女優[じょゆう]", "en": "actress" },
      { "ja": "として", "furigana": "として", "en": "as" },
      { "ja": "も", "furigana": "も", "en": "also" },
      { "ja": "活躍しています", "furigana": "活躍[かつやく]しています", "en": "is active" },
      { "ja": "作家", "furigana": "作家[さっか]", "en": "writer " },
      { "ja": "活躍していません", "furigana": "活躍[かつやく]していません", "en": "is not active" }
    ]
  },
  {
    "kanji": "予約しておいたおかげで、待たずにレストランに入れました",
    "kana": "よやくしておいたおかげで、またずにレストランにはいれました",
    "furigana": "予約[よやく]しておいたおかげで、待[ま]たずにレストランに入[はい]れました",
    "translation": "Thanks to making a reservation, we could enter the restaurant without waiting.",
    "distractors": ["Because we made a reservation, we had to wait to enter the restaurant.", "Thanks to making a reservation, we could enter the restaurant after waiting."],
    "wordBank": [
      { "ja": "予約して", "furigana": "予約[よやく]して", "en": "reserve (and)" },
      { "ja": "おいた", "furigana": "おいた", "en": "did in advance" },
      { "ja": "おかげで", "furigana": "おかげで", "en": "thanks to" },
      { "ja": "待たずに", "furigana": "待[ま]たずに", "en": "without waiting" },
      { "ja": "レストラン", "furigana": "レストラン", "en": "restaurant" },
      { "ja": "に", "furigana": "に", "en": "into" },
      { "ja": "入れました", "furigana": "入[はい]れました", "en": "could enter" },
      { "ja": "せいで", "furigana": "せいで", "en": "because of" },
      { "ja": "待ってから", "furigana": "待[ま]ってから", "en": "after waiting " }
    ]
  },
  {
    "kanji": "一生懸命勉強したにもかかわらず、試験に落ちてしまいました",
    "kana": "いっしょうけんめいべんきょうしたにもかかわらず、しけんにおちてしまいました",
    "furigana": "一生懸命[いっしょうけんめい]勉強[べんきょう]したにもかかわらず、試験[しけん]に落[お]ちてしまいました",
    "translation": "Despite studying very hard, I failed the exam.",
    "distractors": ["Because I studied very hard, I failed the exam.", "Despite studying very hard, I passed the exam."],
    "wordBank": [
      { "ja": "一生懸命", "furigana": "一生懸命[いっしょうけんめい]", "en": "very hard" },
      { "ja": "勉強した", "furigana": "勉強[べんきょう]した", "en": "studied" },
      { "ja": "にもかかわらず", "furigana": "にもかかわらず", "en": "despite" },
      { "ja": "試験", "furigana": "試験[しけん]", "en": "exam" },
      { "ja": "に", "furigana": "に", "en": "on" },
      { "ja": "落ちてしまいました", "furigana": "落[お]ちてしまいました", "en": "ended up failing" },
      { "ja": "合格しました", "furigana": "合格[ごうかく]しました", "en": "passed " },
      { "ja": "ので", "furigana": "ので", "en": "because " }
    ]
  },
  {
    "kanji": "このプロジェクトを成功させるためには、チームワークが欠かせません",
    "kana": "このプロジェクトをせいこうさせるためには、チームワークがかかせません",
    "furigana": "このプロジェクトを成功[せいこう]させるためには、チームワークが欠[か]かせません",
    "translation": "In order to make this project successful, teamwork is indispensable.",
    "distractors": ["In order to make this project successful, teamwork is not needed.", "In order to make this plan successful, teamwork is indispensable."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "プロジェクト", "furigana": "プロジェクト", "en": "project" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "成功させる", "furigana": "成功[せいこう]させる", "en": "make successful" },
      { "ja": "ためには", "furigana": "ためには", "en": "in order to" },
      { "ja": "チームワーク", "furigana": "チームワーク", "en": "teamwork" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "欠かせません", "furigana": "欠[か]かせません", "en": "indispensable" },
      { "ja": "失敗させる", "furigana": "失敗[しっぱい]させる", "en": "make fail " },
      { "ja": "欠かせます", "furigana": "欠[か]かせます", "en": "can be dispensed with " }
    ]
  },
  {
    "kanji": "こんなに遅くまで起きているなんて、明日は寝不足になるに決まっています",
    "kana": "こんなにおそくまでおきているなんて、あしたはねぶそくになるにきまっています",
    "furigana": "こんなに遅[おそ]くまで起[お]きているなんて、明日[あした]は寝不足[ねぶそく]になるに決[き]まっています",
    "translation": "Staying up this late, it's certain you'll be sleep-deprived tomorrow.",
    "distractors": ["Staying up this late, you might not be sleep-deprived tomorrow.", "Going to bed this early, it's certain you'll be sleep-deprived tomorrow."],
    "wordBank": [
      { "ja": "こんなに", "furigana": "こんなに", "en": "this much" },
      { "ja": "遅く", "furigana": "遅[おそ]く", "en": "late" },
      { "ja": "まで", "furigana": "まで", "en": "until" },
      { "ja": "起きている", "furigana": "起[お]きている", "en": "staying up" },
      { "ja": "なんて", "furigana": "なんて", "en": "that (expression of surprise)" },
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "寝不足", "furigana": "寝不足[ねぶそく]", "en": "sleep-deprived" },
      { "ja": "になる", "furigana": "になる", "en": "become" },
      { "ja": "に", "furigana": "に", "en": "particle" },
      { "ja": "決まっています", "furigana": "決[き]まっています", "en": "it's certain" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early " },
      { "ja": "決まっていません", "furigana": "決[き]まっていません", "en": "it's not certain" }
    ]
  },
  {
    "kanji": "環境問題は、私たち一人ひとりの意識にかかっています",
    "kana": "かんきょうもんだいは、わたしたちひとりひとりのいしきにかかっています",
    "furigana": "環境[かんきょう]問題[もんだい]は、私[わたし]たち一人[ひとり]ひとりの意識[いしき]にかかっています",
    "translation": "Environmental issues depend on the awareness of each one of us.",
    "distractors": ["Environmental issues do not depend on us at all.", "Economic issues depend on the awareness of each one of us."],
    "wordBank": [
      { "ja": "環境問題", "furigana": "環境[かんきょう]問題[もんだい]", "en": "environmental issues" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "私たち", "furigana": "私[わたし]たち", "en": "we" },
      { "ja": "一人ひとり", "furigana": "一人[ひとり]ひとり", "en": "each and every one" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "意識", "furigana": "意識[いしき]", "en": "awareness" },
      { "ja": "に", "furigana": "に", "en": "on" },
      { "ja": "かかっています", "furigana": "かかっています", "en": "depends on" },
      { "ja": "かかっていません", "furigana": "かかっていません", "en": "does not depend on" },
      { "ja": "無意識", "furigana": "無意識[むいしき]", "en": "unconsciousness " }
    ]
  },
  {
    "kanji": "彼は社長の前でも、平気で嘘をつくようです",
    "kana": "かれはしゃちょうのまえでも、へいきでうそをつくようです",
    "furigana": "彼[かれ]は社長[しゃちょう]の前[まえ]でも、平気[へいき]で嘘[うそ]をつくようです",
    "translation": "It seems he tells lies without hesitation even in front of the president.",
    "distractors": ["It seems he never tells lies in front of the president.", "It seems he tells lies without hesitation only in front of his friends."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "社長", "furigana": "社長[しゃちょう]", "en": "president" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "前", "furigana": "前[まえ]", "en": "front" },
      { "ja": "でも", "furigana": "でも", "en": "even in" },
      { "ja": "平気", "furigana": "平気[へいき]", "en": "without hesitation" },
      { "ja": "で", "furigana": "で", "en": "with" },
      { "ja": "嘘", "furigana": "嘘[うそ]", "en": "lie" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "つく", "furigana": "つく", "en": "tell (a lie)" },
      { "ja": "よう", "furigana": "よう", "en": "seems" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "本当", "furigana": "本当[ほんとう]", "en": "truth " },
      { "ja": "後ろ", "furigana": "後[うし]ろ", "en": "behind " }
    ]
  },
  {
    "kanji": "雨が降ろうが降るまいが、イベントは予定通り行われます",
    "kana": "あめがふろうがふるまいが、イベントはよていどおりおこなわれます",
    "furigana": "雨[あめ]が降[ふ]ろうが降[ふ]るまいが、イベントは予定[よてい]通[どお]り行[おこな]われます",
    "translation": "Whether it rains or not, the event will be held as scheduled.",
    "distractors": ["If it rains, the event will be cancelled.", "Whether it rains or not, the event will be postponed."],
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降ろうが", "furigana": "降[ふ]ろうが", "en": "whether it rains" },
      { "ja": "降るまいが", "furigana": "降[ふ]るまいが", "en": "or not" },
      { "ja": "イベント", "furigana": "イベント", "en": "event" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "予定通り", "furigana": "予定[よてい]通[どお]り", "en": "as scheduled" },
      { "ja": "行われます", "furigana": "行[おこな]われます", "en": "will be held" },
      { "ja": "中止されます", "furigana": "中止[ちゅうし]されます", "en": "will be canceled " },
      { "ja": "予定と違って", "furigana": "予定[よてい]と違[ちが]って", "en": "differently from the schedule " }
    ]
  },
  {
    "kanji": "この本は子供向けにしては、内容が難しすぎます",
    "kana": "このほんはこどもむけにしては、ないようがむずかしすぎます",
    "furigana": "この本[ほん]は子供[こども]向[む]けにしては、内容[ないよう]が難[むずか]しすぎます",
    "translation": "For a children's book, the content is too difficult.",
    "distractors": ["For a children's book, the content is too easy.", "For an adult's book, the content is too difficult."],
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "子供向け", "furigana": "子供[こども]向[む]け", "en": "for children" },
      { "ja": "にしては", "furigana": "にしては", "en": "considering" },
      { "ja": "内容", "furigana": "内容[ないよう]", "en": "content" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "難しすぎます", "furigana": "難[むずか]しすぎます", "en": "is too difficult" },
      { "ja": "大人向け", "furigana": "大人[おとな]向[む]け", "en": "for adults " },
      { "ja": "簡単すぎます", "furigana": "簡単[かんたん]すぎます", "en": "is too easy " }
    ]
  },
  {
    "kanji": "彼は怒っているというより、むしろ悲しんでいるように見えます",
    "kana": "かれはおこっているというより、むしろかなしんでいるようにみえます",
    "furigana": "彼[かれ]は怒[おこ]っているというより、むしろ悲[かな]しんでいるように見[み]えます",
    "translation": "Rather than being angry, he looks sad.",
    "distractors": ["Rather than being sad, he looks angry.", "He looks both angry and sad."],
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "怒っている", "furigana": "怒[おこ]っている", "en": "is angry" },
      { "ja": "というより", "furigana": "というより", "en": "rather than" },
      { "ja": "むしろ", "furigana": "むしろ", "en": "rather" },
      { "ja": "悲しんでいる", "furigana": "悲[かな]しんでいる", "en": "is sad" },
      { "ja": "ように", "furigana": "ように", "en": "as if / like" },
      { "ja": "見えます", "furigana": "見[み]えます", "en": "looks" },
      { "ja": "嬉しんでいる", "furigana": "嬉[うれ]しんでいる", "en": "is happy " },
      { "ja": "聞こえます", "furigana": "聞[き]こえます", "en": "can be heard " }
    ]
  },
  {
    "kanji": "嫌いなわけではない",
    "kana": "きらいなわけではない",
    "furigana": "嫌[きら]いなわけではない",
    "translation": "It is not that I dislike it.",
    "distractors": ["I definitely dislike it.", "It is not that I like it."],
    "pattern": "p54",
    "wordBank": [
      { "ja": "嫌い", "furigana": "嫌[きら]い", "en": "dislike" },
      { "ja": "な", "furigana": "な", "en": "is" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "で", "furigana": "で", "en": "not" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "好き", "furigana": "好[す]き", "en": "like" },
      { "ja": "苦手", "furigana": "苦手[にがて]", "en": "poor at" }
    ]
  },
  {
    "kanji": "全部知っているわけではない",
    "kana": "ぜんぶしっているわけではない",
    "furigana": "全部[ぜんぶ]知[し]っているわけではない",
    "translation": "It is not that I know everything.",
    "distractors": ["I know everything.", "It is not that I know nothing."],
    "pattern": "p54",
    "wordBank": [
      { "ja": "全部", "furigana": "全部[ぜんぶ]", "en": "all" },
      { "ja": "知って", "furigana": "知[し]って", "en": "know" },
      { "ja": "いる", "furigana": "いる", "en": "be" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "で", "furigana": "で", "en": "not" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "忘れた", "furigana": "忘[わす]れた", "en": "forgot" },
      { "ja": "覚えて", "furigana": "覚[おぼ]えて", "en": "memorise" }
    ]
  },
  {
    "kanji": "日本に住んでいるわけではない",
    "kana": "にほんにすんでいるわけではない",
    "furigana": "日本[にほん]に住[す]んでいるわけではない",
    "translation": "It is not that I live in Japan.",
    "distractors": ["I live in Japan.", "It is not that I live in China."],
    "pattern": "p54",
    "wordBank": [
      { "ja": "日本", "furigana": "日本[にほん]", "en": "Japan" },
      { "ja": "に", "furigana": "に", "en": "in" },
      { "ja": "住んで", "furigana": "住[す]んで", "en": "live" },
      { "ja": "いる", "furigana": "いる", "en": "be" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "で", "furigana": "で", "en": "not" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "行って", "furigana": "行[い]って", "en": "go" },
      { "ja": "働いて", "furigana": "働[はたら]いて", "en": "work" }
    ]
  },
  {
    "kanji": "高いわけではない",
    "kana": "たかいわけではない",
    "furigana": "高[たか]いわけではない",
    "translation": "It is not that it is expensive.",
    "distractors": ["It is definitely expensive.", "It is not that it is cheap."],
    "pattern": "p54",
    "wordBank": [
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "で", "furigana": "で", "en": "not" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" },
      { "ja": "おいしい", "furigana": "おいしい", "en": "delicious" }
    ]
  },
  {
    "kanji": "毎日勉強しているわけではない",
    "kana": "まいにちべんきょうしているわけではない",
    "furigana": "毎日[まいにち]勉強[べんきょう]しているわけではない",
    "translation": "It is not that I study every day.",
    "distractors": ["I study every day.", "It is not that I study every week."],
    "pattern": "p54",
    "wordBank": [
      { "ja": "毎日", "furigana": "毎日[まいにち]", "en": "every day" },
      { "ja": "勉強", "furigana": "勉強[べんきょう]", "en": "study" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "いる", "furigana": "いる", "en": "be" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "で", "furigana": "で", "en": "not" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "休んで", "furigana": "休[やす]んで", "en": "rest" },
      { "ja": "遊んで", "furigana": "遊[あそ]んで", "en": "play" }
    ]
  },
  {
    "kanji": "もう終わったわけではない",
    "kana": "もうおわったわけではない",
    "furigana": "もう終[お]わったわけではない",
    "translation": "It is not that it is already over.",
    "distractors": ["It is already over.", "It is not that it has already begun."],
    "pattern": "p54",
    "wordBank": [
      { "ja": "もう", "furigana": "もう", "en": "already" },
      { "ja": "終わった", "furigana": "終[お]わった", "en": "finished" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "で", "furigana": "で", "en": "not" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "始まった", "furigana": "始[はじ]まった", "en": "started" },
      { "ja": "続いた", "furigana": "続[つづ]いた", "en": "continued" }
    ]
  },
  {
    "kanji": "静かというより寂しいです",
    "kana": "しずかというよりさびしいです",
    "furigana": "静[しず]かというより寂[さび]しいです",
    "translation": "Rather than quiet, it is lonely.",
    "distractors": ["Rather than lonely, it is quiet.", "It is both quiet and lonely."],
    "pattern": "p55",
    "wordBank": [
      { "ja": "静か", "furigana": "静[しず]か", "en": "quiet" },
      { "ja": "というより", "furigana": "というより", "en": "rather than" },
      { "ja": "寂しい", "furigana": "寂[さび]しい", "en": "lonely" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "にぎやか", "furigana": "にぎやか", "en": "lively" },
      { "ja": "楽しい", "furigana": "楽[たの]しい", "en": "enjoyable" }
    ]
  },
  {
    "kanji": "安いというより古いです",
    "kana": "やすいというよりふるいです",
    "furigana": "安[やす]いというより古[ふる]いです",
    "translation": "Rather than cheap, it is old.",
    "distractors": ["Rather than old, it is cheap.", "It is both cheap and old."],
    "pattern": "p55",
    "wordBank": [
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" },
      { "ja": "というより", "furigana": "というより", "en": "rather than" },
      { "ja": "古い", "furigana": "古[ふる]い", "en": "old" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "新しい", "furigana": "新[あたら]しい", "en": "new" }
    ]
  },
  {
    "kanji": "忙しいというより疲れています",
    "kana": "いそがしいというよりつかれています",
    "furigana": "忙[いそが]しいというより疲[つか]れています",
    "translation": "Rather than busy, I am tired.",
    "distractors": ["Rather than tired, I am busy.", "I am both busy and tired."],
    "pattern": "p55",
    "wordBank": [
      { "ja": "忙しい", "furigana": "忙[いそが]しい", "en": "busy" },
      { "ja": "というより", "furigana": "というより", "en": "rather than" },
      { "ja": "疲れて", "furigana": "疲[つか]れて", "en": "tired" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "暇", "furigana": "暇[ひま]", "en": "free" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" }
    ]
  },
  {
    "kanji": "嫌いというより苦手です",
    "kana": "きらいというよりにがてです",
    "furigana": "嫌[きら]いというより苦手[にがて]です",
    "translation": "Rather than dislike, I am just not good at it.",
    "distractors": ["Rather than not being good at it, I dislike it.", "I both dislike it and am not good at it."],
    "pattern": "p55",
    "wordBank": [
      { "ja": "嫌い", "furigana": "嫌[きら]い", "en": "dislike" },
      { "ja": "というより", "furigana": "というより", "en": "rather than" },
      { "ja": "苦手", "furigana": "苦手[にがて]", "en": "poor at" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "好き", "furigana": "好[す]き", "en": "like" },
      { "ja": "得意", "furigana": "得意[とくい]", "en": "good at" }
    ]
  },
  {
    "kanji": "説明というより感想です",
    "kana": "せつめいというよりかんそうです",
    "furigana": "説明[せつめい]というより感想[かんそう]です",
    "translation": "Rather than an explanation, it is an impression.",
    "distractors": ["Rather than an impression, it is an explanation.", "It is both an explanation and an impression."],
    "pattern": "p55",
    "wordBank": [
      { "ja": "説明", "furigana": "説明[せつめい]", "en": "explanation" },
      { "ja": "というより", "furigana": "というより", "en": "rather than" },
      { "ja": "感想", "furigana": "感想[かんそう]", "en": "impression" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "質問", "furigana": "質問[しつもん]", "en": "question" },
      { "ja": "理由", "furigana": "理由[りゆう]", "en": "reason" }
    ]
  },
  {
    "kanji": "彼がやったに違いない",
    "kana": "かれがやったにちがいない",
    "furigana": "彼[かれ]がやったに違[ちが]いない",
    "translation": "He must have done it.",
    "distractors": ["He cannot have done it.", "She must have done it."],
    "pattern": "p56",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "やった", "furigana": "やった", "en": "did" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "違いない", "furigana": "違[ちが]いない", "en": "must be" },
      { "ja": "見た", "furigana": "見[み]た", "en": "saw" },
      { "ja": "聞いた", "furigana": "聞[き]いた", "en": "heard" }
    ]
  },
  {
    "kanji": "明日は雨に違いない",
    "kana": "あしたはあめにちがいない",
    "furigana": "明日[あした]は雨[あめ]に違[ちが]いない",
    "translation": "It must rain tomorrow.",
    "distractors": ["It cannot rain tomorrow.", "It must rain today."],
    "pattern": "p56",
    "wordBank": [
      { "ja": "明日", "furigana": "明日[あした]", "en": "tomorrow" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "違いない", "furigana": "違[ちが]いない", "en": "must be" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "でしょう", "furigana": "でしょう", "en": "probably" }
    ]
  },
  {
    "kanji": "これは本物に違いない",
    "kana": "これはほんものにちがいない",
    "furigana": "これは本物[ほんもの]に違[ちが]いない",
    "translation": "This must be genuine.",
    "distractors": ["This cannot be genuine.", "That must be genuine."],
    "pattern": "p56",
    "wordBank": [
      { "ja": "これ", "furigana": "これ", "en": "this" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "本物", "furigana": "本物[ほんもの]", "en": "genuine article" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "違いない", "furigana": "違[ちが]いない", "en": "must be" },
      { "ja": "偽物", "furigana": "偽物[にせもの]", "en": "fake" },
      { "ja": "安物", "furigana": "安物[やすもの]", "en": "cheap article" }
    ]
  },
  {
    "kanji": "彼女は怒っているに違いない",
    "kana": "かのじょはおこっているにちがいない",
    "furigana": "彼女[かのじょ]は怒[おこ]っているに違[ちが]いない",
    "translation": "She must be angry.",
    "distractors": ["She cannot be angry.", "He must be angry."],
    "pattern": "p56",
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "she" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "怒って", "furigana": "怒[おこ]って", "en": "be angry" },
      { "ja": "いる", "furigana": "いる", "en": "be" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "違いない", "furigana": "違[ちが]いない", "en": "must be" },
      { "ja": "笑って", "furigana": "笑[わら]って", "en": "laugh" },
      { "ja": "泣いて", "furigana": "泣[な]いて", "en": "cry" }
    ]
  },
  {
    "kanji": "誰かが来たに違いない",
    "kana": "だれかがきたにちがいない",
    "furigana": "誰[だれ]かが来[き]たに違[ちが]いない",
    "translation": "Someone must have come.",
    "distractors": ["No one can have come.", "Someone must have left."],
    "pattern": "p56",
    "wordBank": [
      { "ja": "誰か", "furigana": "誰[だれ]か", "en": "someone" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "来た", "furigana": "来[き]た", "en": "came" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "違いない", "furigana": "違[ちが]いない", "en": "must be" },
      { "ja": "帰った", "furigana": "帰[かえ]った", "en": "went home" },
      { "ja": "出た", "furigana": "出[で]た", "en": "left" }
    ]
  },
  {
    "kanji": "これは夢に違いない",
    "kana": "これはゆめにちがいない",
    "furigana": "これは夢[ゆめ]に違[ちが]いない",
    "translation": "This must be a dream.",
    "distractors": ["This cannot be a dream.", "That must be a dream."],
    "pattern": "p56",
    "wordBank": [
      { "ja": "これ", "furigana": "これ", "en": "this" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "夢", "furigana": "夢[ゆめ]", "en": "dream" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "違いない", "furigana": "違[ちが]いない", "en": "must be" },
      { "ja": "本当", "furigana": "本当[ほんとう]", "en": "truth" },
      { "ja": "話", "furigana": "話[はなし]", "en": "story" }
    ]
  },
  {
    "kanji": "それはただの噂にすぎない",
    "kana": "それはただのうわさにすぎない",
    "furigana": "それはただの噂[うわさ]にすぎない",
    "translation": "That is nothing more than a rumour.",
    "distractors": ["That is an important fact.", "That is nothing more than a lie."],
    "pattern": "p57",
    "wordBank": [
      { "ja": "それ", "furigana": "それ", "en": "that" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ただの", "furigana": "ただの", "en": "mere" },
      { "ja": "噂", "furigana": "噂[うわさ]", "en": "rumour" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "すぎない", "furigana": "すぎない", "en": "nothing more than" },
      { "ja": "事実", "furigana": "事実[じじつ]", "en": "fact" },
      { "ja": "本当", "furigana": "本当[ほんとう]", "en": "truth" }
    ]
  },
  {
    "kanji": "私は学生にすぎない",
    "kana": "わたしはがくせいにすぎない",
    "furigana": "私[わたし]は学生[がくせい]にすぎない",
    "translation": "I am nothing more than a student.",
    "distractors": ["I am a student with great responsibility.", "I am nothing more than a teacher."],
    "pattern": "p57",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "学生", "furigana": "学生[がくせい]", "en": "student" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "すぎない", "furigana": "すぎない", "en": "nothing more than" },
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "社長", "furigana": "社長[しゃちょう]", "en": "president" }
    ]
  },
  {
    "kanji": "これは始まりにすぎない",
    "kana": "これははじまりにすぎない",
    "furigana": "これは始[はじ]まりにすぎない",
    "translation": "This is only the beginning.",
    "distractors": ["This is the end.", "This is only the middle."],
    "pattern": "p57",
    "wordBank": [
      { "ja": "これ", "furigana": "これ", "en": "this" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "始まり", "furigana": "始[はじ]まり", "en": "beginning" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "すぎない", "furigana": "すぎない", "en": "nothing more than" },
      { "ja": "終わり", "furigana": "終[お]わり", "en": "end" },
      { "ja": "続き", "furigana": "続[つづ]き", "en": "continuation" }
    ]
  },
  {
    "kanji": "彼はまだ子供にすぎない",
    "kana": "かれはまだこどもにすぎない",
    "furigana": "彼[かれ]はまだ子供[こども]にすぎない",
    "translation": "He is still only a child.",
    "distractors": ["He is already an adult.", "She is still only a child."],
    "pattern": "p57",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "まだ", "furigana": "まだ", "en": "still" },
      { "ja": "子供", "furigana": "子供[こども]", "en": "child" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "すぎない", "furigana": "すぎない", "en": "nothing more than" },
      { "ja": "大人", "furigana": "大人[おとな]", "en": "adult" },
      { "ja": "学生", "furigana": "学生[がくせい]", "en": "student" }
    ]
  },
  {
    "kanji": "それは一度の失敗にすぎない",
    "kana": "それはいちどのしっぱいにすぎない",
    "furigana": "それは一度[いちど]の失敗[しっぱい]にすぎない",
    "translation": "That is only one failure.",
    "distractors": ["That is a serious failure.", "That is only one success."],
    "pattern": "p57",
    "wordBank": [
      { "ja": "それ", "furigana": "それ", "en": "that" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "一度", "furigana": "一度[いちど]", "en": "once" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "失敗", "furigana": "失敗[しっぱい]", "en": "failure" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "すぎない", "furigana": "すぎない", "en": "nothing more than" },
      { "ja": "成功", "furigana": "成功[せいこう]", "en": "success" },
      { "ja": "問題", "furigana": "問題[もんだい]", "en": "problem" }
    ]
  },
  {
    "kanji": "行かざるを得ない",
    "kana": "いかざるをえない",
    "furigana": "行[い]かざるを得[え]ない",
    "translation": "I have no choice but to go.",
    "distractors": ["I don't have to go.", "I have no choice but to stay."],
    "pattern": "p58",
    "wordBank": [
      { "ja": "行か", "furigana": "行[い]か", "en": "go" },
      { "ja": "ざる", "furigana": "ざる", "en": "not" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "得ない", "furigana": "得[え]ない", "en": "cannot" },
      { "ja": "帰ら", "furigana": "帰[かえ]ら", "en": "return" },
      { "ja": "来", "furigana": "来[こ]", "en": "come" }
    ]
  },
  {
    "kanji": "雨なので中止せざるを得ない",
    "kana": "あめなのでちゅうしせざるをえない",
    "furigana": "雨[あめ]なので中止[ちゅうし]せざるを得[え]ない",
    "translation": "Because of the rain, we have no choice but to cancel.",
    "distractors": ["Because of the rain, we don't have to cancel.", "Because of the snow, we have no choice but to cancel."],
    "pattern": "p58",
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "なので", "furigana": "なので", "en": "because" },
      { "ja": "中止", "furigana": "中止[ちゅうし]", "en": "cancellation" },
      { "ja": "せ", "furigana": "せ", "en": "do" },
      { "ja": "ざる", "furigana": "ざる", "en": "not" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "得ない", "furigana": "得[え]ない", "en": "cannot" },
      { "ja": "続けて", "furigana": "続[つづ]けて", "en": "continue" },
      { "ja": "始めて", "furigana": "始[はじ]めて", "en": "begin" }
    ]
  },
  {
    "kanji": "認めざるを得ない",
    "kana": "みとめざるをえない",
    "furigana": "認[みと]めざるを得[え]ない",
    "translation": "I have to admit it.",
    "distractors": ["I don't have to admit it.", "I have to deny it."],
    "pattern": "p58",
    "wordBank": [
      { "ja": "認め", "furigana": "認[みと]め", "en": "admit" },
      { "ja": "ざる", "furigana": "ざる", "en": "not" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "得ない", "furigana": "得[え]ない", "en": "cannot" },
      { "ja": "断り", "furigana": "断[ことわ]り", "en": "refuse" },
      { "ja": "決め", "furigana": "決[き]め", "en": "decide" }
    ]
  },
  {
    "kanji": "払わざるを得ない",
    "kana": "はらわざるをえない",
    "furigana": "払[はら]わざるを得[え]ない",
    "translation": "I have to pay.",
    "distractors": ["I don't have to pay.", "I have no choice but to wait."],
    "pattern": "p58",
    "wordBank": [
      { "ja": "払わ", "furigana": "払[はら]わ", "en": "pay" },
      { "ja": "ざる", "furigana": "ざる", "en": "not" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "得ない", "furigana": "得[え]ない", "en": "cannot" },
      { "ja": "借り", "furigana": "借[か]り", "en": "borrow" },
      { "ja": "使い", "furigana": "使[つか]い", "en": "use" }
    ]
  },
  {
    "kanji": "彼は辞めざるを得ない",
    "kana": "かれはやめざるをえない",
    "furigana": "彼[かれ]は辞[や]めざるを得[え]ない",
    "translation": "He has no choice but to quit.",
    "distractors": ["He doesn't have to quit.", "She has no choice but to quit."],
    "pattern": "p58",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "辞め", "furigana": "辞[や]め", "en": "quit" },
      { "ja": "ざる", "furigana": "ざる", "en": "not" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "得ない", "furigana": "得[え]ない", "en": "cannot" },
      { "ja": "続け", "furigana": "続[つづ]け", "en": "continue" },
      { "ja": "始め", "furigana": "始[はじ]め", "en": "begin" }
    ]
  },
  {
    "kanji": "それはお答えしかねます",
    "kana": "それはおこたえしかねます",
    "furigana": "それはお答[こた]えしかねます",
    "translation": "I am afraid I cannot answer that.",
    "distractors": ["I can certainly answer that.", "I am afraid I cannot ask that."],
    "pattern": "p59",
    "wordBank": [
      { "ja": "それ", "furigana": "それ", "en": "that" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "お", "furigana": "お", "en": "polite prefix" },
      { "ja": "答え", "furigana": "答[こた]え", "en": "answer" },
      { "ja": "しかねます", "furigana": "しかねます", "en": "find it hard to" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "聞きます", "furigana": "聞[き]きます", "en": "ask" }
    ]
  },
  {
    "kanji": "ご要望には応じかねます",
    "kana": "ごようぼうにはおうじかねます",
    "furigana": "ご要望[ようぼう]には応[おう]じかねます",
    "translation": "I am afraid I cannot meet your request.",
    "distractors": ["I can certainly meet your request.", "I am afraid I cannot accept your apology."],
    "pattern": "p59",
    "wordBank": [
      { "ja": "ご", "furigana": "ご", "en": "polite prefix" },
      { "ja": "要望", "furigana": "要望[ようぼう]", "en": "request" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "応じ", "furigana": "応[おう]じ", "en": "meet" },
      { "ja": "かねます", "furigana": "かねます", "en": "find it hard to" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "答え", "furigana": "答[こた]え", "en": "answer" }
    ]
  },
  {
    "kanji": "私では判断しかねます",
    "kana": "わたしでははんだんしかねます",
    "furigana": "私[わたし]では判断[はんだん]しかねます",
    "translation": "I am not in a position to judge.",
    "distractors": ["I can certainly judge that.", "He is not in a position to judge."],
    "pattern": "p59",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "では", "furigana": "では", "en": "as for" },
      { "ja": "判断", "furigana": "判断[はんだん]", "en": "judgement" },
      { "ja": "しかねます", "furigana": "しかねます", "en": "find it hard to" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "決めます", "furigana": "決[き]めます", "en": "decide" }
    ]
  },
  {
    "kanji": "その話は信じかねます",
    "kana": "そのはなしはしんじかねます",
    "furigana": "その話[はなし]は信[しん]じかねます",
    "translation": "I find that story hard to believe.",
    "distractors": ["I find that story easy to believe.", "I find that rumour hard to believe."],
    "pattern": "p59",
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "that" },
      { "ja": "話", "furigana": "話[はなし]", "en": "story" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "信じ", "furigana": "信[しん]じ", "en": "believe" },
      { "ja": "かねます", "furigana": "かねます", "en": "find it hard to" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "聞きます", "furigana": "聞[き]きます", "en": "ask" },
      { "ja": "話します", "furigana": "話[はな]します", "en": "speak" }
    ]
  },
  {
    "kanji": "承知しかねます",
    "kana": "しょうちしかねます",
    "furigana": "承知[しょうち]しかねます",
    "translation": "I am afraid I cannot agree to that.",
    "distractors": ["I can certainly agree to that.", "I am afraid I cannot refuse that."],
    "pattern": "p59",
    "wordBank": [
      { "ja": "承知", "furigana": "承知[しょうち]", "en": "consent" },
      { "ja": "しかねます", "furigana": "しかねます", "en": "find it hard to" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "決めます", "furigana": "決[き]めます", "en": "decide" },
      { "ja": "答えます", "furigana": "答[こた]えます", "en": "answer" }
    ]
  },
  {
    "kanji": "冬はかぜを引きがちです",
    "kana": "ふゆはかぜをひきがちです",
    "furigana": "冬[ふゆ]はかぜを引[ひ]きがちです",
    "translation": "In winter people tend to catch colds.",
    "distractors": ["In winter people rarely catch colds.", "In summer people tend to catch colds."],
    "pattern": "p60",
    "wordBank": [
      { "ja": "冬", "furigana": "冬[ふゆ]", "en": "winter" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "かぜ", "furigana": "かぜ", "en": "cold" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "引きがち", "furigana": "引[ひ]きがち", "en": "tend to catch" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "夏", "furigana": "夏[なつ]", "en": "summer" },
      { "ja": "治し", "furigana": "治[なお]し", "en": "cure" }
    ]
  },
  {
    "kanji": "彼は遅れがちです",
    "kana": "かれはおくれがちです",
    "furigana": "彼[かれ]は遅[おく]れがちです",
    "translation": "He tends to be late.",
    "distractors": ["He rarely is late.", "She tends to be late."],
    "pattern": "p60",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "遅れがち", "furigana": "遅[おく]れがち", "en": "tend to be late" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "早く", "furigana": "早[はや]く", "en": "early" },
      { "ja": "来て", "furigana": "来[き]て", "en": "come" }
    ]
  },
  {
    "kanji": "曇りがちの天気です",
    "kana": "くもりがちのてんきです",
    "furigana": "曇[くも]りがちの天気[てんき]です",
    "translation": "The weather tends to be cloudy.",
    "distractors": ["The weather tends to be sunny.", "The weather is definitely cloudy."],
    "pattern": "p60",
    "wordBank": [
      { "ja": "曇りがち", "furigana": "曇[くも]りがち", "en": "tending to be cloudy" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "天気", "furigana": "天気[てんき]", "en": "weather" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "晴れ", "furigana": "晴[は]れ", "en": "clear weather" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" }
    ]
  },
  {
    "kanji": "私は忘れがちです",
    "kana": "わたしはわすれがちです",
    "furigana": "私[わたし]は忘[わす]れがちです",
    "translation": "I tend to forget things.",
    "distractors": ["I never forget things.", "He tends to forget things."],
    "pattern": "p60",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "I" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "忘れがち", "furigana": "忘[わす]れがち", "en": "tend to forget" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "覚えて", "furigana": "覚[おぼ]えて", "en": "memorise" },
      { "ja": "気をつけて", "furigana": "気[き]をつけて", "en": "be careful" }
    ]
  },
  {
    "kanji": "彼女は休みがちです",
    "kana": "かのじょはやすみがちです",
    "furigana": "彼女[かのじょ]は休[やす]みがちです",
    "translation": "She tends to take days off.",
    "distractors": ["She rarely takes days off.", "He tends to take days off."],
    "pattern": "p60",
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "she" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "休みがち", "furigana": "休[やす]みがち", "en": "tend to take time off" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "働き", "furigana": "働[はたら]き", "en": "work" },
      { "ja": "遅れ", "furigana": "遅[おく]れ", "en": "be late" }
    ]
  },
  {
    "kanji": "彼は子供っぽいです",
    "kana": "かれはこどもっぽいです",
    "furigana": "彼[かれ]は子供[こども]っぽいです",
    "translation": "He is childish.",
    "distractors": ["He is mature.", "She is childish."],
    "pattern": "p61",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "子供", "furigana": "子供[こども]", "en": "child" },
      { "ja": "っぽい", "furigana": "っぽい", "en": "-ish" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "大人", "furigana": "大人[おとな]", "en": "adult" },
      { "ja": "らしい", "furigana": "らしい", "en": "apparently" }
    ]
  },
  {
    "kanji": "この色は赤っぽいです",
    "kana": "このいろはあかっぽいです",
    "furigana": "この色[いろ]は赤[あか]っぽいです",
    "translation": "This colour is reddish.",
    "distractors": ["This colour is bluish.", "This colour is definitely red."],
    "pattern": "p61",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "色", "furigana": "色[いろ]", "en": "colour" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "赤", "furigana": "赤[あか]", "en": "red" },
      { "ja": "っぽい", "furigana": "っぽい", "en": "-ish" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "青", "furigana": "青[あお]", "en": "blue" },
      { "ja": "白", "furigana": "白[しろ]", "en": "white" }
    ]
  },
  {
    "kanji": "水っぽい味です",
    "kana": "みずっぽいあじです",
    "furigana": "水[みず]っぽい味[あじ]です",
    "translation": "It tastes watery.",
    "distractors": ["It tastes rich.", "It tastes salty."],
    "pattern": "p61",
    "wordBank": [
      { "ja": "水", "furigana": "水[みず]", "en": "water" },
      { "ja": "っぽい", "furigana": "っぽい", "en": "-ish" },
      { "ja": "味", "furigana": "味[あじ]", "en": "taste" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "甘い", "furigana": "甘[あま]い", "en": "sweet" },
      { "ja": "濃い", "furigana": "濃[こ]い", "en": "strong" }
    ]
  },
  {
    "kanji": "女っぽい服ですね",
    "kana": "おんなっぽいふくですね",
    "furigana": "女[おんな]っぽい服[ふく]ですね",
    "translation": "Those are rather feminine clothes.",
    "distractors": ["Those are rather masculine clothes.", "Those are rather plain clothes."],
    "pattern": "p61",
    "wordBank": [
      { "ja": "女", "furigana": "女[おんな]", "en": "woman" },
      { "ja": "っぽい", "furigana": "っぽい", "en": "-ish" },
      { "ja": "服", "furigana": "服[ふく]", "en": "clothes" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "ね", "furigana": "ね", "en": "right?" },
      { "ja": "男", "furigana": "男[おとこ]", "en": "man" },
      { "ja": "赤い", "furigana": "赤[あか]い", "en": "red" }
    ]
  },
  {
    "kanji": "忘れっぽい性格です",
    "kana": "わすれっぽいせいかくです",
    "furigana": "忘[わす]れっぽい性格[せいかく]です",
    "translation": "I have a forgetful personality.",
    "distractors": ["I have a careful personality.", "He has a forgetful personality."],
    "pattern": "p61",
    "wordBank": [
      { "ja": "忘れ", "furigana": "忘[わす]れ", "en": "forget" },
      { "ja": "っぽい", "furigana": "っぽい", "en": "-ish" },
      { "ja": "性格", "furigana": "性格[せいかく]", "en": "personality" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "覚え", "furigana": "覚[おぼ]え", "en": "remember" },
      { "ja": "明るい", "furigana": "明[あか]るい", "en": "cheerful" }
    ]
  },
  {
    "kanji": "少し疲れ気味です",
    "kana": "すこしつかれぎみです",
    "furigana": "少[すこ]し疲[つか]れ気味[ぎみ]です",
    "translation": "I am a little tired.",
    "distractors": ["I am perfectly fine.", "I am very tired."],
    "pattern": "p62",
    "wordBank": [
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "疲れ", "furigana": "疲[つか]れ", "en": "tired" },
      { "ja": "気味", "furigana": "気味[ぎみ]", "en": "slight tendency" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" },
      { "ja": "眠い", "furigana": "眠[ねむ]い", "en": "sleepy" }
    ]
  },
  {
    "kanji": "最近かぜ気味です",
    "kana": "さいきんかぜぎみです",
    "furigana": "最近[さいきん]かぜ気味[ぎみ]です",
    "translation": "I have a slight cold lately.",
    "distractors": ["I have a serious cold lately.", "I had a slight cold last month."],
    "pattern": "p62",
    "wordBank": [
      { "ja": "最近", "furigana": "最近[さいきん]", "en": "lately" },
      { "ja": "かぜ", "furigana": "かぜ", "en": "cold" },
      { "ja": "気味", "furigana": "気味[ぎみ]", "en": "slight tendency" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" },
      { "ja": "熱", "furigana": "熱[ねつ]", "en": "fever" }
    ]
  },
  {
    "kanji": "このごろ太り気味です",
    "kana": "このごろふとりぎみです",
    "furigana": "このごろ太[ふと]り気味[ぎみ]です",
    "translation": "These days I tend to put on weight.",
    "distractors": ["These days I tend to lose weight.", "These days I am in good shape."],
    "pattern": "p62",
    "wordBank": [
      { "ja": "このごろ", "furigana": "このごろ", "en": "these days" },
      { "ja": "太り", "furigana": "太[ふと]り", "en": "put on weight" },
      { "ja": "気味", "furigana": "気味[ぎみ]", "en": "slight tendency" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "やせ", "furigana": "やせ", "en": "lose weight" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" }
    ]
  },
  {
    "kanji": "彼は焦り気味です",
    "kana": "かれはあせりぎみです",
    "furigana": "彼[かれ]は焦[あせ]り気味[ぎみ]です",
    "translation": "He is a bit impatient.",
    "distractors": ["He is very calm.", "She is a bit impatient."],
    "pattern": "p62",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "焦り", "furigana": "焦[あせ]り", "en": "impatience" },
      { "ja": "気味", "furigana": "気味[ぎみ]", "en": "slight tendency" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" },
      { "ja": "静か", "furigana": "静[しず]か", "en": "quiet" }
    ]
  },
  {
    "kanji": "この時計は遅れ気味です",
    "kana": "このとけいはおくれぎみです",
    "furigana": "この時計[とけい]は遅[おく]れ気味[ぎみ]です",
    "translation": "This watch tends to run slow.",
    "distractors": ["This watch tends to run fast.", "This clock tends to run slow."],
    "pattern": "p62",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "時計", "furigana": "時計[とけい]", "en": "watch" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "遅れ", "furigana": "遅[おく]れ", "en": "be slow" },
      { "ja": "気味", "furigana": "気味[ぎみ]", "en": "slight tendency" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "進み", "furigana": "進[すす]み", "en": "run fast" },
      { "ja": "止まり", "furigana": "止[と]まり", "en": "stop" }
    ]
  },
  {
    "kanji": "若いうちに勉強したほうがいいです",
    "kana": "わかいうちにべんきょうしたほうがいいです",
    "furigana": "若[わか]いうちに勉強[べんきょう]したほうがいいです",
    "translation": "You should study while you are young.",
    "distractors": ["You should study when you are old.", "You shouldn't study while you are young."],
    "pattern": "p63",
    "wordBank": [
      { "ja": "若い", "furigana": "若[わか]い", "en": "young" },
      { "ja": "うち", "furigana": "うち", "en": "while" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "勉強した", "furigana": "勉強[べんきょう]した", "en": "studied" },
      { "ja": "ほう", "furigana": "ほう", "en": "side" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "年上", "furigana": "年上[としうえ]", "en": "older" },
      { "ja": "遊んだ", "furigana": "遊[あそ]んだ", "en": "played" }
    ]
  },
  {
    "kanji": "忘れないうちにメモします",
    "kana": "わすれないうちにメモします",
    "furigana": "忘[わす]れないうちにメモします",
    "translation": "I will note it down before I forget.",
    "distractors": ["I will note it down after I forget.", "I will not note it down."],
    "pattern": "p63",
    "wordBank": [
      { "ja": "忘れない", "furigana": "忘[わす]れない", "en": "not forget" },
      { "ja": "うち", "furigana": "うち", "en": "before" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "メモ", "furigana": "メモ", "en": "note" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "忘れる", "furigana": "忘[わす]れる", "en": "forget" },
      { "ja": "覚えて", "furigana": "覚[おぼ]えて", "en": "memorise" }
    ]
  },
  {
    "kanji": "知らないうちに雨が降っていました",
    "kana": "しらないうちにあめがふっていました",
    "furigana": "知[し]らないうちに雨[あめ]が降[ふ]っていました",
    "translation": "It had started raining without my noticing.",
    "distractors": ["I noticed that it had started raining.", "Without my noticing, the rain had stopped."],
    "pattern": "p63",
    "wordBank": [
      { "ja": "知らない", "furigana": "知[し]らない", "en": "not know" },
      { "ja": "うち", "furigana": "うち", "en": "while" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "降って", "furigana": "降[ふ]って", "en": "fall" },
      { "ja": "いました", "furigana": "いました", "en": "was" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "hear" }
    ]
  },
  {
    "kanji": "明るいうちに帰ります",
    "kana": "あかるいうちにかえります",
    "furigana": "明[あか]るいうちに帰[かえ]ります",
    "translation": "I will go home while it is still light.",
    "distractors": ["I will go home after dark.", "I will go home while it is dark."],
    "pattern": "p63",
    "wordBank": [
      { "ja": "明るい", "furigana": "明[あか]るい", "en": "bright" },
      { "ja": "うち", "furigana": "うち", "en": "while" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" },
      { "ja": "暗い", "furigana": "暗[くら]い", "en": "dark" },
      { "ja": "行きます", "furigana": "行[い]きます", "en": "go" }
    ]
  },
  {
    "kanji": "日本にいるうちに日本語を勉強したいです",
    "kana": "にほんにいるうちににほんごをべんきょうしたいです",
    "furigana": "日本[にほん]にいるうちに日本語[にほんご]を勉強[べんきょう]したいです",
    "translation": "I want to study Japanese while I am in Japan.",
    "distractors": ["I want to study Japanese while I am in China.", "I want to study Chinese while I am in Japan."],
    "pattern": "p63",
    "wordBank": [
      { "ja": "日本", "furigana": "日本[にほん]", "en": "Japan" },
      { "ja": "に", "furigana": "に", "en": "in" },
      { "ja": "いる", "furigana": "いる", "en": "be" },
      { "ja": "うち", "furigana": "うち", "en": "while" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "勉強したい", "furigana": "勉強[べんきょう]したい", "en": "want to study" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "帰って", "furigana": "帰[かえ]って", "en": "go home" },
      { "ja": "英語", "furigana": "英語[えいご]", "en": "English" }
    ]
  },
  {
    "kanji": "旅行のたびにお土産を買います",
    "kana": "りょこうのたびにおみやげをかいます",
    "furigana": "旅行[りょこう]のたびにお土産[みやげ]を買[か]います",
    "translation": "Every time I travel I buy souvenirs.",
    "distractors": ["Every time I travel I forget souvenirs.", "Every time I travel I buy tickets."],
    "pattern": "p64",
    "wordBank": [
      { "ja": "旅行", "furigana": "旅行[りょこう]", "en": "trip" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "たび", "furigana": "たび", "en": "every time" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "お土産", "furigana": "お土産[みやげ]", "en": "souvenir" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "買います", "furigana": "買[か]います", "en": "buy" },
      { "ja": "売ります", "furigana": "売[う]ります", "en": "sell" },
      { "ja": "一度", "furigana": "一度[いちど]", "en": "once" }
    ]
  },
  {
    "kanji": "この歌を聞くたびに彼を思い出します",
    "kana": "このうたをきくたびにかれをおもいだします",
    "furigana": "この歌[うた]を聞[き]くたびに彼[かれ]を思[おも]い出[だ]します",
    "translation": "Every time I hear this song I remember him.",
    "distractors": ["Every time I hear this song I forget him.", "Every time I hear that song I remember him."],
    "pattern": "p64",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "歌", "furigana": "歌[うた]", "en": "song" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "聞く", "furigana": "聞[き]く", "en": "hear" },
      { "ja": "たび", "furigana": "たび", "en": "every time" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "彼", "furigana": "彼[かれ]", "en": "him" },
      { "ja": "思い出します", "furigana": "思[おも]い出[だ]します", "en": "remember" },
      { "ja": "忘れます", "furigana": "忘[わす]れます", "en": "forget" },
      { "ja": "歌います", "furigana": "歌[うた]います", "en": "sing" },
      { "ja": "を", "furigana": "を", "en": "object marker" }
    ]
  },
  {
    "kanji": "会うたびに元気になります",
    "kana": "あうたびにげんきになります",
    "furigana": "会[あ]うたびに元気[げんき]になります",
    "translation": "Every time we meet I feel better.",
    "distractors": ["Every time we meet I feel tired.", "Every time we meet he feels better."],
    "pattern": "p64",
    "wordBank": [
      { "ja": "会う", "furigana": "会[あ]う", "en": "meet" },
      { "ja": "たび", "furigana": "たび", "en": "every time" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" },
      { "ja": "に", "furigana": "に", "en": "into" },
      { "ja": "なります", "furigana": "なります", "en": "become" },
      { "ja": "疲れます", "furigana": "疲[つか]れます", "en": "get tired" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" }
    ]
  },
  {
    "kanji": "雨のたびに道が混みます",
    "kana": "あめのたびにみちがこみます",
    "furigana": "雨[あめ]のたびに道[みち]が混[こ]みます",
    "translation": "Every time it rains the roads get crowded.",
    "distractors": ["Every time it rains the roads are empty.", "Every time it snows the roads get crowded."],
    "pattern": "p64",
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "たび", "furigana": "たび", "en": "every time" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "道", "furigana": "道[みち]", "en": "road" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "混みます", "furigana": "混[こ]みます", "en": "get crowded" },
      { "ja": "空きます", "furigana": "空[あ]きます", "en": "become empty" },
      { "ja": "雪", "furigana": "雪[ゆき]", "en": "snow" }
    ]
  },
  {
    "kanji": "彼は来るたびに文句を言います",
    "kana": "かれはくるたびにもんくをいいます",
    "furigana": "彼[かれ]は来[く]るたびに文句[もんく]を言[い]います",
    "translation": "Every time he comes he complains.",
    "distractors": ["Every time he comes he is happy.", "Every time she comes she complains."],
    "pattern": "p64",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "来る", "furigana": "来[く]る", "en": "come" },
      { "ja": "たび", "furigana": "たび", "en": "every time" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "文句", "furigana": "文句[もんく]", "en": "complaint" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "言います", "furigana": "言[い]います", "en": "say" },
      { "ja": "帰ります", "furigana": "帰[かえ]ります", "en": "go home" },
      { "ja": "笑います", "furigana": "笑[わら]います", "en": "laugh" }
    ]
  },
  {
    "kanji": "先生に対して失礼でした",
    "kana": "せんせいにたいしてしつれいでした",
    "furigana": "先生[せんせい]に対[たい]して失礼[しつれい]でした",
    "translation": "I was rude to the teacher.",
    "distractors": ["I was polite to the teacher.", "I was rude to my friend."],
    "pattern": "p65",
    "wordBank": [
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "対して", "furigana": "対[たい]して", "en": "towards" },
      { "ja": "失礼", "furigana": "失礼[しつれい]", "en": "rude" },
      { "ja": "でした", "furigana": "でした", "en": "was" },
      { "ja": "親切", "furigana": "親切[しんせつ]", "en": "kind" },
      { "ja": "丁寧", "furigana": "丁寧[ていねい]", "en": "polite" }
    ]
  },
  {
    "kanji": "お客さんに対して親切にします",
    "kana": "おきゃくさんにたいしてしんせつにします",
    "furigana": "お客[きゃく]さんに対[たい]して親切[しんせつ]にします",
    "translation": "We are kind to our customers.",
    "distractors": ["We are rude to our customers.", "We are kind to our colleagues."],
    "pattern": "p65",
    "wordBank": [
      { "ja": "お客", "furigana": "お客[きゃく]", "en": "customer" },
      { "ja": "さん", "furigana": "さん", "en": "Mr./Ms." },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "対して", "furigana": "対[たい]して", "en": "towards" },
      { "ja": "親切", "furigana": "親切[しんせつ]", "en": "kind" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "失礼", "furigana": "失礼[しつれい]", "en": "rude" },
      { "ja": "厳しく", "furigana": "厳[きび]しく", "en": "strictly" }
    ]
  },
  {
    "kanji": "彼に対して少し怒っています",
    "kana": "かれにたいしてすこしおこっています",
    "furigana": "彼[かれ]に対[たい]して少[すこ]し怒[おこ]っています",
    "translation": "I am a little angry at him.",
    "distractors": ["I am very pleased with him.", "I am a little angry at her."],
    "pattern": "p65",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "対して", "furigana": "対[たい]して", "en": "towards" },
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "怒って", "furigana": "怒[おこ]って", "en": "be angry" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "笑って", "furigana": "笑[わら]って", "en": "laugh" },
      { "ja": "感謝して", "furigana": "感謝[かんしゃ]して", "en": "be grateful" }
    ]
  },
  {
    "kanji": "質問に対して答えます",
    "kana": "しつもんにたいしてこたえます",
    "furigana": "質問[しつもん]に対[たい]して答[こた]えます",
    "translation": "I answer the question.",
    "distractors": ["I ask the question.", "I ignore the question."],
    "pattern": "p65",
    "wordBank": [
      { "ja": "質問", "furigana": "質問[しつもん]", "en": "question" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "対して", "furigana": "対[たい]して", "en": "towards" },
      { "ja": "答えます", "furigana": "答[こた]えます", "en": "answer" },
      { "ja": "聞きます", "furigana": "聞[き]きます", "en": "ask" },
      { "ja": "説明します", "furigana": "説明[せつめい]します", "en": "explain" }
    ]
  },
  {
    "kanji": "この薬は熱に対して効きます",
    "kana": "このくすりはねつにたいしてききます",
    "furigana": "この薬[くすり]は熱[ねつ]に対[たい]して効[き]きます",
    "translation": "This medicine works against fever.",
    "distractors": ["This medicine works against headaches.", "This medicine does not work against fever."],
    "pattern": "p65",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "薬", "furigana": "薬[くすり]", "en": "medicine" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "熱", "furigana": "熱[ねつ]", "en": "fever" },
      { "ja": "に", "furigana": "に", "en": "against" },
      { "ja": "対して", "furigana": "対[たい]して", "en": "towards" },
      { "ja": "効きます", "furigana": "効[き]きます", "en": "work" },
      { "ja": "効きません", "furigana": "効[き]きません", "en": "not work" },
      { "ja": "飲みます", "furigana": "飲[の]みます", "en": "drink" }
    ]
  },
  {
    "kanji": "人によって考え方が違います",
    "kana": "ひとによってかんがえかたがちがいます",
    "furigana": "人[ひと]によって考[かんが]え方[かた]が違[ちが]います",
    "translation": "Ways of thinking differ from person to person.",
    "distractors": ["Ways of thinking are the same for everyone.", "Ways of thinking differ from country to country."],
    "pattern": "p66",
    "wordBank": [
      { "ja": "人", "furigana": "人[ひと]", "en": "person" },
      { "ja": "によって", "furigana": "によって", "en": "depending on" },
      { "ja": "考え", "furigana": "考[かんが]え", "en": "thinking" },
      { "ja": "方", "furigana": "方[かた]", "en": "way" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "違います", "furigana": "違[ちが]います", "en": "differ" },
      { "ja": "同じ", "furigana": "同[おな]じ", "en": "same" },
      { "ja": "合います", "furigana": "合[あ]います", "en": "match" }
    ]
  },
  {
    "kanji": "この小説は彼によって書かれました",
    "kana": "このしょうせつはかれによってかかれました",
    "furigana": "この小説[しょうせつ]は彼[かれ]によって書[か]かれました",
    "translation": "This novel was written by him.",
    "distractors": ["This novel was written by her.", "This novel was translated by him."],
    "pattern": "p66",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "小説", "furigana": "小説[しょうせつ]", "en": "novel" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "彼", "furigana": "彼[かれ]", "en": "him" },
      { "ja": "によって", "furigana": "によって", "en": "by" },
      { "ja": "書かれました", "furigana": "書[か]かれました", "en": "was written" },
      { "ja": "読まれて", "furigana": "読[よ]まれて", "en": "be read" },
      { "ja": "作られて", "furigana": "作[つく]られて", "en": "be made" }
    ]
  },
  {
    "kanji": "天気によって予定が変わります",
    "kana": "てんきによってよていがかわります",
    "furigana": "天気[てんき]によって予定[よてい]が変[か]わります",
    "translation": "The plan changes depending on the weather.",
    "distractors": ["The plan does not change whatever the weather.", "The price changes depending on the weather."],
    "pattern": "p66",
    "wordBank": [
      { "ja": "天気", "furigana": "天気[てんき]", "en": "weather" },
      { "ja": "によって", "furigana": "によって", "en": "depending on" },
      { "ja": "予定", "furigana": "予定[よてい]", "en": "plan" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "変わります", "furigana": "変[か]わります", "en": "change" },
      { "ja": "決まります", "furigana": "決[き]まります", "en": "be decided" },
      { "ja": "続きます", "furigana": "続[つづ]きます", "en": "continue" }
    ]
  },
  {
    "kanji": "値段は季節によって違います",
    "kana": "ねだんはきせつによってちがいます",
    "furigana": "値段[ねだん]は季節[きせつ]によって違[ちが]います",
    "translation": "The price differs by season.",
    "distractors": ["The price is the same all year.", "The price differs by shop."],
    "pattern": "p66",
    "wordBank": [
      { "ja": "値段", "furigana": "値段[ねだん]", "en": "price" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "季節", "furigana": "季節[きせつ]", "en": "season" },
      { "ja": "によって", "furigana": "によって", "en": "depending on" },
      { "ja": "違います", "furigana": "違[ちが]います", "en": "differ" },
      { "ja": "同じ", "furigana": "同[おな]じ", "en": "same" },
      { "ja": "高く", "furigana": "高[たか]く", "en": "expensive" }
    ]
  },
  {
    "kanji": "国によって習慣が違います",
    "kana": "くにによってしゅうかんがちがいます",
    "furigana": "国[くに]によって習慣[しゅうかん]が違[ちが]います",
    "translation": "Customs differ from country to country.",
    "distractors": ["Customs are the same everywhere.", "Customs differ from family to family."],
    "pattern": "p66",
    "wordBank": [
      { "ja": "国", "furigana": "国[くに]", "en": "country" },
      { "ja": "によって", "furigana": "によって", "en": "depending on" },
      { "ja": "習慣", "furigana": "習慣[しゅうかん]", "en": "custom" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "違います", "furigana": "違[ちが]います", "en": "differ" },
      { "ja": "同じ", "furigana": "同[おな]じ", "en": "same" },
      { "ja": "似て", "furigana": "似[に]て", "en": "resemble" }
    ]
  },
  {
    "kanji": "買ったものの使っていません",
    "kana": "かったもののつかっていません",
    "furigana": "買[か]ったものの使[つか]っていません",
    "translation": "I bought it but I am not using it.",
    "distractors": ["I bought it and I use it every day.", "I didn't buy it, so I am not using it."],
    "pattern": "p67",
    "wordBank": [
      { "ja": "買った", "furigana": "買[か]った", "en": "bought" },
      { "ja": "ものの", "furigana": "ものの", "en": "although" },
      { "ja": "使って", "furigana": "使[つか]って", "en": "use" },
      { "ja": "いません", "furigana": "いません", "en": "am not" },
      { "ja": "売った", "furigana": "売[う]った", "en": "sold" },
      { "ja": "使います", "furigana": "使[つか]います", "en": "use" }
    ]
  },
  {
    "kanji": "申し込んだものの行けなくなりました",
    "kana": "もうしこんだもののいけなくなりました",
    "furigana": "申[もう]し込[こ]んだものの行[い]けなくなりました",
    "translation": "I applied, but in the end I could not go.",
    "distractors": ["I applied, and in the end I went.", "I didn't apply, so I couldn't go."],
    "pattern": "p67",
    "wordBank": [
      { "ja": "申し込んだ", "furigana": "申[もう]し込[こ]んだ", "en": "applied" },
      { "ja": "ものの", "furigana": "ものの", "en": "although" },
      { "ja": "行けなく", "furigana": "行[い]けなく", "en": "cannot go" },
      { "ja": "なりました", "furigana": "なりました", "en": "became" },
      { "ja": "行きました", "furigana": "行[い]きました", "en": "went" },
      { "ja": "決めました", "furigana": "決[き]めました", "en": "decided" }
    ]
  },
  {
    "kanji": "約束したものの忘れていました",
    "kana": "やくそくしたもののわすれていました",
    "furigana": "約束[やくそく]したものの忘[わす]れていました",
    "translation": "I had promised, but I had forgotten.",
    "distractors": ["I had promised, and I remembered.", "I had promised, but I didn't forget."],
    "pattern": "p67",
    "wordBank": [
      { "ja": "約束", "furigana": "約束[やくそく]", "en": "promise" },
      { "ja": "した", "furigana": "した", "en": "did" },
      { "ja": "ものの", "furigana": "ものの", "en": "although" },
      { "ja": "忘れて", "furigana": "忘[わす]れて", "en": "forget" },
      { "ja": "いました", "furigana": "いました", "en": "was" },
      { "ja": "覚えて", "furigana": "覚[おぼ]えて", "en": "memorise" },
      { "ja": "守って", "furigana": "守[まも]って", "en": "keep" }
    ]
  },
  {
    "kanji": "日本語を勉強しているもののまだ話せません",
    "kana": "にほんごをべんきょうしているもののまだはなせません",
    "furigana": "日本語[にほんご]を勉強[べんきょう]しているもののまだ話[はな]せません",
    "translation": "I am studying Japanese, but I still cannot speak it.",
    "distractors": ["I am studying Japanese, and I can already speak it.", "I am not studying Japanese, so I cannot speak it."],
    "pattern": "p67",
    "wordBank": [
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "勉強", "furigana": "勉強[べんきょう]", "en": "study" },
      { "ja": "して", "furigana": "して", "en": "do" },
      { "ja": "いる", "furigana": "いる", "en": "be" },
      { "ja": "ものの", "furigana": "ものの", "en": "although" },
      { "ja": "まだ", "furigana": "まだ", "en": "still" },
      { "ja": "話せません", "furigana": "話[はな]せません", "en": "cannot speak" },
      { "ja": "話します", "furigana": "話[はな]します", "en": "speak" },
      { "ja": "英語", "furigana": "英語[えいご]", "en": "English" }
    ]
  },
  {
    "kanji": "雨がやんだもののまだ寒いです",
    "kana": "あめがやんだもののまださむいです",
    "furigana": "雨[あめ]がやんだもののまだ寒[さむ]いです",
    "translation": "The rain has stopped, but it is still cold.",
    "distractors": ["The rain has stopped, and it is warm now.", "The rain has started, and it is still cold."],
    "pattern": "p67",
    "wordBank": [
      { "ja": "雨", "furigana": "雨[あめ]", "en": "rain" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "やんだ", "furigana": "やんだ", "en": "stopped" },
      { "ja": "ものの", "furigana": "ものの", "en": "although" },
      { "ja": "まだ", "furigana": "まだ", "en": "still" },
      { "ja": "寒い", "furigana": "寒[さむ]い", "en": "cold" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "暑い", "furigana": "暑[あつ]い", "en": "hot" },
      { "ja": "降って", "furigana": "降[ふ]って", "en": "falling" }
    ]
  },
  {
    "kanji": "好きだからこそ続けられます",
    "kana": "すきだからこそつづけられます",
    "furigana": "好[す]きだからこそ続[つづ]けられます",
    "translation": "Precisely because I like it, I can keep going.",
    "distractors": ["I keep going although I dislike it.", "I stopped precisely because I like it."],
    "pattern": "p68",
    "wordBank": [
      { "ja": "好き", "furigana": "好[す]き", "en": "like" },
      { "ja": "だから", "furigana": "だから", "en": "because" },
      { "ja": "こそ", "furigana": "こそ", "en": "precisely" },
      { "ja": "続けられます", "furigana": "続[つづ]けられます", "en": "can continue" },
      { "ja": "やめます", "furigana": "やめます", "en": "stop" },
      { "ja": "嫌い", "furigana": "嫌[きら]い", "en": "dislike" }
    ]
  },
  {
    "kanji": "元気だからこそ働けます",
    "kana": "げんきだからこそはたらけます",
    "furigana": "元気[げんき]だからこそ働[はたら]けます",
    "translation": "Precisely because I am healthy, I can work.",
    "distractors": ["I can work although I am unwell.", "Precisely because I am healthy, I can rest."],
    "pattern": "p68",
    "wordBank": [
      { "ja": "元気", "furigana": "元気[げんき]", "en": "healthy" },
      { "ja": "だから", "furigana": "だから", "en": "because" },
      { "ja": "こそ", "furigana": "こそ", "en": "precisely" },
      { "ja": "働けます", "furigana": "働[はたら]けます", "en": "can work" },
      { "ja": "休みます", "furigana": "休[やす]みます", "en": "rest" },
      { "ja": "病気", "furigana": "病気[びょうき]", "en": "illness" }
    ]
  },
  {
    "kanji": "難しいからこそ面白いです",
    "kana": "むずかしいからこそおもしろいです",
    "furigana": "難[むずか]しいからこそ面白[おもしろ]いです",
    "translation": "Precisely because it is difficult, it is interesting.",
    "distractors": ["It is interesting although it is easy.", "Precisely because it is easy, it is interesting."],
    "pattern": "p68",
    "wordBank": [
      { "ja": "難しい", "furigana": "難[むずか]しい", "en": "difficult" },
      { "ja": "から", "furigana": "から", "en": "because" },
      { "ja": "こそ", "furigana": "こそ", "en": "precisely" },
      { "ja": "面白い", "furigana": "面白[おもしろ]い", "en": "interesting" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "簡単", "furigana": "簡単[かんたん]", "en": "easy" },
      { "ja": "つまらない", "furigana": "つまらない", "en": "boring" }
    ]
  },
  {
    "kanji": "あなたのことを思うからこそ注意します",
    "kana": "あなたのことをおもうからこそちゅういします",
    "furigana": "あなたのことを思[おも]うからこそ注意[ちゅうい]します",
    "translation": "I warn you precisely because I care about you.",
    "distractors": ["I warn you although I don't care about you.", "I praise you precisely because I care about you."],
    "pattern": "p68",
    "wordBank": [
      { "ja": "あなた", "furigana": "あなた", "en": "you" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "こと", "furigana": "こと", "en": "thing" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "思う", "furigana": "思[おも]う", "en": "think of" },
      { "ja": "から", "furigana": "から", "en": "because" },
      { "ja": "こそ", "furigana": "こそ", "en": "precisely" },
      { "ja": "注意", "furigana": "注意[ちゅうい]", "en": "warning" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "ほめます", "furigana": "ほめます", "en": "praise" },
      { "ja": "ほめます", "furigana": "ほめます", "en": "praise" }
    ]
  },
  {
    "kanji": "若いからこそできることです",
    "kana": "わかいからこそできることです",
    "furigana": "若[わか]いからこそできることです",
    "translation": "It is something you can do precisely because you are young.",
    "distractors": ["It is something you can do precisely because you are old.", "It is something you cannot do although you are young."],
    "pattern": "p68",
    "wordBank": [
      { "ja": "若い", "furigana": "若[わか]い", "en": "young" },
      { "ja": "から", "furigana": "から", "en": "because" },
      { "ja": "こそ", "furigana": "こそ", "en": "precisely" },
      { "ja": "できる", "furigana": "できる", "en": "can do" },
      { "ja": "こと", "furigana": "こと", "en": "thing" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "年上", "furigana": "年上[としうえ]", "en": "older" },
      { "ja": "できない", "furigana": "できない", "en": "cannot do" }
    ]
  },
  {
    "kanji": "日本語が上手になりつつあります",
    "kana": "にほんごがじょうずになりつつあります",
    "furigana": "日本語[にほんご]が上手[じょうず]になりつつあります",
    "translation": "My Japanese is gradually getting better.",
    "distractors": ["My Japanese is gradually getting worse.", "My English is gradually getting better."],
    "pattern": "p69",
    "wordBank": [
      { "ja": "日本語", "furigana": "日本語[にほんご]", "en": "Japanese" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "上手", "furigana": "上手[じょうず]", "en": "skilful" },
      { "ja": "に", "furigana": "に", "en": "into" },
      { "ja": "なり", "furigana": "なり", "en": "become" },
      { "ja": "つつあります", "furigana": "つつあります", "en": "is in the process of" },
      { "ja": "下手", "furigana": "下手[へた]", "en": "poor at" },
      { "ja": "終わりました", "furigana": "終[お]わりました", "en": "finished" }
    ]
  },
  {
    "kanji": "町は変わりつつあります",
    "kana": "まちはかわりつつあります",
    "furigana": "町[まち]は変[か]わりつつあります",
    "translation": "The town is changing.",
    "distractors": ["The town is not changing at all.", "The village is changing."],
    "pattern": "p69",
    "wordBank": [
      { "ja": "町", "furigana": "町[まち]", "en": "town" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "変わり", "furigana": "変[か]わり", "en": "change" },
      { "ja": "つつあります", "furigana": "つつあります", "en": "is in the process of" },
      { "ja": "止まり", "furigana": "止[と]まり", "en": "stop" },
      { "ja": "同じ", "furigana": "同[おな]じ", "en": "same" }
    ]
  },
  {
    "kanji": "人口が減りつつあります",
    "kana": "じんこうがへりつつあります",
    "furigana": "人口[じんこう]が減[へ]りつつあります",
    "translation": "The population is decreasing.",
    "distractors": ["The population is increasing.", "The prices are decreasing."],
    "pattern": "p69",
    "wordBank": [
      { "ja": "人口", "furigana": "人口[じんこう]", "en": "population" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "減り", "furigana": "減[へ]り", "en": "decrease" },
      { "ja": "つつあります", "furigana": "つつあります", "en": "is in the process of" },
      { "ja": "増え", "furigana": "増[ふ]え", "en": "increase" },
      { "ja": "変わります", "furigana": "変[か]わります", "en": "change" }
    ]
  },
  {
    "kanji": "状況は改善しつつあります",
    "kana": "じょうきょうはかいぜんしつつあります",
    "furigana": "状況[じょうきょう]は改善[かいぜん]しつつあります",
    "translation": "The situation is improving.",
    "distractors": ["The situation is getting worse.", "The environment is improving."],
    "pattern": "p69",
    "wordBank": [
      { "ja": "状況", "furigana": "状況[じょうきょう]", "en": "situation" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "改善", "furigana": "改善[かいぜん]", "en": "improvement" },
      { "ja": "し", "furigana": "し", "en": "do" },
      { "ja": "つつあります", "furigana": "つつあります", "en": "is in the process of" },
      { "ja": "悪く", "furigana": "悪[わる]く", "en": "worse" },
      { "ja": "変わり", "furigana": "変[か]わり", "en": "change" }
    ]
  },
  {
    "kanji": "気温が上がりつつあります",
    "kana": "きおんがあがりつつあります",
    "furigana": "気温[きおん]が上[あ]がりつつあります",
    "translation": "The temperature is rising.",
    "distractors": ["The temperature is falling.", "The humidity is rising."],
    "pattern": "p69",
    "wordBank": [
      { "ja": "気温", "furigana": "気温[きおん]", "en": "temperature" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "上がり", "furigana": "上[あ]がり", "en": "rise" },
      { "ja": "つつあります", "furigana": "つつあります", "en": "is in the process of" },
      { "ja": "下がり", "furigana": "下[さ]がり", "en": "fall" },
      { "ja": "変わり", "furigana": "変[か]わり", "en": "change" }
    ]
  },
  {
    "kanji": "忙しいわけではない",
    "kana": "いそがしいわけではない",
    "furigana": "忙[いそが]しいわけではない",
    "translation": "It is not that I am busy.",
    "distractors": ["I am definitely busy.", "It is not that I am free."],
    "pattern": "p54",
    "wordBank": [
      { "ja": "忙しい", "furigana": "忙[いそが]しい", "en": "busy" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "で", "furigana": "で", "en": "not" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "暇", "furigana": "暇[ひま]", "en": "free" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" }
    ]
  },
  {
    "kanji": "もう一度行くわけではない",
    "kana": "もういちどいくわけではない",
    "furigana": "もう一度[いちど]行[い]くわけではない",
    "translation": "It is not that I will go again.",
    "distractors": ["I will definitely go again.", "It is not that I will go today."],
    "pattern": "p54",
    "wordBank": [
      { "ja": "もう", "furigana": "もう", "en": "again" },
      { "ja": "一度", "furigana": "一度[いちど]", "en": "once" },
      { "ja": "行く", "furigana": "行[い]く", "en": "go" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "で", "furigana": "で", "en": "not" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "帰る", "furigana": "帰[かえ]る", "en": "return" },
      { "ja": "ある", "furigana": "ある", "en": "be" }
    ]
  },
  {
    "kanji": "高いものばかり買うわけではない",
    "kana": "たかいものばかりかうわけではない",
    "furigana": "高[たか]いものばかり買[か]うわけではない",
    "translation": "It is not that I only buy expensive things.",
    "distractors": ["I only buy expensive things.", "It is not that I only buy cheap things."],
    "pattern": "p54",
    "wordBank": [
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "もの", "furigana": "もの", "en": "thing" },
      { "ja": "ばかり", "furigana": "ばかり", "en": "only" },
      { "ja": "買う", "furigana": "買[か]う", "en": "buy" },
      { "ja": "わけ", "furigana": "わけ", "en": "reason" },
      { "ja": "で", "furigana": "で", "en": "not" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ない", "furigana": "ない", "en": "not" },
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" },
      { "ja": "ある", "furigana": "ある", "en": "be" }
    ]
  },
  {
    "kanji": "高いというより美味しくないです",
    "kana": "たかいというよりおいしくないです",
    "furigana": "高[たか]いというより美味[おい]しくないです",
    "translation": "Rather than expensive, it is just not tasty.",
    "distractors": ["Rather than not tasty, it is expensive.", "It is both expensive and tasty."],
    "pattern": "p55",
    "wordBank": [
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "というより", "furigana": "というより", "en": "rather than" },
      { "ja": "美味しくない", "furigana": "美味[おい]しくない", "en": "not tasty" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" },
      { "ja": "美味しい", "furigana": "美味[おい]しい", "en": "tasty" }
    ]
  },
  {
    "kanji": "寒いというより乾いています",
    "kana": "さむいというよりかわいています",
    "furigana": "寒[さむ]いというより乾[かわ]いています",
    "translation": "Rather than cold, it is dry.",
    "distractors": ["Rather than dry, it is cold.", "It is both cold and dry."],
    "pattern": "p55",
    "wordBank": [
      { "ja": "寒い", "furigana": "寒[さむ]い", "en": "cold" },
      { "ja": "というより", "furigana": "というより", "en": "rather than" },
      { "ja": "乾いて", "furigana": "乾[かわ]いて", "en": "dry" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "暑い", "furigana": "暑[あつ]い", "en": "hot" },
      { "ja": "湿って", "furigana": "湿[しめ]って", "en": "damp" }
    ]
  },
  {
    "kanji": "疲れたというより眠いです",
    "kana": "つかれたというよりねむいです",
    "furigana": "疲[つか]れたというより眠[ねむ]いです",
    "translation": "Rather than tired, I am sleepy.",
    "distractors": ["Rather than sleepy, I am tired.", "I am both tired and sleepy."],
    "pattern": "p55",
    "wordBank": [
      { "ja": "疲れた", "furigana": "疲[つか]れた", "en": "tired" },
      { "ja": "というより", "furigana": "というより", "en": "rather than" },
      { "ja": "眠い", "furigana": "眠[ねむ]い", "en": "sleepy" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" },
      { "ja": "起きて", "furigana": "起[お]きて", "en": "get up" }
    ]
  },
  {
    "kanji": "彼はもう出かけたに違いない",
    "kana": "かれはもうでかけたにちがいない",
    "furigana": "彼[かれ]はもう出[で]かけたに違[ちが]いない",
    "translation": "He must have gone out already.",
    "distractors": ["He cannot have gone out yet.", "She must have gone out already."],
    "pattern": "p56",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "もう", "furigana": "もう", "en": "already" },
      { "ja": "出かけた", "furigana": "出[で]かけた", "en": "went out" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "違いない", "furigana": "違[ちが]いない", "en": "must be" },
      { "ja": "帰った", "furigana": "帰[かえ]った", "en": "went home" },
      { "ja": "来た", "furigana": "来[き]た", "en": "came" }
    ]
  },
  {
    "kanji": "この料理は人気に違いない",
    "kana": "このりょうりはにんきにちがいない",
    "furigana": "この料理[りょうり]は人気[にんき]に違[ちが]いない",
    "translation": "This dish must be popular.",
    "distractors": ["This dish cannot be popular.", "That dish must be popular."],
    "pattern": "p56",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "料理", "furigana": "料理[りょうり]", "en": "dish" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "人気", "furigana": "人気[にんき]", "en": "popular" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "違いない", "furigana": "違[ちが]いない", "en": "must be" },
      { "ja": "静か", "furigana": "静[しず]か", "en": "quiet" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" }
    ]
  },
  {
    "kanji": "これはうそに違いない",
    "kana": "これはうそにちがいない",
    "furigana": "これはうそに違[ちが]いない",
    "translation": "This must be a lie.",
    "distractors": ["This cannot be a lie.", "This must be true."],
    "pattern": "p56",
    "wordBank": [
      { "ja": "これ", "furigana": "これ", "en": "this" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "うそ", "furigana": "うそ", "en": "lie" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "違いない", "furigana": "違[ちが]いない", "en": "must be" },
      { "ja": "本当", "furigana": "本当[ほんとう]", "en": "truth" },
      { "ja": "夢", "furigana": "夢[ゆめ]", "en": "dream" }
    ]
  },
  {
    "kanji": "それは言い訳にすぎない",
    "kana": "それはいいわけにすぎない",
    "furigana": "それは言[い]い訳[わけ]にすぎない",
    "translation": "That is nothing more than an excuse.",
    "distractors": ["That is a good reason.", "That is nothing more than a fact."],
    "pattern": "p57",
    "wordBank": [
      { "ja": "それ", "furigana": "それ", "en": "that" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "言い訳", "furigana": "言[い]い訳[わけ]", "en": "excuse" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "すぎない", "furigana": "すぎない", "en": "nothing more than" },
      { "ja": "理由", "furigana": "理由[りゆう]", "en": "reason" },
      { "ja": "答え", "furigana": "答[こた]え", "en": "answer" }
    ]
  },
  {
    "kanji": "彼はただの友達にすぎない",
    "kana": "かれはただのともだちにすぎない",
    "furigana": "彼[かれ]はただの友達[ともだち]にすぎない",
    "translation": "He is nothing more than a friend.",
    "distractors": ["He is more than a friend.", "She is nothing more than a friend."],
    "pattern": "p57",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ただの", "furigana": "ただの", "en": "mere" },
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "すぎない", "furigana": "すぎない", "en": "nothing more than" },
      { "ja": "先生", "furigana": "先生[せんせい]", "en": "teacher" },
      { "ja": "家族", "furigana": "家族[かぞく]", "en": "family" }
    ]
  },
  {
    "kanji": "これまでの話はただの導入にすぎない",
    "kana": "これまでのはなしはただのどうにゅうにすぎない",
    "furigana": "これまでの話[はなし]はただの導入[どうにゅう]にすぎない",
    "translation": "What we have heard so far is just an introduction.",
    "distractors": ["What we have heard so far is the main point.", "What we have heard so far is just a conclusion."],
    "pattern": "p57",
    "wordBank": [
      { "ja": "これまで", "furigana": "これまで", "en": "so far" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "話", "furigana": "話[はなし]", "en": "talk" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ただの", "furigana": "ただの", "en": "mere" },
      { "ja": "導入", "furigana": "導入[どうにゅう]", "en": "introduction" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "すぎない", "furigana": "すぎない", "en": "nothing more than" },
      { "ja": "結論", "furigana": "結論[けつろん]", "en": "conclusion" },
      { "ja": "理由", "furigana": "理由[りゆう]", "en": "reason" }
    ]
  },
  {
    "kanji": "決めざるを得ない",
    "kana": "きめざるをえない",
    "furigana": "決[き]めざるを得[え]ない",
    "translation": "We have to decide.",
    "distractors": ["We don't have to decide.", "We have to wait."],
    "pattern": "p58",
    "wordBank": [
      { "ja": "決め", "furigana": "決[き]め", "en": "decide" },
      { "ja": "ざる", "furigana": "ざる", "en": "not" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "得ない", "furigana": "得[え]ない", "en": "cannot" },
      { "ja": "選び", "furigana": "選[えら]び", "en": "choose" },
      { "ja": "変え", "furigana": "変[か]え", "en": "change" }
    ]
  },
  {
    "kanji": "謝らざるを得ない",
    "kana": "あやまらざるをえない",
    "furigana": "謝[あやま]らざるを得[え]ない",
    "translation": "I have to apologise.",
    "distractors": ["I don't have to apologise.", "I have to complain."],
    "pattern": "p58",
    "wordBank": [
      { "ja": "謝ら", "furigana": "謝[あやま]ら", "en": "apologise" },
      { "ja": "ざる", "furigana": "ざる", "en": "not" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "得ない", "furigana": "得[え]ない", "en": "cannot" },
      { "ja": "怒ら", "furigana": "怒[おこ]ら", "en": "anger" },
      { "ja": "笑わ", "furigana": "笑[わら]わ", "en": "laugh" }
    ]
  },
  {
    "kanji": "彼に本当のことを言わざるを得ない",
    "kana": "かれにほんとうのことをいわざるをえない",
    "furigana": "彼[かれ]に本当[ほんとう]のことを言[い]わざるを得[え]ない",
    "translation": "I have to tell him the truth.",
    "distractors": ["I don't have to tell him the truth.", "I have to tell her the truth."],
    "pattern": "p58",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "him" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "本当", "furigana": "本当[ほんとう]", "en": "truth" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "こと", "furigana": "こと", "en": "thing" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "言わ", "furigana": "言[い]わ", "en": "say" },
      { "ja": "ざる", "furigana": "ざる", "en": "not" },
      { "ja": "を得ない", "furigana": "を得[え]ない", "en": "cannot" },
      { "ja": "聞か", "furigana": "聞[き]か", "en": "ask" },
      { "ja": "選び", "furigana": "選[えら]び", "en": "choose" }
    ]
  },
  {
    "kanji": "その場では決めかねます",
    "kana": "そのばではきめかねます",
    "furigana": "その場[ば]では決[き]めかねます",
    "translation": "I cannot decide on the spot.",
    "distractors": ["I can decide on the spot.", "I cannot decide today."],
    "pattern": "p59",
    "wordBank": [
      { "ja": "その", "furigana": "その", "en": "that" },
      { "ja": "場", "furigana": "場[ば]", "en": "place" },
      { "ja": "では", "furigana": "では", "en": "at" },
      { "ja": "決め", "furigana": "決[き]め", "en": "decide" },
      { "ja": "かねます", "furigana": "かねます", "en": "find it hard to" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "答えます", "furigana": "答[こた]えます", "en": "answer" }
    ]
  },
  {
    "kanji": "ご期待には応えかねます",
    "kana": "ごきたいにはこたえかねます",
    "furigana": "ご期待[きたい]には応[こた]えかねます",
    "translation": "I am afraid I cannot meet your expectations.",
    "distractors": ["I can certainly meet your expectations.", "I am afraid I cannot meet your deadline."],
    "pattern": "p59",
    "wordBank": [
      { "ja": "ご", "furigana": "ご", "en": "polite prefix" },
      { "ja": "期待", "furigana": "期待[きたい]", "en": "expectation" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "応え", "furigana": "応[こた]え", "en": "meet" },
      { "ja": "かねます", "furigana": "かねます", "en": "find it hard to" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "答えます", "furigana": "答[こた]えます", "en": "answer" }
    ]
  },
  {
    "kanji": "責任は取れかねます",
    "kana": "せきにんはとれかねます",
    "furigana": "責任[せきにん]は取[と]れかねます",
    "translation": "I am afraid I cannot take responsibility.",
    "distractors": ["I can certainly take responsibility.", "I am afraid I cannot take the money."],
    "pattern": "p59",
    "wordBank": [
      { "ja": "責任", "furigana": "責任[せきにん]", "en": "responsibility" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "取れ", "furigana": "取[と]れ", "en": "take" },
      { "ja": "かねます", "furigana": "かねます", "en": "find it hard to" },
      { "ja": "します", "furigana": "します", "en": "do" },
      { "ja": "決めます", "furigana": "決[き]めます", "en": "decide" }
    ]
  },
  {
    "kanji": "夜は冷えがちです",
    "kana": "よるはひえがちです",
    "furigana": "夜[よる]は冷[ひ]えがちです",
    "translation": "It tends to get cold at night.",
    "distractors": ["It tends to get warm at night.", "It tends to get cold in the morning."],
    "pattern": "p60",
    "wordBank": [
      { "ja": "夜", "furigana": "夜[よる]", "en": "night" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "冷えがち", "furigana": "冷[ひ]えがち", "en": "tend to get cold" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "昼", "furigana": "昼[ひる]", "en": "daytime" },
      { "ja": "暖かく", "furigana": "暖[あたた]かく", "en": "warm" }
    ]
  },
  {
    "kanji": "彼は病気がちです",
    "kana": "かれはびょうきがちです",
    "furigana": "彼[かれ]は病気[びょうき]がちです",
    "translation": "He is prone to illness.",
    "distractors": ["He is always healthy.", "She is prone to illness."],
    "pattern": "p60",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "病気", "furigana": "病気[びょうき]", "en": "illness" },
      { "ja": "がち", "furigana": "がち", "en": "tendency" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" },
      { "ja": "健康", "furigana": "健康[けんこう]", "en": "health" }
    ]
  },
  {
    "kanji": "最近忘れがちです",
    "kana": "さいきんわすれがちです",
    "furigana": "最近[さいきん]忘[わす]れがちです",
    "translation": "I tend to forget things lately.",
    "distractors": ["I remember everything lately.", "He tends to forget things lately."],
    "pattern": "p60",
    "wordBank": [
      { "ja": "最近", "furigana": "最近[さいきん]", "en": "lately" },
      { "ja": "忘れがち", "furigana": "忘[わす]れがち", "en": "tend to forget" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "覚えて", "furigana": "覚[おぼ]えて", "en": "memorise" },
      { "ja": "気をつけて", "furigana": "気[き]をつけて", "en": "be careful" }
    ]
  },
  {
    "kanji": "このスープは油っぽいです",
    "kana": "このスープはあぶらっぽいです",
    "furigana": "このスープは油[あぶら]っぽいです",
    "translation": "This soup is greasy.",
    "distractors": ["This soup is light.", "This soup is watery."],
    "pattern": "p61",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "スープ", "furigana": "スープ", "en": "soup" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "油", "furigana": "油[あぶら]", "en": "oil" },
      { "ja": "っぽい", "furigana": "っぽい", "en": "-ish" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "水", "furigana": "水[みず]", "en": "water" },
      { "ja": "甘い", "furigana": "甘[あま]い", "en": "sweet" }
    ]
  },
  {
    "kanji": "彼は怒りっぽいです",
    "kana": "かれはおこりっぽいです",
    "furigana": "彼[かれ]は怒[おこ]りっぽいです",
    "translation": "He is quick-tempered.",
    "distractors": ["He is calm.", "She is quick-tempered."],
    "pattern": "p61",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "怒り", "furigana": "怒[おこ]り", "en": "anger" },
      { "ja": "っぽい", "furigana": "っぽい", "en": "-ish" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "笑い", "furigana": "笑[わら]い", "en": "laughter" },
      { "ja": "優しい", "furigana": "優[やさ]しい", "en": "kind" }
    ]
  },
  {
    "kanji": "この服は安っぽいです",
    "kana": "このふくはやすっぽいです",
    "furigana": "この服[ふく]は安[やす]っぽいです",
    "translation": "These clothes look cheap.",
    "distractors": ["These clothes look expensive.", "These shoes look cheap."],
    "pattern": "p61",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "服", "furigana": "服[ふく]", "en": "clothes" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "安", "furigana": "安[やす]", "en": "cheap" },
      { "ja": "っぽい", "furigana": "っぽい", "en": "-ish" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "高", "furigana": "高[たか]", "en": "expensive" },
      { "ja": "丈夫", "furigana": "丈夫[じょうぶ]", "en": "sturdy" }
    ]
  },
  {
    "kanji": "最近食べすぎ気味です",
    "kana": "さいきんたべすぎぎみです",
    "furigana": "最近[さいきん]食[た]べすぎ気味[ぎみ]です",
    "translation": "Lately I tend to overeat.",
    "distractors": ["Lately I tend to eat too little.", "Lately I tend to overwork."],
    "pattern": "p62",
    "wordBank": [
      { "ja": "最近", "furigana": "最近[さいきん]", "en": "lately" },
      { "ja": "食べ", "furigana": "食[た]べ", "en": "eat" },
      { "ja": "すぎ", "furigana": "すぎ", "en": "too much" },
      { "ja": "気味", "furigana": "気味[ぎみ]", "en": "slight tendency" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "飲み", "furigana": "飲[の]み", "en": "drink" },
      { "ja": "寝", "furigana": "寝[ね]", "en": "sleep" }
    ]
  },
  {
    "kanji": "彼は少し太り気味です",
    "kana": "かれはすこしふとりぎみです",
    "furigana": "彼[かれ]は少[すこ]し太[ふと]り気味[ぎみ]です",
    "translation": "He is a little overweight.",
    "distractors": ["He is a little underweight.", "She is a little overweight."],
    "pattern": "p62",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "太り", "furigana": "太[ふと]り", "en": "put on weight" },
      { "ja": "気味", "furigana": "気味[ぎみ]", "en": "slight tendency" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "やせ", "furigana": "やせ", "en": "lose weight" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "tall" }
    ]
  },
  {
    "kanji": "彼女は少し緊張気味です",
    "kana": "かのじょはすこしきんちょうぎみです",
    "furigana": "彼女[かのじょ]は少[すこ]し緊張[きんちょう]気味[ぎみ]です",
    "translation": "She is a little nervous.",
    "distractors": ["She is very relaxed.", "He is a little nervous."],
    "pattern": "p62",
    "wordBank": [
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "she" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "少し", "furigana": "少[すこ]し", "en": "a little" },
      { "ja": "緊張", "furigana": "緊張[きんちょう]", "en": "tension" },
      { "ja": "気味", "furigana": "気味[ぎみ]", "en": "slight tendency" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "元気", "furigana": "元気[げんき]", "en": "well" },
      { "ja": "落ち着いて", "furigana": "落[お]ち着[つ]いて", "en": "calm" }
    ]
  },
  {
    "kanji": "熱いうちに食べてください",
    "kana": "あついうちにたべてください",
    "furigana": "熱[あつ]いうちに食[た]べてください",
    "translation": "Please eat it while it is hot.",
    "distractors": ["Please eat it after it gets cold.", "Please eat it while it is cold."],
    "pattern": "p63",
    "wordBank": [
      { "ja": "熱い", "furigana": "熱[あつ]い", "en": "hot" },
      { "ja": "うち", "furigana": "うち", "en": "while" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "食べて", "furigana": "食[た]べて", "en": "eat" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "冷めて", "furigana": "冷[さ]めて", "en": "cool down" },
      { "ja": "飲んで", "furigana": "飲[の]んで", "en": "drink" }
    ]
  },
  {
    "kanji": "静かなうちに帰りましょう",
    "kana": "しずかなうちにかえりましょう",
    "furigana": "静[しず]かなうちに帰[かえ]りましょう",
    "translation": "Let us go home while it is quiet.",
    "distractors": ["Let us go home when it gets noisy.", "Let us stay while it is quiet."],
    "pattern": "p63",
    "wordBank": [
      { "ja": "静か", "furigana": "静[しず]か", "en": "quiet" },
      { "ja": "な", "furigana": "な", "en": "is" },
      { "ja": "うち", "furigana": "うち", "en": "while" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "帰りましょう", "furigana": "帰[かえ]りましょう", "en": "let us go home" },
      { "ja": "にぎやか", "furigana": "にぎやか", "en": "lively" },
      { "ja": "行きましょう", "furigana": "行[い]きましょう", "en": "let us go" }
    ]
  },
  {
    "kanji": "若いうちに旅行したいです",
    "kana": "わかいうちにりょこうしたいです",
    "furigana": "若[わか]いうちに旅行[りょこう]したいです",
    "translation": "I want to travel while I am young.",
    "distractors": ["I want to travel when I am old.", "I want to work while I am young."],
    "pattern": "p63",
    "wordBank": [
      { "ja": "若い", "furigana": "若[わか]い", "en": "young" },
      { "ja": "うち", "furigana": "うち", "en": "while" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "旅行", "furigana": "旅行[りょこう]", "en": "travel" },
      { "ja": "したい", "furigana": "したい", "en": "want to do" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "年上", "furigana": "年上[としうえ]", "en": "older" },
      { "ja": "働きたい", "furigana": "働[はたら]きたい", "en": "want to work" }
    ]
  },
  {
    "kanji": "掃除のたびに何か見つかります",
    "kana": "そうじのたびになにかみつかります",
    "furigana": "掃除[そうじ]のたびに何[なに]か見[み]つかります",
    "translation": "Every time I clean I find something.",
    "distractors": ["Every time I clean I lose something.", "Every time I move I find something."],
    "pattern": "p64",
    "wordBank": [
      { "ja": "掃除", "furigana": "掃除[そうじ]", "en": "cleaning" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "たび", "furigana": "たび", "en": "every time" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "何か", "furigana": "何[なに]か", "en": "something" },
      { "ja": "見つかります", "furigana": "見[み]つかります", "en": "be found" },
      { "ja": "なくします", "furigana": "なくします", "en": "lose" },
      { "ja": "忘れます", "furigana": "忘[わす]れます", "en": "forget" }
    ]
  },
  {
    "kanji": "彼に会うたびに彼女を思い出します",
    "kana": "かれにあうたびにかのじょをおもいだします",
    "furigana": "彼[かれ]に会[あ]うたびに彼女[かのじょ]を思[おも]い出[だ]します",
    "translation": "Every time I meet him I remember her.",
    "distractors": ["Every time I meet him I forget her.", "Every time I meet her I remember him."],
    "pattern": "p64",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "him" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "会う", "furigana": "会[あ]う", "en": "meet" },
      { "ja": "たび", "furigana": "たび", "en": "every time" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "彼女", "furigana": "彼女[かのじょ]", "en": "her" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "思い出します", "furigana": "思[おも]い出[だ]します", "en": "remember" },
      { "ja": "忘れます", "furigana": "忘[わす]れます", "en": "forget" },
      { "ja": "話します", "furigana": "話[はな]します", "en": "talk" }
    ]
  },
  {
    "kanji": "この店に来るたびに新しいケーキがあります",
    "kana": "このみせにくるたびにあたらしいケーキがあります",
    "furigana": "この店[みせ]に来[く]るたびに新[あたら]しいケーキがあります",
    "translation": "Every time I come to this shop there is a new cake.",
    "distractors": ["Every time I come to this shop there is the same cake.", "Every time I come to that shop there is a new cake."],
    "pattern": "p64",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "店", "furigana": "店[みせ]", "en": "shop" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "来る", "furigana": "来[く]る", "en": "come" },
      { "ja": "たび", "furigana": "たび", "en": "every time" },
      { "ja": "に", "furigana": "に", "en": "at" },
      { "ja": "新しい", "furigana": "新[あたら]しい", "en": "new" },
      { "ja": "ケーキ", "furigana": "ケーキ", "en": "cake" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "古い", "furigana": "古[ふる]い", "en": "old" },
      { "ja": "なくします", "furigana": "なくします", "en": "lose" }
    ]
  },
  {
    "kanji": "私に対してそんなことを言いました",
    "kana": "わたしにたいしてそんなことをいいました",
    "furigana": "私[わたし]に対[たい]してそんなことを言[い]いました",
    "translation": "He said such a thing to me.",
    "distractors": ["I said such a thing to him.", "He said such a thing to her."],
    "pattern": "p65",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "me" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "対して", "furigana": "対[たい]して", "en": "towards" },
      { "ja": "そんな", "furigana": "そんな", "en": "such" },
      { "ja": "こと", "furigana": "こと", "en": "thing" },
      { "ja": "を", "furigana": "を", "en": "object marker" },
      { "ja": "言いました", "furigana": "言[い]いました", "en": "said" },
      { "ja": "聞きました", "furigana": "聞[き]きました", "en": "heard" },
      { "ja": "話しました", "furigana": "話[はな]しました", "en": "talked" }
    ]
  },
  {
    "kanji": "この質問に対して答えてください",
    "kana": "このしつもんにたいしてこたえてください",
    "furigana": "この質問[しつもん]に対[たい]して答[こた]えてください",
    "translation": "Please answer this question.",
    "distractors": ["Please ask this question.", "Please ignore this question."],
    "pattern": "p65",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "質問", "furigana": "質問[しつもん]", "en": "question" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "対して", "furigana": "対[たい]して", "en": "towards" },
      { "ja": "答えて", "furigana": "答[こた]えて", "en": "answer" },
      { "ja": "ください", "furigana": "ください", "en": "please" },
      { "ja": "聞いて", "furigana": "聞[き]いて", "en": "ask" },
      { "ja": "説明して", "furigana": "説明[せつめい]して", "en": "explain" }
    ]
  },
  {
    "kanji": "彼は私に対して冷たいです",
    "kana": "かれはわたしにたいしてつめたいです",
    "furigana": "彼[かれ]は私[わたし]に対[たい]して冷[つめ]たいです",
    "translation": "He is cold towards me.",
    "distractors": ["He is kind towards me.", "She is cold towards me."],
    "pattern": "p65",
    "wordBank": [
      { "ja": "彼", "furigana": "彼[かれ]", "en": "he" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "私", "furigana": "私[わたし]", "en": "me" },
      { "ja": "に", "furigana": "に", "en": "to" },
      { "ja": "対して", "furigana": "対[たい]して", "en": "towards" },
      { "ja": "冷たい", "furigana": "冷[つめ]たい", "en": "cold" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "優しい", "furigana": "優[やさ]しい", "en": "kind" },
      { "ja": "親切", "furigana": "親切[しんせつ]", "en": "kind" }
    ]
  },
  {
    "kanji": "この歌は若い人によって歌われています",
    "kana": "このうたはわかいひとによってうたわれています",
    "furigana": "この歌[うた]は若[わか]い人[ひと]によって歌[うた]われています",
    "translation": "This song is sung by young people.",
    "distractors": ["This song is sung by old people.", "This song is written by young people."],
    "pattern": "p66",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "歌", "furigana": "歌[うた]", "en": "song" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "若い", "furigana": "若[わか]い", "en": "young" },
      { "ja": "人", "furigana": "人[ひと]", "en": "person" },
      { "ja": "によって", "furigana": "によって", "en": "by" },
      { "ja": "歌われて", "furigana": "歌[うた]われて", "en": "be sung" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "聞かれて", "furigana": "聞[き]かれて", "en": "be heard" },
      { "ja": "書かれて", "furigana": "書[か]かれて", "en": "be written" }
    ]
  },
  {
    "kanji": "人によって好きな食べ物が違います",
    "kana": "ひとによってすきなたべものがちがいます",
    "furigana": "人[ひと]によって好[す]きな食[た]べ物[もの]が違[ちが]います",
    "translation": "Favourite foods differ from person to person.",
    "distractors": ["Favourite foods are the same for everyone.", "Favourite colours differ from person to person."],
    "pattern": "p66",
    "wordBank": [
      { "ja": "人", "furigana": "人[ひと]", "en": "person" },
      { "ja": "によって", "furigana": "によって", "en": "depending on" },
      { "ja": "好き", "furigana": "好[す]き", "en": "like" },
      { "ja": "な", "furigana": "な", "en": "is" },
      { "ja": "食べ物", "furigana": "食[た]べ物[もの]", "en": "food" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "違います", "furigana": "違[ちが]います", "en": "differ" },
      { "ja": "同じ", "furigana": "同[おな]じ", "en": "same" },
      { "ja": "嫌い", "furigana": "嫌[きら]い", "en": "dislike" }
    ]
  },
  {
    "kanji": "この本は多くの人によって読まれています",
    "kana": "このほんはおおくのひとによってよまれています",
    "furigana": "この本[ほん]は多[おお]くの人[ひと]によって読[よ]まれています",
    "translation": "This book is read by many people.",
    "distractors": ["This book is read by few people.", "This magazine is read by many people."],
    "pattern": "p66",
    "wordBank": [
      { "ja": "この", "furigana": "この", "en": "this" },
      { "ja": "本", "furigana": "本[ほん]", "en": "book" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "多くの", "furigana": "多[おお]くの", "en": "many" },
      { "ja": "人", "furigana": "人[ひと]", "en": "person" },
      { "ja": "によって", "furigana": "によって", "en": "by" },
      { "ja": "読まれて", "furigana": "読[よ]まれて", "en": "be read" },
      { "ja": "います", "furigana": "います", "en": "be" },
      { "ja": "書かれて", "furigana": "書[か]かれて", "en": "be written" },
      { "ja": "聞かれて", "furigana": "聞[き]かれて", "en": "be heard" }
    ]
  },
  {
    "kanji": "安いものの品質はいいです",
    "kana": "やすいもののひんしつはいいです",
    "furigana": "安[やす]いものの品質[ひんしつ]はいいです",
    "translation": "It is cheap, but the quality is good.",
    "distractors": ["It is cheap, and the quality is bad.", "It is expensive, but the quality is good."],
    "pattern": "p67",
    "wordBank": [
      { "ja": "安い", "furigana": "安[やす]い", "en": "cheap" },
      { "ja": "ものの", "furigana": "ものの", "en": "although" },
      { "ja": "品質", "furigana": "品質[ひんしつ]", "en": "quality" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "いい", "furigana": "いい", "en": "good" },
      { "ja": "です", "furigana": "です", "en": "is" },
      { "ja": "高い", "furigana": "高[たか]い", "en": "expensive" },
      { "ja": "悪い", "furigana": "悪[わる]い", "en": "bad" }
    ]
  },
  {
    "kanji": "時間はあるもののお金がありません",
    "kana": "じかんはあるもののおかねがありません",
    "furigana": "時間[じかん]はあるもののお金[かね]がありません",
    "translation": "I have time, but I have no money.",
    "distractors": ["I have time and money.", "I have money, but no time."],
    "pattern": "p67",
    "wordBank": [
      { "ja": "時間", "furigana": "時間[じかん]", "en": "time" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "ある", "furigana": "ある", "en": "there is" },
      { "ja": "ものの", "furigana": "ものの", "en": "although" },
      { "ja": "お金", "furigana": "お金[かね]", "en": "money" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "ありません", "furigana": "ありません", "en": "there is not" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "休み", "furigana": "休[やす]み", "en": "holiday" }
    ]
  },
  {
    "kanji": "失敗したからこそわかることがあります",
    "kana": "しっぱいしたからこそわかることがあります",
    "furigana": "失敗[しっぱい]したからこそわかることがあります",
    "translation": "There are things you understand precisely because you failed.",
    "distractors": ["There are things you understand precisely because you succeeded.", "There is nothing you understand even if you fail."],
    "pattern": "p68",
    "wordBank": [
      { "ja": "失敗", "furigana": "失敗[しっぱい]", "en": "failure" },
      { "ja": "した", "furigana": "した", "en": "did" },
      { "ja": "から", "furigana": "から", "en": "because" },
      { "ja": "こそ", "furigana": "こそ", "en": "precisely" },
      { "ja": "わかる", "furigana": "わかる", "en": "understand" },
      { "ja": "こと", "furigana": "こと", "en": "thing" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "成功", "furigana": "成功[せいこう]", "en": "success" },
      { "ja": "忘れます", "furigana": "忘[わす]れます", "en": "forget" }
    ]
  },
  {
    "kanji": "家族だからこそ言えないこともあります",
    "kana": "かぞくだからこそいえないこともあります",
    "furigana": "家族[かぞく]だからこそ言[い]えないこともあります",
    "translation": "There are things you cannot say precisely because it is family.",
    "distractors": ["There are things you can say precisely because it is family.", "There are things you cannot say precisely because they are strangers."],
    "pattern": "p68",
    "wordBank": [
      { "ja": "家族", "furigana": "家族[かぞく]", "en": "family" },
      { "ja": "だから", "furigana": "だから", "en": "because" },
      { "ja": "こそ", "furigana": "こそ", "en": "precisely" },
      { "ja": "言えない", "furigana": "言[い]えない", "en": "cannot say" },
      { "ja": "こと", "furigana": "こと", "en": "thing" },
      { "ja": "も", "furigana": "も", "en": "too" },
      { "ja": "あります", "furigana": "あります", "en": "there is" },
      { "ja": "言えます", "furigana": "言[い]えます", "en": "can say" },
      { "ja": "友達", "furigana": "友達[ともだち]", "en": "friend" }
    ]
  },
  {
    "kanji": "私の考えは変わりつつあります",
    "kana": "わたしのかんがえはかわりつつあります",
    "furigana": "私[わたし]の考[かんが]えは変[か]わりつつあります",
    "translation": "My thinking is gradually changing.",
    "distractors": ["My thinking never changes.", "His thinking is gradually changing."],
    "pattern": "p69",
    "wordBank": [
      { "ja": "私", "furigana": "私[わたし]", "en": "my" },
      { "ja": "の", "furigana": "の", "en": "of" },
      { "ja": "考え", "furigana": "考[かんが]え", "en": "thinking" },
      { "ja": "は", "furigana": "は", "en": "topic marker" },
      { "ja": "変わり", "furigana": "変[か]わり", "en": "change" },
      { "ja": "つつあります", "furigana": "つつあります", "en": "is in the process of" },
      { "ja": "決まり", "furigana": "決[き]まり", "en": "be decided" },
      { "ja": "止まり", "furigana": "止[と]まり", "en": "stop" }
    ]
  },
  {
    "kanji": "春が近づきつつあります",
    "kana": "はるがちかづきつつあります",
    "furigana": "春[はる]が近[ちか]づきつつあります",
    "translation": "Spring is gradually approaching.",
    "distractors": ["Spring has already passed.", "Summer is gradually approaching."],
    "pattern": "p69",
    "wordBank": [
      { "ja": "春", "furigana": "春[はる]", "en": "spring" },
      { "ja": "が", "furigana": "が", "en": "subject marker" },
      { "ja": "近づき", "furigana": "近[ちか]づき", "en": "approach" },
      { "ja": "つつあります", "furigana": "つつあります", "en": "is in the process of" },
      { "ja": "夏", "furigana": "夏[なつ]", "en": "summer" },
      { "ja": "終わり", "furigana": "終[お]わり", "en": "end" }
    ]
  }
];
