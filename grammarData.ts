export interface VerbConjugation {
  pronoun: string;
  spanish: string;
  armenian: string;
}

export interface VerbExample {
  verb: string;
  translation: string;
  conjugations: VerbConjugation[];
  exampleSentence: {
    spanish: string;
    armenian: string;
  };
}

export interface IrregularVerb {
  infinitive: string;
  stem: string;
  example: string;
  armenian: string;
}

export const endingsData = [
  { pronoun: 'yo', ending: '-ía' },
  { pronoun: 'tú', ending: '-ías' },
  { pronoun: 'él / ella / usted', ending: '-ía' },
  { pronoun: 'nosotros/as', ending: '-íamos' },
  { pronoun: 'vosotros/as', ending: '-íais' },
  { pronoun: 'ellos / ellas / ustedes', ending: '-ían' },
];

export const regularVerbsData: VerbExample[] = [
  {
    verb: 'Hablar',
    translation: 'խոսել',
    conjugations: [
      { pronoun: 'yo', spanish: 'hablaría', armenian: 'ես կխոսեի' },
      { pronoun: 'tú', spanish: 'hablarías', armenian: 'դու կխոսեիր' },
      { pronoun: 'él / ella / usted', spanish: 'hablaría', armenian: 'նա / Դուք կխոսեր / կխոսեիք' },
      { pronoun: 'nosotros/as', spanish: 'hablaríamos', armenian: 'մենք կխոսեինք' },
      { pronoun: 'vosotros/as', spanish: 'hablaríais', armenian: 'դուք կխոսեիք' },
      { pronoun: 'ellos / ellas / ustedes', spanish: 'hablarían', armenian: 'նրանք / Դուք կխոսեին / կխոսեիք' },
    ],
    exampleSentence: {
      spanish: 'Yo hablaría con Carlos.',
      armenian: 'Ես կխոսեի Կառլոսի հետ։',
    },
  },
  {
    verb: 'Comer',
    translation: 'ուտել',
    conjugations: [
      { pronoun: 'yo', spanish: 'comería', armenian: 'ես կուտեի' },
      { pronoun: 'tú', spanish: 'comerías', armenian: 'դու կուտեիր' },
      { pronoun: 'él / ella / usted', spanish: 'comería', armenian: 'նա / Դուք կուտեր / կուտեիք' },
      { pronoun: 'nosotros/as', spanish: 'comeríamos', armenian: 'մենք կուտեինք' },
      { pronoun: 'vosotros/as', spanish: 'comeríais', armenian: 'դուք կուտեիք' },
      { pronoun: 'ellos / ellas / ustedes', spanish: 'comerían', armenian: 'նրանք / Դուք կուտեին / կուտեիք' },
    ],
    exampleSentence: {
      spanish: 'Comería paella.',
      armenian: 'Ես պաեյա կուտեի։',
    },
  },
  {
    verb: 'Vivir',
    translation: 'ապրել',
    conjugations: [
      { pronoun: 'yo', spanish: 'viviría', armenian: 'ես կապրեի' },
      { pronoun: 'tú', spanish: 'vivirías', armenian: 'դու կապրեիր' },
      { pronoun: 'él / ella / usted', spanish: 'viviría', armenian: 'նա / Դուք կապրեր / կապրեիք' },
      { pronoun: 'nosotros/as', spanish: 'viviríamos', armenian: 'մենք կապրեինք' },
      { pronoun: 'vosotros/as', spanish: 'viviríais', armenian: 'դուք կապրեիք' },
      { pronoun: 'ellos / ellas / ustedes', spanish: 'vivirían', armenian: 'նրանք / Դուք կապրեին / կկապրեիք' },
    ],
    exampleSentence: {
      spanish: 'Viviría en Madrid.',
      armenian: 'Ես կապրեի Մադրիդում։',
    },
  },
];

