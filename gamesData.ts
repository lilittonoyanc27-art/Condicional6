export interface GameQuestion {
  id: string;
  questionTextArmenian: string;
  contextSentence?: string; // Optional context explanation
  scaffoldVerb?: string; // e.g. "hablar"
  scaffoldPronoun?: string; // e.g. "nosotros"
  correctAnswer: string;
  options: string[];
  explanation: string;
}

export interface Game {
  id: number;
  title: string;
  description: string;
  instructionArmenian: string;
  questions: GameQuestion[];
}

export const gamesList: Game[] = [
  {
    id: 1,
    title: 'Conjugation Builder (Բայերի խոնարհում)',
    description: 'Կանոնավոր բայերի խոնարհումը Condicional Simple-ում',
    instructionArmenian: 'Ընտրիր կանոնավոր բայի ճիշտ վերջավորությունը կամ խոնարհված ձևը համապատասխան դերանվան համար։',
    questions: [
      {
        id: '1_1',
        questionTextArmenian: '«Մենք կխոսեինք» (hablar) իսպաներեն կլինի՝',
        scaffoldVerb: 'hablar',
        scaffoldPronoun: 'nosotros/as',
        correctAnswer: 'hablaríamos',
        options: ['hablamos', 'hablaríamos', 'hablarían', 'hablía'],
        explanation: 'Կանոնավոր բայերի համար վերցնում ենք ամբողջական բայը (hablar) և ավելացնում nosotros-ի վերջավորությունը (-íamos) -> hablaríamos։',
      },
      {
        id: '1_2',
        questionTextArmenian: '«Դու կուտեիր» (comer) իսպաներեն կլինի՝',
        scaffoldVerb: 'comer',
        scaffoldPronoun: 'tú',
        correctAnswer: 'comerías',
        options: ['comías', 'comerías', 'comeríais', 'comerás'],
        explanation: 'Comer բայի ամբողջական տեսքին ավելացնում ենք tú-ի վերջավորությունը (-ías) -> comerías:',
      },
      {
        id: '1_3',
        questionTextArmenian: '«Նրանք կապրեին» (vivir) իսպաներեն կլինի՝',
        scaffoldVerb: 'vivir',
        scaffoldPronoun: 'ellos / ellas',
        correctAnswer: 'vivirían',
        options: ['vivían', 'vivirían', 'vivirías', 'viviríamos'],
        explanation: 'Vivir բային ավելացնում ենք ellos-ի վերջավորությունը (-ían) -> vivirían:',
      },
      {
        id: '1_4',
        questionTextArmenian: '«Ես կլսեի» (escuchar - լսել) իսպաներեն կլինի՝',
        scaffoldVerb: 'escuchar',
        scaffoldPronoun: 'yo',
        correctAnswer: 'escucharía',
        options: ['escucharía', 'escucharía', 'escuchaba', 'escucharía'], // let's make sure options have unique elements
        explanation: 'Escuchar բային ավելացնում ենք yo-ի վերջավորությունը (-ía) -> escucharía:',
      },
    ],
  },
  {
    id: 2,
    title: 'Si + Subjuntivo Connector (Պայմանական կապեր)',
    description: 'Si (եթե) պայմանական նախադասությունների կառուցումը',
    instructionArmenian: 'Լրացրու նախադասությունը՝ ընտրելով ճիշտ Condicional Simple-ով արտահայտված բայական ձևը։',
    questions: [
      {
        id: '2_1',
        questionTextArmenian: '«Եթե փող ունենայի, կճանապարհորդեի Իսպանիա։»\nSi tuviera dinero, _______ a España.',
        correctAnswer: 'viajaría',
        options: ['viajaré', 'viajaría', 'viajara', 'viajo'],
        explanation: 'Si + Imperfecto de Subjuntivo (tuviera) կառույցից հետո գլխավոր նախադասության մեջ դրվում է Condicional Simple (viajaría)։',
      },
      {
        id: '2_2',
        questionTextArmenian: '«Եթե ժամանակ ունենայի, ավելի շատ կսովորեի։»\nSi tuviera tiempo, _______ más.',
        correctAnswer: 'estudiaría',
        options: ['estudio', 'estudiaré', 'estudiaría', 'estudiaba'],
        explanation: '«Կսովորեի»-ն հիպոթետիկ է՝ պայմանավորված ժամանակ ունենալով, ուստի օգտագործում ենք estudiaría: ',
      },
      {
        id: '2_3',
        questionTextArmenian: '«Եթե ծովի մոտ ապրեի, ամեն օր կլողայի։»\nSi viviera cerca del mar, _______ todos los días.',
        correctAnswer: 'nadaría',
        options: ['nadaría', 'nadaba', 'nadaré', 'nado'],
        explanation: 'Երևակայական իրավիճակի համար կիրառվում է Condicional Simple (nadaría հիմնված nadar բայի վրա)։',
      },
    ],
  },
  {
    id: 3,
    title: 'Irregulars Master (Անկանոն բայեր)',
    description: 'Անկանոն բայերի հիմքերը Condicional Simple-ում',
    instructionArmenian: 'Գտիր անկանոն հիմքերը կամ դրանցով կազմված ճիշտ խոնարհումները։',
    questions: [
      {
        id: '3_1',
        questionTextArmenian: '«Ես կունենայի ավելի շատ ժամանակ։» (tener-խնդիրներ ունենալ/ունենալ)\nYo _______ más tiempo.',
        correctAnswer: 'tendría',
        options: ['tenería', 'tendría', 'tenía', 'tendré'],
        explanation: 'Tener բայի հիմքը Condicional-ում անկանոն է՝ tendr-, վերջավորությունը yo-ի համար ía է -> tendría:',
      },
      {
        id: '3_2',
        questionTextArmenian: '«Ես կկարողանայի քեզ օգնել։» (poder-կարողանալ)\n_______ ayudarte.',
        correctAnswer: 'Podría',
        options: ['Podería', 'Podría', 'Podré', 'Podía'],
        explanation: 'Poder բայի հիմքը դառնում է podr-։ Yo-ի հետ կդառնա Podría:',
      },
      {
        id: '3_3',
        questionTextArmenian: '«Ես տնայինը կանեի։» (hacer-անել)\nYo _______ la tarea.',
        correctAnswer: 'haría',
        options: ['hacería', 'haría', 'hacía', 'haré'],
        explanation: 'Hacer բայի անկանոն հիմքը har- է, նրան ավելացնում ենք ía վերջավորությունը -> haría:',
      },
      {
        id: '3_4',
        questionTextArmenian: '«Ես ճշմարտությունը կասեի։» (decir-ասել)\nYo _______ la verdad.',
        correctAnswer: 'diría',
        options: ['deciría', 'diría', 'decía', 'diré'],
        explanation: 'Decir բայի անկանոն հիմքը dir- է, yo-ի հետ խոնարհումը՝ diría:',
      },
      {
        id: '3_5',
        questionTextArmenian: '«Ես քեզ հետ կգայի։» (venir-գալ)\nYo _______ contigo.',
        correctAnswer: 'vendría',
        options: ['veniría', 'vendría', 'vendré', 'venía'],
        explanation: 'Venir բայի անկանոն հիմքը vendr- է, yo-ի հետ խոնարհումը՝ vendría:',
      },
    ],
  },
  {
    id: 4,
    title: 'Politeness Matcher (Քաղաքավարի դիմելաձևեր)',
    description: 'Քաղաքավարի խնդրանքների և ցանկությունների կիրառությունը',
    instructionArmenian: 'Ընտրիր համապատասխան քաղաքավարի արտահայտությունը տվյալ իրավիճակի համար։',
    questions: [
      {
        id: '4_1',
        contextSentence: 'Դուք ռեստորանում եք և ուզում եք քաղաքավարի սուրճ խնդրել։',
        questionTextArmenian: '«Ես սուրճ կցանկանայի, խնդրում եմ։»',
        correctAnswer: 'Querría un café, por favor.',
        options: [
          'Quiero un café.',
          'Querría un café, por favor.',
          'Quería un café, por favor.',
          'Dame café.',
        ],
        explanation: 'Querría-ն (Condicional Simple) քաղաքավարի է, մինչդեռ Quiero-ն չափազանց ուղղակի է, իսկ Quería-ն նշանակում է «ուզում էի» (անցյալ):',
      },
      {
        id: '4_2',
        contextSentence: 'Ուզում եք անցորդից քաղաքավարի հարցնել ժամը։',
        questionTextArmenian: '«Կկարողանայի՞ր ասել ինձ ժամը, խնդրում եմ։»',
        correctAnswer: '¿Podrías decirme la hora, por favor?',
        options: [
          '¿Me dices la hora?',
          '¿Podrías decirme la hora, por favor?',
          '¿Puedes decirme la hora?',
          'Dime la hora.',
        ],
        explanation: '¿Podrías decirme...? (կկարողանայի՞ր...) կառույցը իսպաներենում ամենաընդունված քաղաքավարի ձևերից է:',
      },
      {
        id: '4_3',
        contextSentence: 'Ցանկանում եք ռեստորանում սեղան ամրագրել։',
        questionTextArmenian: '«Ես կցանկանայի սեղան ամրագրել։»',
        correctAnswer: 'Me gustaría reservar una mesa.',
        options: [
          'Quiero reservar una mesa.',
          'Me gustaría reservar una mesa.',
          'Me gusto reservar una mesa.',
          'Reservaba una mesa.',
        ],
        explanation: 'Me gustaría-ն (ինձ դուր կգար / կցանկանայի) ամենաքաղաքավարի ձևն է սեփական ցանկությունն արտահայտելու համար։',
      },
    ],
  },
  {
    id: 5,
    title: 'Distinction Quest (Ժամանակների տարբերակում)',
    description: 'Condicional vs Imperfecto vs Futuro տարբերությունները',
    instructionArmenian: 'Ուշադիր կարդա հայերեն թարգմանությունները և ընտրիր ճիշտ քերականական ժամանակով տարբերակը։',
    questions: [
      {
        id: '5_1',
        contextSentence: 'Համեմատիր՝ «Ես պաեյա կուտեի։» (հիպոթետիկ) և «Ես պաեյա ուտում էի։» (անցյալ սովորույթ):',
        questionTextArmenian: 'Ինչպե՞ս կլինի «Ես պաեյա կուտեի»։',
        correctAnswer: 'Comería paella.',
        options: ['Comería paella.', 'Comía paella.', 'Comeré paella.', 'Habría comido paella.'],
        explanation: 'Comería-ն Condicional Simple է (կուտեի), իսկ Comía-ն Imperfecto անցյալ է (ուտում էի), Comeré-ն Futuro է (կուտեմ)։',
      },
      {
        id: '5_2',
        contextSentence: 'Համեմատիր՝ «Ես տուն կգնեմ։» (ապագա, վստահություն) և «Ես տուն կգնեի (եթե...)։» (պայմանական):',
        questionTextArmenian: 'Ինչպե՞ս կլինի «Ես տուն կգնեի»։',
        correctAnswer: 'Compraría una casa.',
        options: ['Compraré una casa.', 'Compraría una casa.', 'Compraba una casa.', 'Compro una casa.'],
        explanation: 'Compraría-ն Condicional է (կգնեի՝ պայմանի առկայությամբ), իսկ Compraré-ն Futuro Simple է (կգնեմ՝ ապագայում)։',
      },
      {
        id: '5_3',
        contextSentence: 'Համեմատիր՝ «Ես ուզում էի ճանապարհորդել» (Past Imperfecto) և «Ես կցանկանայի ճանապարհորդել» (Polite Condition):',
        questionTextArmenian: 'Ինչպե՞ս կլինի «Ես կցանկանայի ճանապարհորդել»։',
        correctAnswer: 'Querría viajar.',
        options: ['Quería viajar.', 'Querría viajar.', 'Quiero viajar.', 'Querré viajar.'],
        explanation: 'Querría-ն (կցանկանայի՝ կրկնակի r-ով) Condicional Simple է, իսկ Quería-ն (ուզում էի՝ մեկ r-ով) Pretérito Imperfecto անցյալն է։',
      },
      {
        id: '5_4',
        contextSentence: '«Ես տուն գնած կլինեի (սակայն չգնեցի)։» (Անցյալ չկատարված պայմանական)',
        questionTextArmenian: 'Ինչպե՞ս կլինի «Ես տուն գնած կլինեի»։',
        correctAnswer: 'Habría comprado una casa.',
        options: ['Compraría una casa.', 'Habría comprado una casa.', 'Habiendo comprado una casa.', 'Compraré una casa.'],
        explanation: 'Habría comprado-ն Condicional Perfecto է, որը ցույց է տալիս անցյալում չիրականացված հնարավորություն, իսկ Compraría-ն՝ ներկայում կամ ապագայում իրագործելին։',
      },
    ],
  },
  {
    id: 6,
    title: 'Dialogue Fill-in (Ինտերակտիվ երկխոսություն)',
    description: 'Լուսիայի և Կառլոսի երկխոսության վերականգնում',
    instructionArmenian: 'Տեղադրիր Condicional Simple-ով ճիշտ բայաձևերը երկխոսության դատարկ պատուհաններում։',
    questions: [], // Handled dynamically in custom UI
  },
];

