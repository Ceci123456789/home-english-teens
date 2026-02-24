export type Level = "beginner" | "intermediate" | "advanced";

export interface Step {
  labelEn: string;
  labelZh: string;
  sayEn: string;
  sayZh: string;
  tipEn: string;
  tipZh: string;
}

export interface VocabCard {
  word: string;
  exampleEn: string;
  exampleZh: string;
  noteEn?: string;
  noteZh?: string;
}

export interface Lesson {
  id: string;
  titleEn: string;
  titleZh: string;
  level: Level;
  mins: number;
  theme: string;
  themeZh: string;
  focus: string;
  focusZh: string;
  age: string;
  materialsEn: string;
  materialsZh: string;
  outcomeEn: string;
  outcomeZh: string;
  steps: Step[];
  cards: VocabCard[];
}

export const lessons: Lesson[] = [
  {
    id: "daily-routine-vocab",
    titleEn: "Daily routine vocabulary",
    titleZh: "日常生活詞彙",
    level: "beginner",
    mins: 15,
    theme: "Daily routine",
    themeZh: "日常生活",
    focus: "Vocabulary & speaking",
    focusZh: "詞彙與口語",
    age: "12–18",
    materialsEn: "Paper, phone for timer (optional)",
    materialsZh: "紙、電話計時（可選）",
    outcomeEn: "Your teen can name and say 5–8 daily actions in English (wake up, brush teeth, etc.).",
    outcomeZh: "你嘅仔女能夠用英文講出 5–8 個日常動作（起身、刷牙等）。",
    steps: [
      {
        labelEn: "Introduce the topic",
        labelZh: "引入主題",
        sayEn: "Say: “Today we’ll practise words for things you do every day—like wake up, brush teeth. I’ll say them in English; you repeat.”",
        sayZh: "你可以講：「今日我哋練吓每日做嘅嘢嘅英文，例如 wake up、brush teeth。我講一次，你跟住講。」",
        tipEn: "Keep it low-pressure. If they mix Cantonese and English at first, that’s fine.",
        tipZh: "唔使逼，如果佢一時用廣東話一時英文都冇問題。",
      },
      {
        labelEn: "Say and repeat",
        labelZh: "你講，佢跟",
        sayEn: "Say each phrase clearly: “Wake up.” Pause. “Brush my teeth.” “Have breakfast.” “Go to school.” Let them repeat after you.",
        sayZh: "你逐個講清楚：「Wake up。」停一停。「Brush my teeth。」「Have breakfast。」「Go to school。」等佢跟住講。",
        tipEn: "Do 5–8 phrases. If they’re confident, add: “Do homework”, “Watch TV”, “Go to bed”.",
        tipZh: "做 5–8 個就夠。如果佢跟得好，可以加「Do homework」、「Watch TV」、「Go to bed」。",
      },
      {
        labelEn: "Simple sentences",
        labelZh: "簡單句",
        sayEn: "Say: “I wake up at seven.” “I brush my teeth every morning.” Ask them to say one sentence about their day.",
        sayZh: "你講：「I wake up at seven。」「I brush my teeth every morning。」然後叫佢用英文講一句自己嘅一日。",
        tipEn: "Praise any attempt. Correct by repeating the right form gently: “Almost—we say ‘I brush my teeth’.”",
        tipZh: "肯講就讚。錯咗就輕輕重複正確嘅講法：「差少少，我哋係講 I brush my teeth。」",
      },
      {
        labelEn: "Quick recap",
        labelZh: "快速重溫",
        sayEn: "Say: “Point to yourself and say: I wake up. I brush my teeth. I have breakfast.” Then stop on a positive note.",
        sayZh: "你講：「指住自己講：I wake up. I brush my teeth. I have breakfast。」講完就收，保持正面。",
        tipEn: "Short sessions work better than long ones for teens.",
        tipZh: "對青少年嚟講，短時間、多幾次好過一次搞好耐。",
      },
    ],
    cards: [
      { word: "wake up", exampleEn: "I wake up at 7.", exampleZh: "我七點起身。", noteZh: "wake up = 起身" },
      { word: "brush my teeth", exampleEn: "I brush my teeth every morning.", exampleZh: "我朝朝都刷牙。", noteZh: "brush = 刷" },
      { word: "have breakfast", exampleEn: "I have breakfast at 8.", exampleZh: "我八點食早餐。", noteZh: "have breakfast = 食早餐" },
      { word: "go to school", exampleEn: "I go to school by MTR.", exampleZh: "我搭港鐵返學。", noteZh: "go to school = 返學" },
      { word: "do homework", exampleEn: "I do homework after dinner.", exampleZh: "我食完晚飯做功課。", noteZh: "do homework = 做功課" },
      { word: "go to bed", exampleEn: "I go to bed at 11.", exampleZh: "我十一點瞓覺。", noteZh: "go to bed = 瞓覺" },
    ],
  },
  {
    id: "opinions-and-reasons",
    titleEn: "Giving opinions and reasons",
    titleZh: "講意見同原因",
    level: "intermediate",
    mins: 18,
    theme: "Opinions",
    themeZh: "意見與原因",
    focus: "Speaking & grammar (because, I think)",
    focusZh: "口語與文法（because、I think）",
    age: "12–18",
    materialsEn: "Topics: favourite subject, hobby, or movie",
    materialsZh: "話題：最鍾意嘅科目、嗜好或電影",
    outcomeEn: "Your teen can say “I think…” and “because…” in short answers.",
    outcomeZh: "你嘅仔女能夠用「I think…」同「because…」講簡單原因。",
    steps: [
      {
        labelEn: "Model the pattern",
        labelZh: "示範句式",
        sayEn: "Say: “I think maths is useful because we use it every day.” Then: “What do you think? Tell me: I think… because…”",
        sayZh: "你講：「I think maths is useful because we use it every day。」然後問：「你點睇？試吓講 I think… because…。」",
        tipEn: "Use a topic they care about (games, music, sports) to make it relevant.",
        tipZh: "用佢鍾意嘅話題（打機、音樂、運動）會容易啲。",
      },
      {
        labelEn: "First answer together",
        labelZh: "先一齊講一句",
        sayEn: "If they’re stuck, suggest: “I think English is okay because…” and let them fill in the reason.",
        sayZh: "如果佢唔知點講，你可以開頭：「I think English is okay because…」等佢接原因。",
        tipEn: "Accept short reasons: “because it’s interesting” or “because I need it for school”.",
        tipZh: "短原因都得：「because it’s interesting」或者「because I need it for school」。",
      },
      {
        labelEn: "Second opinion",
        labelZh: "再講多一個意見",
        sayEn: "Ask: “What’s your favourite subject / hobby? Say: I think … is the best because …”",
        sayZh: "問：「你最鍾意邊科／邊樣嗜好？講：I think … is the best because …。」",
        tipEn: "Correct by repeating correctly: “We say ‘I think history is interesting’—good.”",
        tipZh: "錯咗就輕輕重複正確句子：「我哋講 I think history is interesting—好呀。」",
      },
      {
        labelEn: "Wrap up",
        labelZh: "收尾",
        sayEn: "Say: “You did well. Next time we can practise asking each other: Why do you like …?”",
        sayZh: "你講：「今日講得好好。下次我哋可以練互相問：Why do you like …？」",
        tipEn: "Teens often prefer knowing “what’s next” so they feel progress.",
        tipZh: "青少年鍾意知「下次做咩」，會有進步感。",
      },
    ],
    cards: [
      { word: "I think…", exampleEn: "I think science is interesting.", exampleZh: "我覺得科學好有趣。", noteZh: "I think = 我覺得" },
      { word: "because", exampleEn: "I like it because it's useful.", exampleZh: "我鍾意因為有用。", noteZh: "because = 因為" },
      { word: "the best", exampleEn: "I think English is the best.", exampleZh: "我覺得英文最好。", noteZh: "the best = 最好" },
      { word: "useful", exampleEn: "Maths is useful.", exampleZh: "數學有用。", noteZh: "useful = 有用" },
      { word: "interesting", exampleEn: "History is interesting.", exampleZh: "歷史好有趣。", noteZh: "interesting = 有趣" },
    ],
  },
  {
    id: "reading-short-paragraph",
    titleEn: "Reading a short paragraph",
    titleZh: "讀一段短文章",
    level: "intermediate",
    mins: 20,
    theme: "Reading",
    themeZh: "閱讀",
    focus: "Reading aloud & comprehension",
    focusZh: "朗讀與理解",
    age: "12–18",
    materialsEn: "Short text (e.g. from textbook or a simple article), phone for dictionary",
    materialsZh: "一段短文章（例如課本或簡單文章）、電話查字典",
    outcomeEn: "Your teen can read a short paragraph aloud and answer 2–3 simple questions about it.",
    outcomeZh: "你嘅仔女能夠朗讀一段短文並回答 2–3 條簡單問題。",
    steps: [
      {
        labelEn: "Choose the text",
        labelZh: "揀文章",
        sayEn: "Say: “We’ll read this short paragraph together. You read it first; I’ll help with words you don’t know.”",
        sayZh: "你講：「我哋一齊讀呢段。你先讀一次，唔識嘅字我同你講。」",
        tipEn: "Pick something slightly below their level so they feel success, not frustration.",
        tipZh: "揀稍微易少少嘅文，等佢有成功感而唔會挫敗。",
      },
      {
        labelEn: "Read aloud",
        labelZh: "朗讀",
        sayEn: "Let them read. If they stop at a word, say it once and let them repeat, then continue.",
        sayZh: "等佢讀。遇到唔識嘅字你讀一次，佢跟，然後繼續。",
        tipEn: "Don’t correct every small mistake. Focus on meaning and flow.",
        tipZh: "唔使每個小錯都改，着重意思同順唔順。",
      },
      {
        labelEn: "Simple questions",
        labelZh: "簡單問題",
        sayEn: "Ask: “What is this paragraph about?” “What did the writer say about …?” Use questions from the text.",
        sayZh: "問：「呢段講咩？」「作者話……係點？」用文章入面嘅內容問。",
        tipEn: "Allow answers in Cantonese first, then help them say one key sentence in English.",
        tipZh: "可以先用廣東話答，再幫佢用英文講一句重點。",
      },
      {
        labelEn: "One new sentence",
        labelZh: "學一句新句",
        sayEn: "Say: “Pick one sentence you like from the paragraph. Read it again and try to remember it.”",
        sayZh: "你講：「喺段落入面揀一句你鍾意嘅，再讀一次，試吓記住。」",
        tipEn: "This builds confidence and vocabulary in context.",
        tipZh: "咁樣可以建立信心同喺情境學詞彙。",
      },
    ],
    cards: [
      { word: "paragraph", exampleEn: "Read the first paragraph.", exampleZh: "讀第一段。", noteZh: "paragraph = 段落" },
      { word: "main idea", exampleEn: "What is the main idea?", exampleZh: "主旨係咩？", noteZh: "main idea = 主旨" },
      { word: "writer", exampleEn: "The writer says that...", exampleZh: "作者話……", noteZh: "writer = 作者" },
      { word: "according to", exampleEn: "According to the text...", exampleZh: "根據文章……", noteZh: "according to = 根據" },
    ],
  },
  {
    id: "past-simple-stories",
    titleEn: "Past simple: what did you do?",
    titleZh: "過去式：你做咗咩？",
    level: "advanced",
    mins: 18,
    theme: "Past tense",
    themeZh: "過去式",
    focus: "Grammar & speaking (past simple)",
    focusZh: "文法與口語（過去式）",
    age: "12–18",
    materialsEn: "No extra materials",
    materialsZh: "唔使特別材料",
    outcomeEn: "Your teen can say 3–4 sentences about yesterday or last weekend using past simple (went, did, had).",
    outcomeZh: "你嘅仔女能夠用過去式講 3–4 句關於尋日或上個周末嘅事（went、did、had）。",
    steps: [
      {
        labelEn: "Recap past forms",
        labelZh: "溫過去式",
        sayEn: "Say: “We use went for go, did for do, had for have. Repeat: I went to school. I did my homework. I had dinner.”",
        sayZh: "你講：「go 嘅過去式係 went，do 係 did，have 係 had。跟住講：I went to school. I did my homework. I had dinner。」",
        tipEn: "Write the three forms on paper if that helps: go – went, do – did, have – had.",
        tipZh: "可以寫喺紙：go – went, do – did, have – had。",
      },
      {
        labelEn: "Your turn: yesterday",
        labelZh: "到你講：尋日",
        sayEn: "Ask: “What did you do yesterday? Say at least two things: I … and I ….”",
        sayZh: "問：「尋日你做咗咩？至少講兩樣：I … and I …。」",
        tipEn: "If they use present by mistake, repeat the past form: “Yesterday we say went, not go.”",
        tipZh: "如果佢用咗現在式，輕輕重複過去式：「尋日我哋講 went，唔係 go。」",
      },
      {
        labelEn: "Last weekend",
        labelZh: "上個周末",
        sayEn: "Ask: “What did you do last weekend?” Help them say: “I went… I had… I watched…”",
        sayZh: "問：「上個周末你做咗咩？」幫佢講：「I went… I had… I watched…」",
        tipEn: "Add one irregular: “We say I watched TV, not watch—watched.”",
        tipZh: "可以加多一個：「我哋講 I watched TV，係 watched。」",
      },
      {
        labelEn: "Short story",
        labelZh: "短短哋講一次",
        sayEn: "Say: “Tell me in 3 sentences what you did last Saturday.” Praise and correct one thing if needed.",
        sayZh: "你講：「用三句話講上星期六你做咗咩。」讚佢，如有需要只改一樣。",
        tipEn: "End with: “Next time we can add more verbs: saw, ate, played.”",
        tipZh: "收尾可以講：「下次我哋可以加多啲動詞：saw、ate、played。」",
      },
    ],
    cards: [
      { word: "went", exampleEn: "I went to school.", exampleZh: "我返咗學。", noteEn: "past of go", noteZh: "go 嘅過去式" },
      { word: "did", exampleEn: "I did my homework.", exampleZh: "我做咗功課。", noteEn: "past of do", noteZh: "do 嘅過去式" },
      { word: "had", exampleEn: "I had lunch at 1.", exampleZh: "我一點食咗午餐。", noteEn: "past of have", noteZh: "have 嘅過去式" },
      { word: "watched", exampleEn: "I watched a film.", exampleZh: "我睇咗套戲。", noteEn: "past of watch", noteZh: "watch 嘅過去式" },
      { word: "played", exampleEn: "I played games.", exampleZh: "我打咗機。", noteEn: "past of play", noteZh: "play 嘅過去式" },
    ],
  },
];

export function getLessonById(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}

export function getLessonsByLevel(level: Level | "all"): Lesson[] {
  if (level === "all") return lessons;
  return lessons.filter((l) => l.level === level);
}

export const levelLabels: Record<Level | "all", { en: string; zh: string }> = {
  all: { en: "All levels", zh: "全部程度" },
  beginner: { en: "Beginner", zh: "初階" },
  intermediate: { en: "Intermediate", zh: "中階" },
  advanced: { en: "Advanced", zh: "進階" },
};