export const placementExplanations = {
  correctRule: 'Շատ կարևոր է․ Condicional Simple-ում վերջավորությունը ավելացնում ենք ամբողջ բային, ոչ թե արմատին։',
  examples: [
    { verb: 'hablar', correct: 'hablaría', incorrect: 'hablía' },
    { verb: 'comer', correct: 'comería', incorrect: 'comía' },
    { verb: 'vivir', correct: 'viviría', incorrect: 'vivía' },
  ],
  distinctionNote: 'Ուշադրություն․\ncomería — կուտեի\ncomía — ուտում էի\nviviría — կապրեի\nvivía — ապրում էի\nԱյսինքն՝ Condicional և Imperfecto չպետք է խառնել։',
};

export const usageScenarios = [
  {
    id: 'hypothetical',
    title: '1. Հիպոթետիկ իրավիճակներ',
    description: 'Երբ խոսում ենք երևակայական կամ ոչ իրական իրավիճակի մասին։',
    examples: [
      {
        spanish: 'Con más tiempo, leería más libros.',
        armenian: 'Եթե ավելի շատ ժամանակ ունենայի, ավելի շատ գրքեր կկարդայի։',
        note: 'Այստեղ մարդն ասում է՝ հիմա այդքան ժամանակ չունի, բայց եթե ունենար, կկարդար։',
      },
    ],
  },
  {
    id: 'si_clause',
    title: '2. Si-ով պայմանական նախադասություններ',
    description: 'Շատ հաճախ օգտագործվում է si (եթե) բառի հետ։ Կառուցվածքը՝ Si + Imperfecto de Subjuntivo, Condicional Simple',
    examples: [
      {
        spanish: 'Si tuviera dinero, viajaría a España.',
        armenian: 'Եթե փող ունենայի, կճանապարհորդեի Իսպանիա։',
      },
      {
        spanish: 'Si tuviera tiempo, estudiaría más.',
        armenian: 'Եթե ժամանակ ունենայի, ավելի շատ կսովորեի։',
      },
      {
        spanish: 'Si viviera cerca del mar, nadaría todos los días.',
        armenian: 'Եթե ծովի մոտ ապրեի, ամեն օր կլողայի։',
      },
    ],
  },
  {
    id: 'polite_requests',
    title: '3. Քաղաքավարի խնդրանքներ',
    description: 'Condicional Simple-ը շատ է օգտագործվում քաղաքավարի խոսքում։ Այս ձևերը ավելի մեղմ և քաղաքավարի են, քան ուղղակի ձևերը (Quero vs Querría)։',
    examples: [
      {
        spanish: '¿Podrías decirme la hora, por favor?',
        armenian: 'Կկարողանայի՞ր ասել ինձ ժամը, խնդրում եմ։ (Կասե՞ս ժամը, խնդրում եմ։ / Կարո՞ղ ես ասել ժամը։)',
      },
      {
        spanish: 'Querría un café, por favor.',
        armenian: 'Ես սուրճ կցանկանայի, խնդրում եմ։',
      },
      {
        spanish: 'Me gustaría reservar una mesa.',
        armenian: 'Ես կցանկանայի սեղան ամրագրել։',
      },
    ],
    comparison: {
      direct: 'Quiero un café. (Ես սուրճ եմ ուզում։)',
      polite: 'Querría un café. (Ես սուրճ կցանկանայի։)',
    },
  },
  {
    id: 'giving_advice',
    title: '4. Խորհուրդ տալու համար',
    description: 'Երբ ասում ենք՝ «քո տեղը ես այդպես կանեի / չէի անի»։',
    examples: [
      {
        spanish: 'En tu lugar, no lo haría.',
        armenian: 'Քո տեղը ես դա չէի անի։',
      },
      {
        spanish: 'Yo hablaría con el profesor.',
        armenian: 'Ես կխոսեի ուսուցչի հետ։',
      },
      {
        spanish: 'Yo no compraría este teléfono.',
        armenian: 'Ես այս հեռախոսը չէի գնի։',
      },
    ],
  },
  {
    id: 'expressing_wishes',
    title: '5. Ցանկություն արտահայտելու համար',
    description: 'Շատ հաճախ օգտագործվում է "me gustaría" (կցանկանայի) կամ "me encantaría" (շատ կցանկանայի) ձևերը։',
    examples: [
      {
        spanish: 'Me gustaría viajar a España.',
        armenian: 'Ես կցանկանայի ճանապարհորդել Իսպանիա։',
      },
      {
        spanish: 'Me gustaría aprender español mejor.',
        armenian: 'Ես կցանկանայի ավելի լավ սովորել իսպաներեն։',
      },
      {
        spanish: 'Me encantaría vivir en París.',
        armenian: 'Ես շատ կցանկանայի ապրել Փարիզում։',
      },
    ],
    note: 'Ուշադրություն․\nMe gustaría — կցանկանայի\nMe encantaría — շատ կցանկանայի / մեծ հաճույքով կուզեի',
  },
  {
    id: 'supposition_past',
    title: '6. Ենթադրություն անցյալի մասին',
    description: 'Condicional Simple-ը կարող է օգտագործվել, երբ մենք ենթադրում ենք ինչ-որ բան անցյալի մասին (բառացի՝ "կլիներ", իմաստը՝ "երևի")։',
    examples: [
      {
        spanish: 'Serían las tres cuando llegó.',
        armenian: 'Հավանաբար ժամը երեքն էր, երբ նա եկավ (բառացի՝ «երեքը կլիներ»։ Բայց իմաստը՝ երևի ժամը երեքն էր)։',
      },
      {
        spanish: 'Tendría unos quince años.',
        armenian: 'Երևի նա մոտ տասնհինգ տարեկան էր (բառացի՝ «տասնհինգ տարեկան կլիներ»)։',
      },
    ],
  },
];