// Dialogue Puzzle data structures
export interface DialoguePuzzleStep {
  index: number;
  speaker: string;
  armenian: string;
  beforeBlank: string;
  afterBlank: string;
  correctWord: string;
  clue: string;
}

export const dialoguePuzzleSteps: DialoguePuzzleStep[] = [
  {
    index: 0,
    speaker: 'Lucía',
    armenian: 'Կառլոս, ի՞նչ կանեիր (hacer), եթե ավելի շատ ազատ ժամանակ ունենայիր։',
    beforeBlank: 'Carlos, ¿qué ',
    afterBlank: ' si tuvieras más tiempo libre?',
    correctWord: 'harías',
    clue: 'hacer (yo haría / tú harías...)',
  },
  {
    index: 1,
    speaker: 'Carlos',
    armenian: 'Ավելի շատ կճանապարհորդեի (viajar)։ Նաև ավելի շատ գրքեր կկարդայի (leer)։ Իսկ դո՞ւ։',
    beforeBlank: '_______ más. También ', // we will have two fillables or we can do a single key word
    afterBlank: ' más libros. ¿Y tú?',
    correctWord: 'Viajaría / leería', // We will simplify this to two separate statements in the UI game to make it robust!
    clue: 'viajar / leer',
  },
];

// Let's model Game 6 as a drag-and-drop of the 8 main Condicional words from the dialogue!
export const dialogueGameWords = [
  { word: 'harías', original: 'Carlos, ¿qué [harías] si tuvieras más tiempo libre?' },
  { word: 'viajaría', original: '[Viajaría] más. También leería más libros. ¿Y tú?' },
  { word: 'leería', original: 'Viajaría más. También [leería] más libros. ¿Y tú?' },
  { word: 'estudiaría', original: 'Yo [estudiaría] más español y visitaría Madrid.' },
  { word: 'visitaría', original: 'Yo estudiaría más español y [visitaría] Madrid.' },
  { word: 'vivirías', original: '¿[Vivirías] en España?' },
  { word: 'me encantaría', original: 'Sí, [me encantaría] vivir cerca del mar.' },
  { word: 'aprenderíamos', original: 'Yo también. Pero primero [aprenderíamos] mejor el idioma.' },
];