export const irregularVerbsData: IrregularVerb[] = [
  { infinitive: 'querer', stem: 'querr-', example: 'querría', armenian: 'կցանկանայի / կուզեի' },
  { infinitive: 'saber', stem: 'sabr-', example: 'sabría', armenian: 'կիմանայի' },
  { infinitive: 'salir', stem: 'saldr-', example: 'saldría', armenian: 'դուրս կգայի' },
  { infinitive: 'tener', stem: 'tendr-', example: 'tendría', armenian: 'կունենայի' },
  { infinitive: 'valer', stem: 'valdr-', example: 'valdría', armenian: 'կարժենար' },
  { infinitive: 'venir', stem: 'vendr-', example: 'vendría', armenian: 'կգայի' },
  { infinitive: 'caber', stem: 'cabr-', example: 'cabría', armenian: 'կտեղավորվեր' },
  { infinitive: 'decir', stem: 'dir-', example: 'diría', armenian: 'կասեի' },
  { infinitive: 'hacer', stem: 'har-', example: 'haría', armenian: 'կանեի' },
  { infinitive: 'haber', stem: 'habr-', example: 'habría', armenian: 'կլիներ / կունենար' },
  { infinitive: 'poder', stem: 'podr-', example: 'podría', armenian: 'կկարողանայի' },
  { infinitive: 'poner', stem: 'pondr-', example: 'pondría', armenian: 'կդնեի' },
];

export const comparisonQuerríaData = {
  title: 'Ինչու է querría, ոչ թե quería',
  importantNote: 'Սա շատ կարևոր տարբերություն է։',
  quería: {
    title: 'Quería',
    tense: 'Pretérito Imperfecto (անցյալ ժամանակ)',
    definition: 'ուզում էի',
    exampleSpanish: 'Cuando era niña, quería ser médica.',
    exampleArmenian: 'Երբ փոքր էի, ուզում էի բժիշկ դառնալ։',
  },
  querría: {
    title: 'Querría',
    tense: 'Condicional Simple',
    definition: 'կցանկանայի / կուզեի (քաղաքավարի խնդրանք)',
    exampleSpanish: 'Querría un café, por favor.',
    exampleArmenian: 'Ես սուրճ կցանկանայի, խնդրում եմ։',
  },
  comparison: [
    { spanish: 'Quería viajar.', armenian: 'Ես ուզում էի ճանապարհորդել։' },
    { spanish: 'Querría viajar.', armenian: 'Ես կցանկանայի ճանապարհորդել։' },
  ],
};

export const comparisonFuturoData = {
  title: 'Condicional Simple և Futuro Simple տարբերությունը',
  futuro: {
    title: 'Futuro Simple',
    desc: 'Գործողությունը կլինի ապագայում։',
    spanish: 'Viajaré a España.',
    armenian: 'Ես կճանապարհորդեմ Իսպանիա։',
  },
  condicional: {
    title: 'Condicional Simple',
    desc: 'Գործողությունը կլիներ, եթե պայման լիներ։',
    spanish: 'Viajaría a España.',
    armenian: 'Ես կճանապարհորդեի Իսպանիա։',
  },
  comparison: [
    { spanish: 'Compraré una casa.', armenian: 'Ես տուն կգնեմ։' },
    { spanish: 'Compraría una casa.', armenian: 'Ես տուն կգնեի։' },
  ],
};

export const comparisonPerfectoData = {
  title: 'Condicional Simple և Condicional Perfecto տարբերությունը',
  simple: {
    title: 'Condicional Simple',
    desc: 'Գործողությունը հնարավոր է հիմա կամ ապագայում։',
    exampleSpanish: 'Compraría una casa.',
    exampleArmenian: 'Ես տուն կգնեի։',
  },
  perfecto: {
    title: 'Condicional Perfecto',
    desc: 'Գործողությունը վերաբերում է անցյալին՝ կարվեր, բայց չի արվել։',
    exampleSpanish: 'Habría comprado una casa.',
    exampleArmenian: 'Ես տուն գնած կլինեի / տուն կգնեի, բայց չգնեցի։',
  },
};

export const reflexiveVerbsData = {
  title: 'Վերադարձական բայերով Condicional Simple',
  description: 'Վերադարձական բայերի հետ օգտագործում ենք նույն վերջավորությունները, բայց ավելացնում ենք վերադարձական դերանունը։',
  verb: 'levantarse — վեր կենալ',
  conjugations: [
    { pronoun: 'yo', spanish: 'me levantaría', armenian: 'ես վեր կկենայի' },
    { pronoun: 'tú', spanish: 'te levantarías', armenian: 'դու վեր կկենայիր' },
    { pronoun: 'él / ella / usted', spanish: 'se levantaría', armenian: 'նա / Դուք վեր կկենար / կկենայիք' },
    { pronoun: 'nosotros/as', spanish: 'nos levantaríamos', armenian: 'մենք վեր կկենայինք' },
    { pronoun: 'vosotros/as', spanish: 'os levantaríais', armenian: 'դուք վեր կկենայիք' },
    { pronoun: 'ellos / ellas / ustedes', spanish: 'se levantarían', armenian: 'նրանք / Դուք վեր կկենային / կկենայիք' },
  ],
  examples: [
    { spanish: 'Me levantaría temprano.', armenian: 'Ես շուտ վեր կկենայի։' },
    { spanish: 'Ella se acostaría antes.', armenian: 'Նա ավելի շուտ կպառկեր։' },
    { spanish: 'Nos prepararíamos better (mejor).', armenian: 'Մենք ավելի լավ կպատրաստվեինք։' }, // user prompt matches "Nos prepararíamos mejor. Մենք ավելի լավ կպատրաստվեինք։" let's ensure text matches exactly
  ],
};

// Fixed typing mistake in reflexive examples above to ensure exact text as requested: "Nos prepararíamos mejor. Մենք ավելի լավ կպատրաստվեինք։"
reflexiveVerbsData.examples[2].spanish = 'Nos prepararíamos mejor.';

export const gustarVerbsData = {
  title: 'Gustar-ի նման բայերով Condicional',
  description: 'Շատ հաճախ օգտագործվում են այս ձևերը՝',
  verbs: [
    { spanish: 'me gustaría', armenian: 'ես կցանկանայի / ինձ դուր կգար' },
    { spanish: 'me encantaría', armenian: 'ես շատ կցանկանայի' },
    { spanish: 'me interesaría', armenian: 'ինձ կհետաքրքրեր' },
    { spanish: 'me parecería', armenian: 'ինձ կթվար / ես համաձայն կլինեի' },
    { spanish: 'me molestaría', armenian: 'ինձ կխանգարեր / կնյարդայնացներ' },
    { spanish: 'me preocuparía', armenian: 'ինձ կանհանգստացներ' },
  ],
  examples: [
    { spanish: 'Me gustaría ir a España.', armenian: 'Ես կցանկանայի գնալ Իսպանիա։' },
    { spanish: 'Me encantaría vivir in París.', armenian: 'Ես շատ կցանկանայի ապրել Փարիզում։' }, // prompt literally says "Me encantaría vivir en París. Ես շատ կցանկանայի ապրել Փարիզում։"
    { spanish: 'Me interesaría estudiar historia.', armenian: 'Ինձ կհետաքրքրեր պատմություն սովորել։' },
    { spanish: 'Me parecería bien.', armenian: 'Ինձ լավ կթվար / ես համաձայն կլինեի։' },
    { spanish: 'Me preocuparía mucho.', armenian: 'Դա ինձ շատ կանհանգստացներ։' },
  ],
};

// adjust string
gustarVerbsData.examples[1].spanish = 'Me encantaría vivir en París.';

export interface DialogueLine {
  speaker: string;
  spanish: string; // complete sentence
  armenian: string; // translation
  puzzleWord?: string; // what the user fills in
  puzzleBase?: string; // infinitive / base
  beforePuzzle?: string;
  afterPuzzle?: string;
}

export const dialogueData = {
  title: 'Փոքրիկ դիալոգ Condicional Simple-ով',
  participants: ['Lucía', 'Carlos'],
  lines: [
    {
      speaker: 'Lucía',
      spanish: 'Carlos, ¿qué harías si tuvieras más tiempo libre?',
      armenian: 'Կառլոս, ի՞նչ կանեիր, եթե ավելի շատ ազատ ժամանակ ունենայիր։',
    },
    {
      speaker: 'Carlos',
      spanish: 'Viajaría más. También leería más libros. ¿Y tú?',
      armenian: 'Ավելի շատ կճանապարհորդեի։ Նաև ավելի շատ գրքեր կկարդայի։ Իսկ դո՞ւ։',
    },
    {
      speaker: 'Lucía',
      spanish: 'Yo estudiaría más español y visitaría Madrid.',
      armenian: 'Ես ավելի շատ իսպաներեն կսովորեի և կայցելեի Մադրիդ։',
    },
    {
      speaker: 'Carlos',
      spanish: '¿Vivirías en España?',
      armenian: 'Դու կապրեի՞ր Իսպանիայում։',
    },
    {
      speaker: 'Lucía',
      spanish: 'Sí, me encantaría vivir cerca del mar.',
      armenian: 'Այո, ես շատ կցանկանայի ապրել ծովի մոտ։',
    },
    {
      speaker: 'Carlos',
      spanish: 'Yo también. Pero primero aprenderíamos mejor el idioma.',
      armenian: 'Ես էլ։ Բայց սկզբում մենք ավելի լավ կսովորեինք լեզուն։',
    },
  ] as DialogueLine[],
};

export const memoryShortcut = {
  title: 'Ամենակարճ հիշելու ձև',
  pattern: 'Condicional Simple = կ-եի / կ-եիր / կ-եր / կ-եինք',
  shortExamples: [
    { spanish: 'hablaría', armenian: 'կխոսեի' },
    { spanish: 'comería', armenian: 'կուտեի' },
    { spanish: 'viviría', armenian: 'կապրեի' },
    { spanish: 'haría', armenian: 'կանեի' },
    { spanish: 'podría', armenian: 'կկարողանայի' },
    { spanish: 'querría', armenian: 'կցանկանայի' },
    { spanish: 'me gustaría', armenian: 'ես կցանկանայի / ինձ դուր կգար' },
  ],
  usagesList: [
    { label: 'ցանկության համար' },
    { label: 'քաղաքավարի խնդրանքի համար' },
    { label: 'խորհուրդ տալու համար' },
    { label: 'եթե… ապա… պայմանական նախադասությունների համար' },
    { label: 'ենթադրության համար անցյալի մասին' },
  ],
};
