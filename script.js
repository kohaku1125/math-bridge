"use strict";

/* ========================================
   学習データ
======================================== */

const units = [
  {
    id: "expansion",
    number: "01",
    symbol: "(a+b)²",
    name: "式の計算と展開",
    summary: "文字式の計算と、かっこを外す方法を確認します。",

    connection: {
      title: "展開は二次関数の形を変えるために使う",
      description:
        "高校の二次関数では、式を展開したり平方完成したりして、グラフの特徴を読み取ります。中学校で学ぶ展開は、その式変形の土台になります。",
      points: [
        "二次関数の式を整理するときに使う",
        "平方完成の計算につながる",
        "グラフと式の関係を調べやすくする"
      ],
      middleFormula: "(x + 2)² = x² + 4x + 4",
      highFormula: "y = a(x − p)² + q"
    },

    lessons: [
      {
        title: "同類項をまとめよう",
        explanation:
          "文字の部分が同じ項を同類項といいます。同類項は、前の数である係数を足したり引いたりしてまとめます。",
        formula: "3x + 2x = 5x",
        step: "文字が同じかを確認してから、係数だけを計算します。"
      },
      {
        title: "分配法則でかっこを外そう",
        explanation:
          "かっこの外の数や文字を、かっこの中のすべての項にかけます。片方だけにかけないように注意します。",
        formula: "3(x + 2) = 3x + 6",
        step: "3×x と 3×2 の2つに分けて考えます。"
      },
      {
        title: "乗法公式を使って展開しよう",
        explanation:
          "同じ形の展開は乗法公式を使うと素早く計算できます。式だけでなく、正方形の面積として考えることもできます。",
        formula: "(a + b)² = a² + 2ab + b²",
        step: "(x + 3)² = x² + 6x + 9 となります。"
      }
    ],

    questions: [
      {
        text: "3x + 5x を計算したものはどれ？",
        choices: ["8x", "8x²", "15x", "2x"],
        answer: 0,
        explanation: "文字の部分が同じなので、係数の3と5を足します。",
        reviewPage: 0
      },
      {
        text: "2(x + 4) を展開したものはどれ？",
        choices: ["2x + 4", "2x + 8", "x + 8", "2x + 6"],
        answer: 1,
        explanation: "2をxと4の両方にかけるので、2x＋8です。",
        reviewPage: 1
      },
      {
        text: "(x + 3)² を展開したものはどれ？",
        choices: [
          "x² + 9",
          "x² + 3x + 9",
          "x² + 6x + 9",
          "x² + 6"
        ],
        answer: 2,
        explanation: "(a＋b)²＝a²＋2ab＋b²を使います。",
        reviewPage: 2
      }
    ]
  },

  {
    id: "factorization",
    number: "02",
    symbol: "x²→()()",
    name: "因数分解",
    summary: "展開された式を、積の形に戻す方法を確認します。",

    connection: {
      title: "因数分解はx軸との交点を求めるときに使う",
      description:
        "二次関数とx軸との交点では、y＝0として二次方程式を解きます。式を因数分解できると、交点のx座標を求められます。",
      points: [
        "二次方程式の解を求める",
        "グラフとx軸との交点を求める",
        "二次関数の正負を調べる"
      ],
      middleFormula: "x² − 5x + 6 = (x − 2)(x − 3)",
      highFormula: "y = 0 → x = 2, 3"
    },

    lessons: [
      {
        title: "共通因数でくくろう",
        explanation:
          "すべての項に共通して含まれる数や文字を共通因数といいます。共通因数をかっこの外へ出します。",
        formula: "3x² − 6x = 3x(x − 2)",
        step: "3x²と−6xの両方に含まれる3xでくくります。"
      },
      {
        title: "和と積から2つの数を探そう",
        explanation:
          "x²＋(和)x＋(積)の形では、足して中央の数、かけて最後の数になる2つの数を探します。",
        formula: "x² + 5x + 6 = (x + 2)(x + 3)",
        step: "2＋3＝5、2×3＝6になることを確認します。"
      },
      {
        title: "公式を使って因数分解しよう",
        explanation:
          "平方の差は、和と差の積に因数分解できます。展開すると元の式になることも確認しましょう。",
        formula: "a² − b² = (a + b)(a − b)",
        step: "x²−9はx²−3²なので、(x＋3)(x−3)です。"
      }
    ],

    questions: [
      {
        text: "3x² − 27 を因数分解したものはどれ？",
        choices: [
          "3(x − 3)(x + 3)",
          "3(x − 9)(x + 3)",
          "(3x − 3)(x + 3)",
          "3(x − 3)²"
        ],
        answer: 0,
        explanation:
          "まず3でくくり、x²−9を平方の差として因数分解します。",
        reviewPage: 2
      },
      {
        text: "x² − 5x + 6 を因数分解したものはどれ？",
        choices: [
          "(x − 1)(x − 6)",
          "(x + 2)(x + 3)",
          "(x − 2)(x − 3)",
          "(x + 2)(x − 3)"
        ],
        answer: 2,
        explanation:
          "足して−5、かけて6になる−2と−3を使います。",
        reviewPage: 1
      },
      {
        text: "2x² + 7x + 3 を因数分解したものはどれ？",
        choices: [
          "(2x + 1)(x + 3)",
          "(2x + 3)(x + 1)",
          "(2x − 1)(x − 3)",
          "(x + 1)(x + 3)"
        ],
        answer: 0,
        explanation:
          "展開すると2x²＋6x＋x＋3＝2x²＋7x＋3になります。",
        reviewPage: 1
      }
    ]
  },

  {
    id: "square-root",
    number: "03",
    symbol: "√a",
    name: "平方根",
    summary: "根号の意味と、平方根の計算方法を確認します。",

    connection: {
      title: "平方根は二次方程式の解に現れる",
      description:
        "二次方程式を解くと、答えに√が含まれることがあります。二次関数とx軸との交点も、平方根を使って表す場合があります。",
      points: [
        "二次方程式の解を正確に表す",
        "解の公式を使うときに必要になる",
        "グラフとx軸との交点を表す"
      ],
      middleFormula: "x² = 5 → x = ±√5",
      highFormula: "x = (−b ± √(b²−4ac)) / 2a"
    },

    lessons: [
      {
        title: "平方根の意味を確認しよう",
        explanation:
          "2乗するとaになる数をaの平方根といいます。正の数aには、正と負の2つの平方根があります。",
        formula: "x² = 9 → x = ±3",
        step: "3²も(−3)²も9になるため、答えは±3です。"
      },
      {
        title: "根号を簡単にしよう",
        explanation:
          "根号の中に平方数が含まれているときは、その平方数を根号の外に出せます。",
        formula: "√12 = √(4×3) = 2√3",
        step: "12を4×3に分け、√4＝2を根号の外へ出します。"
      },
      {
        title: "平方根の大小を比べよう",
        explanation:
          "正の平方根では、根号の中の数が大きいほど値も大きくなります。数直線上の位置でも確認できます。",
        formula: "√2 < √3 < 2",
        step: "2＜3＜4なので、√2＜√3＜√4となります。"
      }
    ],

    questions: [
      {
        text: "49の平方根はどれ？",
        choices: ["7", "−7", "±7", "√7"],
        answer: 2,
        explanation: "7²と(−7)²は、どちらも49になります。",
        reviewPage: 0
      },
      {
        text: "√20を簡単にしたものはどれ？",
        choices: ["2√5", "4√5", "10√2", "5√2"],
        answer: 0,
        explanation: "√20＝√(4×5)＝2√5です。",
        reviewPage: 1
      },
      {
        text: "最も大きい数はどれ？",
        choices: ["√2", "√3", "1", "√4"],
        answer: 3,
        explanation: "√4＝2で、ほかの数より大きくなります。",
        reviewPage: 2
      }
    ]
  },

  {
    id: "quadratic-equation",
    number: "04",
    symbol: "x²=□",
    name: "二次方程式",
    summary: "二次方程式の意味と、基本的な解き方を確認します。",

    connection: {
      title: "二次方程式の解はグラフの交点を表す",
      description:
        "二次関数y＝ax²＋bx＋cでy＝0とすると、二次方程式になります。その解が、放物線とx軸との交点のx座標です。",
      points: [
        "放物線とx軸との交点を求める",
        "二次関数が0になる場所を調べる",
        "文章問題で条件を満たす値を求める"
      ],
      middleFormula: "x² − 4 = 0 → x = ±2",
      highFormula: "y = x² − 4 のx切片は −2, 2"
    },

    lessons: [
      {
        title: "二次方程式とは何だろう",
        explanation:
          "移項して整理したときにax²＋bx＋c＝0の形になる方程式を二次方程式といいます。",
        formula: "ax² + bx + c = 0　(a ≠ 0)",
        step: "x²の項を含み、最高次数が2になっていることを確認します。"
      },
      {
        title: "平方根を使って解こう",
        explanation:
          "x²＝数の形になったら、正と負の2つの平方根を考えます。±を忘れないようにします。",
        formula: "x² = 16 → x = ±4",
        step: "4²と(−4)²が、どちらも16になることを確認します。"
      },
      {
        title: "因数分解して解こう",
        explanation:
          "積が0なら、少なくとも一方が0です。因数分解した後、それぞれのかっこを0として解きます。",
        formula: "(x − 2)(x + 3) = 0",
        step: "x−2＝0またはx＋3＝0なので、x＝2、−3です。"
      }
    ],

    questions: [
      {
        text: "x² = 25 の解はどれ？",
        choices: ["x = 5", "x = −5", "x = ±5", "x = 25"],
        answer: 2,
        explanation: "5²と(−5)²は、どちらも25になります。",
        reviewPage: 1
      },
      {
        text: "x² − 9 = 0 の解はどれ？",
        choices: ["x = 9", "x = ±3", "x = 3", "x = −9"],
        answer: 1,
        explanation: "x²＝9に直すと、x＝±3です。",
        reviewPage: 1
      },
      {
        text: "(x − 1)(x + 4) = 0 の解はどれ？",
        choices: [
          "x = 1, 4",
          "x = −1, 4",
          "x = 1, −4",
          "x = −1, −4"
        ],
        answer: 2,
        explanation: "x−1＝0またはx＋4＝0として解きます。",
        reviewPage: 2
      }
    ]
  },

  {
    id: "coordinates",
    number: "05",
    symbol: "(x,y)",
    name: "座標とグラフ",
    summary: "座標の読み方と、グラフの基本を確認します。",

    connection: {
      title: "座標は二次関数のグラフを読むために必要",
      description:
        "二次関数では、頂点、軸、x軸やy軸との交点などを座標で表します。座標を正しく読めることがグラフ学習の基本です。",
      points: [
        "放物線上の点を座標で表す",
        "頂点の位置を読み取る",
        "x軸・y軸との交点を調べる"
      ],
      middleFormula: "点A(2, 3)",
      highFormula: "頂点 (p, q)、軸 x = p"
    },

    lessons: [
      {
        title: "座標の読み方を確認しよう",
        explanation:
          "座標は横方向のx座標、縦方向のy座標の順に書きます。点(x, y)の順番を入れ替えないようにします。",
        formula: "A(3, 2) → 右へ3、上へ2",
        step: "原点から、先に横へ移動し、その後に縦へ移動します。"
      },
      {
        title: "象限を確認しよう",
        explanation:
          "x軸とy軸で分けられた4つの領域を象限といいます。xとyの正負から象限を判断できます。",
        formula: "第1象限：(＋, ＋)",
        step: "第2象限は(−,＋)、第3象限は(−,−)、第4象限は(＋,−)です。"
      },
      {
        title: "グラフから変化を読もう",
        explanation:
          "グラフでは、xが変化したときにyがどのように変化するかを読み取ります。点の位置だけでなく全体の形も見ます。",
        formula: "xが増えると、yはどう変わる？",
        step: "右へ進んだとき、グラフが上がるか下がるかを確認します。"
      }
    ],

    questions: [
      {
        text: "点A(3, −2)の説明として正しいものはどれ？",
        choices: [
          "右へ3、上へ2",
          "左へ3、下へ2",
          "右へ3、下へ2",
          "左へ2、上へ3"
        ],
        answer: 2,
        explanation: "x座標が3、y座標が−2です。",
        reviewPage: 0
      },
      {
        text: "点(−2, 4)はどの象限にある？",
        choices: ["第1象限", "第2象限", "第3象限", "第4象限"],
        answer: 1,
        explanation: "xが負、yが正なので第2象限です。",
        reviewPage: 1
      },
      {
        text: "y = 2x のグラフが通る点はどれ？",
        choices: ["(1, 1)", "(1, 2)", "(2, 1)", "(2, 2)"],
        answer: 1,
        explanation: "x＝1を代入するとy＝2になります。",
        reviewPage: 2
      }
    ]
  },

  {
    id: "quadratic-middle",
    number: "06",
    symbol: "y=ax²",
    name: "関数 y=ax²",
    summary: "中学校で学ぶ放物線の特徴を確認します。",

    connection: {
      title: "y=ax²は高校の二次関数の出発点",
      description:
        "中学校のy＝ax²に平行移動や式変形を加えると、高校で学ぶ二次関数の形になります。放物線の基本的な特徴を確認しておきましょう。",
      points: [
        "放物線の基本の形を理解する",
        "aの正負と開く向きを判断する",
        "高校の平方完成や平行移動につながる"
      ],
      middleFormula: "y = ax²",
      highFormula: "y = a(x − p)² + q"
    },

    lessons: [
      {
        title: "y=ax²のグラフを見よう",
        explanation:
          "y＝ax²のグラフは放物線になります。原点を通り、y軸について左右対称です。",
        formula: "y = ax²",
        step: "xと−xを代入すると、yの値が同じになります。"
      },
      {
        title: "aの正負と開く向き",
        explanation:
          "aが正のときは上向き、aが負のときは下向きに開きます。aの符号に注目しましょう。",
        formula: "a > 0：上向き　a < 0：下向き",
        step: "aを変えて、グラフの開く向きの変化を確認します。"
      },
      {
        title: "aの大きさとグラフの広がり",
        explanation:
          "|a|が大きいほどグラフは細くなり、|a|が小さいほどグラフは広くなります。",
        formula: "|a| 大 → 細い　|a| 小 → 広い",
        step: "y＝x²とy＝2x²、y＝0.5x²を比べてみましょう。"
      }
    ],

    questions: [
      {
        text: "y = 2x²で、x = 3のときのyは？",
        choices: ["6", "9", "12", "18"],
        answer: 3,
        explanation: "y＝2×3²＝2×9＝18です。",
        reviewPage: 0
      },
      {
        text: "y = −3x²のグラフはどちら向きに開く？",
        choices: ["上向き", "下向き", "右向き", "左向き"],
        answer: 1,
        explanation: "aが負なので、下向きに開きます。",
        reviewPage: 1
      },
      {
        text: "最も細い放物線になる式はどれ？",
        choices: ["y = 0.5x²", "y = x²", "y = 3x²", "y = 0.2x²"],
        answer: 2,
        explanation: "|a|が最も大きいy＝3x²が最も細くなります。",
        reviewPage: 2
      }
    ]
  }
];


/* ========================================
   解説の詳しい内容（左側パネル）
   keywords：説明文の中で強調する言葉
   steps   ：解き方の手順（①②③）
   example ：途中式つきの例題
   mistake ：よくある間違い
======================================== */

const lessonDetails = {
  expansion: [
    {
      keywords: ["同類項", "係数"],
      steps: [
        "文字の部分が同じ項を探す",
        "係数（前の数）だけを足し引きする",
        "文字はそのまま後ろにつける"
      ],
      example: {
        problem: "4x − 2 + 3x + 5",
        lines: [
          "= 4x + 3x − 2 + 5",
          "= (4 + 3)x + (−2 + 5)",
          "= 7x + 3"
        ]
      },
      mistake: {
        wrong: "3x + 2x = 5x²",
        right: "3x + 2x = 5x",
        note: "足すのは係数だけ。文字の次数は変わりません。"
      }
    },
    {
      keywords: ["すべての項", "片方だけ"],
      steps: [
        "かっこの外の数を確認する",
        "かっこの中の1つ目の項にかける",
        "2つ目の項にもかけて、符号に注意して並べる"
      ],
      example: {
        problem: "−2(x − 3)",
        lines: [
          "= (−2)×x + (−2)×(−3)",
          "= −2x + 6"
        ]
      },
      mistake: {
        wrong: "3(x + 2) = 3x + 2",
        right: "3(x + 2) = 3x + 6",
        note: "2にも3をかけるのを忘れないようにします。"
      }
    },
    {
      keywords: ["乗法公式", "正方形の面積"],
      steps: [
        "(a + b)² の a と b を見つける",
        "a²、2ab、b² をそれぞれ計算する",
        "3つを＋でつなぐ"
      ],
      example: {
        problem: "(x + 5)²",
        lines: [
          "= x² + 2×x×5 + 5²",
          "= x² + 10x + 25"
        ]
      },
      mistake: {
        wrong: "(x + 3)² = x² + 9",
        right: "(x + 3)² = x² + 6x + 9",
        note: "真ん中の 2ab を忘れないようにします。"
      }
    }
  ],

  factorization: [
    {
      keywords: ["共通因数"],
      steps: [
        "各項の数と文字を分解する",
        "すべての項に共通するものを見つける",
        "共通因数をかっこの外に出し、残りをかっこの中に書く"
      ],
      example: {
        problem: "4x² + 8x",
        lines: [
          "= 4x × x + 4x × 2",
          "= 4x(x + 2)"
        ]
      },
      mistake: {
        wrong: "3x² − 6x = 3(x² − 2x)",
        right: "3x² − 6x = 3x(x − 2)",
        note: "xも共通なので、くくり残しに注意します。"
      }
    },
    {
      keywords: ["足して中央の数", "かけて最後の数"],
      steps: [
        "かけて最後の数になる組を書き出す",
        "その中から、足して中央の数になる組を選ぶ",
        "(x＋□)(x＋□) の形に書く"
      ],
      example: {
        problem: "x² + 7x + 12",
        lines: [
          "積が12：1と12、2と6、3と4",
          "和が7になるのは 3と4",
          "= (x + 3)(x + 4)"
        ]
      },
      mistake: {
        wrong: "x² − 5x + 6 = (x + 2)(x + 3)",
        right: "x² − 5x + 6 = (x − 2)(x − 3)",
        note: "中央が −5 なので、2つの数は両方とも負になります。"
      }
    },
    {
      keywords: ["平方の差", "和と差の積"],
      steps: [
        "□² − △² の形か確かめる",
        "□ と △ を見つける",
        "(□ + △)(□ − △) と書く"
      ],
      example: {
        problem: "x² − 25",
        lines: [
          "= x² − 5²",
          "= (x + 5)(x − 5)"
        ]
      },
      mistake: {
        wrong: "x² − 9 = (x − 3)²",
        right: "x² − 9 = (x + 3)(x − 3)",
        note: "(x − 3)² を展開すると x² − 6x + 9 になります。"
      }
    }
  ],

  "square-root": [
    {
      keywords: ["平方根", "正と負の2つ"],
      steps: [
        "2乗してその数になる数を考える",
        "正の数を見つける",
        "負の数も忘れずに ± をつける"
      ],
      example: {
        problem: "36の平方根",
        lines: [
          "6² = 36、(−6)² = 36",
          "36の平方根は ±6"
        ]
      },
      mistake: {
        wrong: "9の平方根は 3",
        right: "9の平方根は ±3",
        note: "「9の平方根」は ±3、「√9」は 3 です。"
      }
    },
    {
      keywords: ["平方数", "根号の外"],
      steps: [
        "根号の中の数を、かけ算に分ける",
        "4、9、16、25 などの平方数を見つける",
        "平方数の平方根を根号の外に出す"
      ],
      example: {
        problem: "√50",
        lines: [
          "= √(25 × 2)",
          "= √25 × √2",
          "= 5√2"
        ]
      },
      mistake: {
        wrong: "√12 = 4√3",
        right: "√12 = 2√3",
        note: "外に出るのは 4 ではなく √4 = 2 です。"
      }
    },
    {
      keywords: ["根号の中の数が大きいほど", "数直線"],
      steps: [
        "すべての数を √ の形にそろえる",
        "根号の中の数を比べる",
        "大きい順・小さい順に並べる"
      ],
      example: {
        problem: "3 と √10 の大小",
        lines: [
          "3 = √9",
          "9 < 10 なので √9 < √10",
          "3 < √10"
        ]
      },
      mistake: {
        wrong: "√5 > 3",
        right: "√5 < 3",
        note: "3 = √9 なので、√5 の方が小さくなります。"
      }
    }
  ],

  "quadratic-equation": [
    {
      keywords: ["ax²＋bx＋c＝0", "二次方程式"],
      steps: [
        "すべての項を左辺に移項する",
        "同類項をまとめて整理する",
        "最も高い次数が2なら二次方程式"
      ],
      example: {
        problem: "x² = 3x + 4",
        lines: [
          "x² − 3x − 4 = 0",
          "最高次数が2なので二次方程式"
        ]
      },
      mistake: {
        wrong: "x(x + 1) = x² は二次方程式",
        right: "整理すると x = 0 で一次方程式",
        note: "x² が消えることがあるので、整理してから次数を確かめます。"
      }
    },
    {
      keywords: ["x²＝数", "±"],
      steps: [
        "x² = 数 の形に変形する",
        "右辺の平方根を考える",
        "± をつけて2つの解を書く"
      ],
      example: {
        problem: "2x² = 18",
        lines: [
          "x² = 9",
          "x = ±3"
        ]
      },
      mistake: {
        wrong: "x² = 16 → x = 4",
        right: "x² = 16 → x = ±4",
        note: "(−4)² も16になります。"
      }
    },
    {
      keywords: ["積が0", "それぞれのかっこを0"],
      steps: [
        "右辺を0にする",
        "左辺を因数分解する",
        "それぞれのかっこを0として解く"
      ],
      example: {
        problem: "x² + x − 6 = 0",
        lines: [
          "(x + 3)(x − 2) = 0",
          "x + 3 = 0 または x − 2 = 0",
          "x = −3, 2"
        ]
      },
      mistake: {
        wrong: "(x − 2)(x + 3) = 0 → x = −2, 3",
        right: "(x − 2)(x + 3) = 0 → x = 2, −3",
        note: "かっこの中の符号と、解の符号は逆になります。"
      }
    }
  ],

  coordinates: [
    {
      keywords: ["x座標", "y座標", "順番"],
      steps: [
        "原点からスタートする",
        "x座標の分だけ左右に動く",
        "y座標の分だけ上下に動く"
      ],
      example: {
        problem: "点B(−3, 1)",
        lines: [
          "x = −3 → 左へ3",
          "y = 1 → 上へ1"
        ]
      },
      mistake: {
        wrong: "A(2, 5)：上へ2、右へ5",
        right: "A(2, 5)：右へ2、上へ5",
        note: "横（x）が先、縦（y）が後です。"
      }
    },
    {
      keywords: ["象限", "正負"],
      steps: [
        "x座標の正負を見る",
        "y座標の正負を見る",
        "組み合わせで象限を決める"
      ],
      example: {
        problem: "点(3, −4)",
        lines: [
          "x：正、y：負",
          "(＋, −) なので第4象限"
        ]
      },
      mistake: {
        wrong: "点(0, 3)は第1象限",
        right: "点(0, 3)は y軸上の点",
        note: "軸の上にある点は、どの象限にも入りません。"
      }
    },
    {
      keywords: ["xが変化したとき", "全体の形"],
      steps: [
        "xを1ずつ増やす",
        "そのときのyの増減を読む",
        "右上がりか右下がりかを判断する"
      ],
      example: {
        problem: "y = −x",
        lines: [
          "x = 0 → y = 0",
          "x = 1 → y = −1",
          "xが増えるとyが減る → 右下がり"
        ]
      },
      mistake: {
        wrong: "y = −2x は右上がり",
        right: "y = −2x は右下がり",
        note: "xの係数が負なら右下がりになります。"
      }
    }
  ],

  "quadratic-middle": [
    {
      keywords: ["放物線", "原点", "左右対称"],
      steps: [
        "xにいくつかの値を代入する",
        "表をつくってyを求める",
        "点をとって、なめらかな曲線で結ぶ"
      ],
      example: {
        problem: "y = x² の表",
        lines: [
          "x：−2, −1, 0, 1, 2",
          "y：4, 1, 0, 1, 4",
          "y軸について左右対称になる"
        ]
      },
      mistake: {
        wrong: "点と点を直線で結ぶ",
        right: "点をなめらかな曲線で結ぶ",
        note: "放物線は折れ線ではありません。"
      }
    },
    {
      keywords: ["上向き", "下向き", "aの符号"],
      steps: [
        "式からaの値を読む",
        "aの符号を確かめる",
        "正なら上向き、負なら下向き"
      ],
      example: {
        problem: "y = −2x²",
        lines: [
          "a = −2",
          "a < 0 なので下向き"
        ]
      },
      mistake: {
        wrong: "y = −x² は上向き",
        right: "y = −x² は下向き",
        note: "y = −x² は a = −1 と考えます。"
      }
    },
    {
      keywords: ["細く", "広く"],
      steps: [
        "それぞれの式のaを読む",
        "符号をとった |a| を比べる",
        "|a| が大きいほど細い"
      ],
      example: {
        problem: "y = 3x² と y = −4x²",
        lines: [
          "|3| = 3、|−4| = 4",
          "y = −4x² の方が細い"
        ]
      },
      mistake: {
        wrong: "y = −5x² は y = x² より広い",
        right: "y = −5x² の方が細い",
        note: "広さは符号ではなく |a| で決まります。"
      }
    }
  ]
};


/* ========================================
   アプリの状態
======================================== */

const appState = {
  currentScreen: "homeScreen",
  currentUnitId: null,
  mode: null,

  lessonPage: 0,
  demoStep: 0,
  lessonTab: "steps",

  questionIndex: 0,
  selectedChoice: null,
  answers: [],
  answerLocked: false,

  transitionLocked: false
};


/* ========================================
   DOM取得
======================================== */

const screens = document.querySelectorAll(".screen");

const homeScreen = document.getElementById("homeScreen");
const unitScreen = document.getElementById("unitScreen");
const studyScreen = document.getElementById("studyScreen");

const unitList = document.getElementById("unitList");
const studyContent = document.getElementById("studyContent");

const studyModeLabel = document.getElementById("studyModeLabel");
const studyTitle = document.getElementById("studyTitle");

const backHomeBtn = document.getElementById("backHomeBtn");
const backUnitsBtn = document.getElementById("backUnitsBtn");
const studyHomeBtn = document.getElementById("studyHomeBtn");
const logoHome = document.getElementById("logoHome");

const preparingModal = document.getElementById("preparingModal");
const modalText = document.getElementById("modalText");
const closeModalBtn = document.getElementById("closeModalBtn");


/* ========================================
   基本関数
======================================== */

function getUnit(unitId = appState.currentUnitId) {
  return units.find((unit) => unit.id === unitId);
}


function showScreen(screenId) {
  if (appState.transitionLocked) {
    return;
  }

  appState.transitionLocked = true;

  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === screenId);
  });

  appState.currentScreen = screenId;

  window.setTimeout(() => {
    appState.transitionLocked = false;
  }, 300);
}


function goHome() {
  closePreparingModal();

  appState.currentUnitId = null;
  appState.mode = null;

  showScreen("homeScreen");
}


function goToUnits() {
  renderUnits();
  renderProgressSummary();
  showScreen("unitScreen");
}


function setStudyHeader(modeLabel, title) {
  studyModeLabel.textContent = modeLabel;
  studyTitle.textContent = title;
}


/* ========================================
   理解度の記録（このブラウザにだけ保存）
======================================== */

const PROGRESS_KEY = "mathBridgeProgress";


function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
  } catch (error) {
    return {};
  }
}


function recordScore(unitId, score) {
  const progress = loadProgress();

  if (progress[unitId] === undefined || score > progress[unitId]) {
    progress[unitId] = score;
  }

  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (error) {
    /* 保存できない環境では何もしない */
  }
}


function getUnitStatus(unit, progress) {
  const best = progress[unit.id];
  const total = unit.questions.length;

  if (best === undefined) {
    return { id: "none", label: "未学習", best: null, total };
  }

  if (best === total) {
    return { id: "ok", label: "理解OK", best, total };
  }

  return { id: "review", label: "要復習", best, total };
}


function renderProgressSummary() {
  const box = document.querySelector("#unitScreen .heading-count");

  if (!box) {
    return;
  }

  const progress = loadProgress();
  let correct = 0;
  let total = 0;

  units.forEach((unit) => {
    correct += progress[unit.id] || 0;
    total += unit.questions.length;
  });

  const rate = Math.round((correct / total) * 100);

  box.classList.add("progress-summary");
  box.setAttribute("aria-label", `理解度 ${rate}%`);
  box.innerHTML = `
    <span class="progress-label">理解度</span>
    <span class="progress-ring" style="--rate: ${rate}">
      <span>${rate}%</span>
    </span>
  `;
}


/* ========================================
   6単元一覧
======================================== */

function renderUnits() {
  const progress = loadProgress();

  unitList.innerHTML = units.map((unit) => {
    const status = getUnitStatus(unit, progress);

    return `
      <article
        class="unit-card"
        data-number="${unit.number}"
      >
        <div class="unit-top">
          <span class="unit-symbol">
            ${unit.symbol}
          </span>

          <h3 class="unit-name">
            ${unit.name}
          </h3>

          <span class="unit-status ${status.id}">
            ${status.label}
            ${status.best !== null
              ? `<span class="unit-score">${status.best}/${status.total}</span>`
              : ""}
          </span>
        </div>

        <p class="unit-summary">
          ${unit.summary}
        </p>

        <div class="unit-actions">
          <button
            class="unit-action connection-button"
            type="button"
            data-unit="${unit.id}"
            data-mode="connection"
          >
            つながり
          </button>

          <button
            class="unit-action lesson-button"
            type="button"
            data-unit="${unit.id}"
            data-mode="lesson"
          >
            解説
          </button>

          <button
            class="unit-action quiz-button"
            type="button"
            data-unit="${unit.id}"
            data-mode="quiz"
          >
            問題
          </button>
        </div>
      </article>
    `;
  }).join("");
}


/* ========================================
   学習画面を開く
======================================== */

function openStudy(unitId, mode) {
  const unit = getUnit(unitId);

  if (!unit) {
    return;
  }

  appState.currentUnitId = unitId;
  appState.mode = mode;
  appState.lessonPage = 0;
  appState.demoStep = 0;

  showScreen("studyScreen");

  if (mode === "connection") {
    renderConnection();
  }

  if (mode === "lesson") {
    renderLesson();
  }

  if (mode === "quiz") {
    startQuiz();
  }
}


/* ========================================
   つながり画面
======================================== */

function renderConnection() {
  const unit = getUnit();

  if (!unit) {
    return;
  }

  const connection = unit.connection;

  appState.mode = "connection";

  setStudyHeader("高校数学とのつながり", unit.name);

  studyContent.innerHTML = `
    <div class="connection-layout">

      <section class="connection-text">
        <p class="connection-kicker">
          WHY DO WE LEARN THIS?
        </p>

        <h3>
          ${connection.title}
        </h3>

        <p class="connection-description">
          ${connection.description}
        </p>

        <ul class="connection-points">
          ${connection.points.map((point) => {
            return `<li>${point}</li>`;
          }).join("")}
        </ul>

        <div class="connection-actions">
          <button
            class="primary-button"
            type="button"
            data-action="open-lesson"
          >
            解説を見る
          </button>

          <button
            class="secondary-button"
            type="button"
            data-action="start-quiz"
          >
            問題に挑戦
          </button>
        </div>
      </section>

      <section class="connection-visual">
        <div class="bridge-diagram">

          <div class="bridge-side middle-side">
            <span class="bridge-level">
              中学校数学
            </span>

            <span class="bridge-formula">
              ${connection.middleFormula}
            </span>
          </div>

          <div class="bridge-arrow">
            <span>高校数学へ</span>
          </div>

          <div class="bridge-side high-side">
            <span class="bridge-level">
              高校・二次関数
            </span>

            <span class="bridge-formula">
              ${connection.highFormula}
            </span>
          </div>

        </div>
      </section>

    </div>
  `;
}


/* ========================================
   解説画面
======================================== */

function renderLesson() {
  const unit = getUnit();

  if (!unit) {
    return;
  }

  const page = unit.lessons[appState.lessonPage];
  const pageNumber = appState.lessonPage + 1;
  const pageTotal = unit.lessons.length;
  const detail = getLessonDetail(unit.id, appState.lessonPage);

  appState.mode = "lesson";

  setStudyHeader("解説", unit.name);

  studyContent.innerHTML = `
    <div class="lesson-layout">

      <div class="lesson-main">

        <section class="lesson-panel">
          <div class="lesson-progress">
            ${unit.lessons.map((lesson, index) => {
              return `
                <span
                  class="progress-dot
                  ${index === appState.lessonPage ? "active" : ""}"
                ></span>
              `;
            }).join("")}
          </div>

          <p class="lesson-page-label">
            LESSON ${pageNumber}
          </p>

          <h3>
            ${page.title}
          </h3>

          <p class="lesson-explanation">
            ${highlightKeywords(page.explanation, detail ? detail.keywords : [])}
          </p>

          <div class="formula-box">
            ${page.formula}
          </div>

          ${detail ? createLessonTabs(detail) : `
          <div class="step-box">
            ポイント：${page.step}
          </div>`}
        </section>

        <section class="visual-panel">
          <div class="visual-title">
            <span>操作できる図</span>
            <span>ボタンを押して変化を確認</span>
          </div>

          <div
            id="mathVisual"
            class="math-visual demo-animate"
          >
            ${createVisual(
              unit.id,
              appState.lessonPage,
              appState.demoStep
            )}
          </div>

          <button
            class="visual-control"
            type="button"
            data-action="move-visual"
          >
            図を動かす・変化させる
          </button>
        </section>

      </div>

      <div class="lesson-navigation">
        <button
          class="secondary-button"
          type="button"
          data-action="previous-lesson"
          ${appState.lessonPage === 0 ? "disabled" : ""}
        >
          ← 戻る
        </button>

        <span class="nav-center">
          ${pageNumber} / ${pageTotal}
        </span>

        <div class="nav-right">
          <button
            class="secondary-button"
            type="button"
            data-action="start-quiz"
          >
            問題へ
          </button>

          <button
            class="primary-button"
            type="button"
            data-action="next-lesson"
            ${appState.lessonPage === pageTotal - 1 ? "disabled" : ""}
          >
            次へ →
          </button>
        </div>
      </div>

    </div>
  `;
}


function moveLesson(direction) {
  const unit = getUnit();

  if (!unit) {
    return;
  }

  const nextPage = appState.lessonPage + direction;

  if (
    nextPage < 0 ||
    nextPage >= unit.lessons.length
  ) {
    return;
  }

  appState.lessonPage = nextPage;
  appState.demoStep = 0;

  renderLesson();
}


function moveVisual() {
  appState.demoStep = (appState.demoStep + 1) % 3;

  const visual = document.getElementById("mathVisual");

  if (!visual) {
    return;
  }

  visual.classList.remove("demo-animate");

  void visual.offsetWidth;

  visual.innerHTML = createVisual(
    appState.currentUnitId,
    appState.lessonPage,
    appState.demoStep
  );

  visual.classList.add("demo-animate");
}


/* ========================================
   解説の左側パネル（強調・手順・例題・間違い）
======================================== */

const lessonTabs = [
  { id: "steps", label: "手順" },
  { id: "example", label: "例題" },
  { id: "mistake", label: "よくある間違い" }
];


function getLessonDetail(unitId, pageIndex) {
  const details = lessonDetails[unitId] || [];
  return details[pageIndex] || null;
}


function highlightKeywords(text, keywords = []) {
  return keywords.reduce((result, keyword) => {
    return result.replace(
      keyword,
      `<strong class="keyword">${keyword}</strong>`
    );
  }, text);
}


function createLessonTabs(detail) {
  if (!detail) {
    return "";
  }

  return `
    <div class="lesson-tabs" role="tablist" aria-label="解説の内容">
      ${lessonTabs.map((tab) => {
        const isActive = tab.id === appState.lessonTab;

        return `
          <button
            class="lesson-tab ${tab.id}-tab ${isActive ? "active" : ""}"
            type="button"
            role="tab"
            aria-selected="${isActive}"
            data-action="lesson-tab"
            data-tab="${tab.id}"
          >
            ${tab.label}
          </button>
        `;
      }).join("")}
    </div>

    <div id="lessonTabPanel" class="lesson-tab-panel" role="tabpanel">
      ${createLessonTabContent(detail, appState.lessonTab)}
    </div>
  `;
}


function createLessonTabContent(detail, tabId) {
  if (tabId === "example") {
    return `
      <p class="example-problem">
        <span>例題</span>
        ${detail.example.problem}
      </p>

      <div class="example-lines">
        ${detail.example.lines.map((line) => {
          return `<span>${line}</span>`;
        }).join("")}
      </div>
    `;
  }

  if (tabId === "mistake") {
    return `
      <div class="mistake-row wrong">
        <span class="mistake-mark">×</span>
        <span class="mistake-text">${detail.mistake.wrong}</span>
      </div>

      <div class="mistake-row right">
        <span class="mistake-mark">○</span>
        <span>${detail.mistake.right}</span>
      </div>

      <p class="mistake-note">
        ${detail.mistake.note}
      </p>
    `;
  }

  return `
    <ol class="tab-steps">
      ${detail.steps.map((step) => {
        return `<li>${step}</li>`;
      }).join("")}
    </ol>
  `;
}


function switchLessonTab(tabId) {
  const unit = getUnit();

  if (!unit) {
    return;
  }

  const detail = getLessonDetail(unit.id, appState.lessonPage);
  const panel = document.getElementById("lessonTabPanel");

  if (!detail || !panel) {
    return;
  }

  appState.lessonTab = tabId;

  document.querySelectorAll(".lesson-tab").forEach((button) => {
    const isActive = button.dataset.tab === tabId;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  panel.innerHTML = createLessonTabContent(detail, tabId);

  panel.classList.remove("tab-animate");
  void panel.offsetWidth;
  panel.classList.add("tab-animate");
}


/* ========================================
   図・グラフ
======================================== */

function createVisual(unitId, lessonPage, step) {
  switch (unitId) {
    case "expansion":
      return createExpansionVisual(lessonPage, step);

    case "factorization":
      return createFactorizationVisual(lessonPage, step);

    case "square-root":
      return createSquareRootVisual(lessonPage, step);

    case "quadratic-equation":
      return createEquationVisual(lessonPage, step);

    case "coordinates":
      return createCoordinateVisual(lessonPage, step);

    case "quadratic-middle":
      return createParabolaVisual(lessonPage, step);

    default:
      return "";
  }
}


function createExpansionVisual(page, step) {
  const values = [
    { a: 3, b: 2 },
    { a: 4, b: 3 },
    { a: 2, b: 5 }
  ];

  const value = values[step];

  if (page === 0) {
    return `
      <svg viewBox="0 0 520 280" aria-label="同類項をまとめる図">
        <rect
          x="45" y="70"
          width="${value.a * 34}" height="58"
          rx="10"
          fill="#dff4ff"
          stroke="#18a6df"
          stroke-width="3"
        ></rect>

        <text
          x="${45 + value.a * 17}"
          y="105"
          text-anchor="middle"
          class="svg-label"
        >
          ${value.a}x
        </text>

        <text
          x="215"
          y="107"
          text-anchor="middle"
          class="svg-label"
        >
          ＋
        </text>

        <rect
          x="260" y="70"
          width="${value.b * 34}" height="58"
          rx="10"
          fill="#e7f8f5"
          stroke="#008c84"
          stroke-width="3"
        ></rect>

        <text
          x="${260 + value.b * 17}"
          y="105"
          text-anchor="middle"
          class="svg-label"
        >
          ${value.b}x
        </text>

        <path
          d="M120 155 Q260 225 390 155"
          class="svg-orange"
        ></path>

        <text
          x="260"
          y="237"
          text-anchor="middle"
          class="svg-label"
        >
          ${value.a}x ＋ ${value.b}x ＝ ${value.a + value.b}x
        </text>
      </svg>
    `;
  }

  if (page === 1) {
    const multiplier = step + 2;

    return `
      <svg viewBox="0 0 520 280" aria-label="分配法則の図">
        <circle
          cx="90" cy="135" r="38"
          fill="#18a6df"
        ></circle>

        <text
          x="90" y="143"
          text-anchor="middle"
          fill="#ffffff"
          font-size="24"
          font-weight="900"
        >
          ${multiplier}
        </text>

        <rect
          x="245" y="48"
          width="120" height="65"
          rx="13"
          fill="#eaf8ff"
          stroke="#18a6df"
          stroke-width="3"
        ></rect>

        <text
          x="305" y="88"
          text-anchor="middle"
          class="svg-label"
        >
          x
        </text>

        <rect
          x="245" y="166"
          width="120" height="65"
          rx="13"
          fill="#fff5df"
          stroke="#f5a623"
          stroke-width="3"
        ></rect>

        <text
          x="305" y="207"
          text-anchor="middle"
          class="svg-label"
        >
          4
        </text>

        <path
          d="M128 120 Q180 70 240 78"
          class="svg-main"
        ></path>

        <path
          d="M128 150 Q180 205 240 201"
          class="svg-orange"
        ></path>

        <text
          x="415"
          y="143"
          text-anchor="middle"
          class="svg-label"
        >
          ${multiplier}x ＋ ${multiplier * 4}
        </text>
      </svg>
    `;
  }

  const sideA = 110 + step * 18;
  const sideB = 55 + step * 10;

  return `
    <svg viewBox="0 0 520 280" aria-label="正方形の面積による展開">
      <rect
        x="115" y="35"
        width="${sideA}" height="${sideA}"
        fill="#dff4ff"
        stroke="#18a6df"
        stroke-width="3"
      ></rect>

      <rect
        x="${115 + sideA}" y="35"
        width="${sideB}" height="${sideA}"
        fill="#e7f8f5"
        stroke="#008c84"
        stroke-width="3"
      ></rect>

      <rect
        x="115" y="${35 + sideA}"
        width="${sideA}" height="${sideB}"
        fill="#fff5df"
        stroke="#f5a623"
        stroke-width="3"
      ></rect>

      <rect
        x="${115 + sideA}" y="${35 + sideA}"
        width="${sideB}" height="${sideB}"
        fill="#fff0f6"
        stroke="#ee4b8b"
        stroke-width="3"
      ></rect>

      <text
        x="${115 + sideA / 2}"
        y="${35 + sideA / 2}"
        text-anchor="middle"
        class="svg-label"
      >
        a²
      </text>

      <text
        x="${115 + sideA + sideB / 2}"
        y="${35 + sideA / 2}"
        text-anchor="middle"
        class="svg-label"
      >
        ab
      </text>

      <text
        x="${115 + sideA / 2}"
        y="${35 + sideA + sideB / 2}"
        text-anchor="middle"
        class="svg-label"
      >
        ab
      </text>

      <text
        x="${115 + sideA + sideB / 2}"
        y="${35 + sideA + sideB / 2}"
        text-anchor="middle"
        class="svg-label"
      >
        b²
      </text>
    </svg>
  `;
}


function createFactorizationVisual(page, step) {
  const numberSets = [
    [2, 3],
    [1, 4],
    [-2, -3]
  ];

  const pair = numberSets[step];
  const sum = pair[0] + pair[1];
  const product = pair[0] * pair[1];

  if (page === 0) {
    /*
     * 最初に
     * 3x²−6x＝3x(x−2)
     * が表示されるようにします。
     */
    const common = step + 3;

    return `
      <svg
        viewBox="0 0 520 280"
        aria-label="共通因数でくくる問題と解答の図"
        role="img"
      >
        <!-- 問題欄 -->
        <rect
          x="20"
          y="8"
          width="480"
          height="44"
          rx="12"
          fill="#fff0f1"
          stroke="#d84a58"
          stroke-width="3"
        ></rect>

        <text
          x="40"
          y="35"
          font-size="15"
          font-weight="900"
          fill="#d84a58"
        >
          問題
        </text>

        <text
          x="275"
          y="35"
          text-anchor="middle"
          font-size="16"
          font-weight="800"
          fill="#34434b"
        >
          ${common}x²−${common * 2}xを共通因数で因数分解しよう。
        </text>

        <!-- 式 -->
        <rect
          x="85"
          y="65"
          width="350"
          height="48"
          rx="14"
          fill="#f7fafc"
          stroke="#d8e2e7"
          stroke-width="3"
        ></rect>

        <text
          x="260"
          y="96"
          text-anchor="middle"
          class="svg-label"
        >
          ${common}x² − ${common * 2}x
        </text>

        <!-- 共通因数を取り出す図 -->
        <path
          d="M105 124 Q260 174 415 124"
          class="svg-main"
        ></path>

        <circle
          cx="260"
          cy="177"
          r="27"
          fill="#eaf8ff"
          stroke="#18a6df"
          stroke-width="3"
        ></circle>

        <text
          x="260"
          y="184"
          text-anchor="middle"
          class="svg-label"
        >
          ${common}x
        </text>

        <text
          x="260"
          y="218"
          text-anchor="middle"
          class="svg-small"
        >
          両方の項に共通する ${common}x を外へ出す
        </text>

        <!-- 解答欄 -->
        <rect
          x="20"
          y="230"
          width="480"
          height="42"
          rx="12"
          fill="#eaf8ff"
          stroke="#18a6df"
          stroke-width="3"
        ></rect>

        <text
          x="40"
          y="257"
          font-size="15"
          font-weight="900"
          fill="#087eaf"
        >
          解答
        </text>

        <text
          x="290"
          y="258"
          text-anchor="middle"
          font-size="18"
          font-weight="900"
          fill="#087eaf"
        >
          ${common}x²−${common * 2}x＝${common}x(x−2)
        </text>
      </svg>
    `;
  }

  if (page === 1) {
    /*
     * 和と積から2つの数を探す問題と解答
     */
    const middle = `x²${formatSigned(sum).replace(/(\d+)$/, "$1x")}${formatSigned(product)}`;

    return `
      <svg
        viewBox="0 0 520 280"
        aria-label="和と積から数を探す問題と解答の図"
        role="img"
      >
        ${createProblemBand(`${middle}を因数分解しよう。`)}

        <circle
          cx="150" cy="138" r="44"
          fill="#eaf8ff"
          stroke="#18a6df"
          stroke-width="4"
        ></circle>

        <circle
          cx="370" cy="138" r="44"
          fill="#e7f8f5"
          stroke="#008c84"
          stroke-width="4"
        ></circle>

        <text
          x="150" y="148"
          text-anchor="middle"
          font-size="28"
          font-weight="900"
          fill="#087eaf"
        >
          ${pair[0]}
        </text>

        <text
          x="370" y="148"
          text-anchor="middle"
          font-size="28"
          font-weight="900"
          fill="#006d68"
        >
          ${pair[1]}
        </text>

        <text
          x="260" y="124"
          text-anchor="middle"
          class="svg-label"
        >
          和 ＝ ${sum}
        </text>

        <text
          x="260" y="164"
          text-anchor="middle"
          class="svg-label"
        >
          積 ＝ ${product}
        </text>

        <text
          x="260" y="210"
          text-anchor="middle"
          class="svg-small"
        >
          足して ${sum}、かけて ${product} になる2つの数を探す
        </text>

        ${createAnswerBand(
          `${middle}＝(x${formatSigned(pair[0])})(x${formatSigned(pair[1])})`
        )}
      </svg>
    `;
  }

  /*
   * 平方の差の問題と解答
   */
  const value = step + 2;
  const smallSide = value * 12;

  return `
    <svg
      viewBox="0 0 520 280"
      aria-label="平方の差の問題と解答の図"
      role="img"
    >
      ${createProblemBand(`x²−${value * value}を因数分解しよう。`)}

      <rect
        x="95" y="66"
        width="150" height="150"
        fill="#dff4ff"
        stroke="#18a6df"
        stroke-width="4"
      ></rect>

      <rect
        x="${245 - smallSide}" y="${216 - smallSide}"
        width="${smallSide}" height="${smallSide}"
        fill="#fff0f6"
        stroke="#ee4b8b"
        stroke-width="4"
      ></rect>

      <text
        x="135" y="112"
        class="svg-label"
      >
        x²
      </text>

      <text
        x="${245 - smallSide / 2}"
        y="${216 - smallSide / 2 + 5}"
        text-anchor="middle"
        class="svg-small"
      >
        ${value}²
      </text>

      <text
        x="385" y="106"
        text-anchor="middle"
        class="svg-label"
      >
        x² − ${value}²
      </text>

      <text
        x="385" y="142"
        text-anchor="middle"
        class="svg-small"
      >
        大きい正方形 x² から
      </text>

      <text
        x="385" y="162"
        text-anchor="middle"
        class="svg-small"
      >
        小さい正方形 ${value}² を引いた形
      </text>

      <text
        x="385" y="196"
        text-anchor="middle"
        class="svg-small"
      >
        → 和と差の積にする
      </text>

      ${createAnswerBand(
        `x²−${value * value}＝(x＋${value})(x−${value})`
      )}
    </svg>
  `;
}


/*
 * 因数分解の図で使う「問題」「解答」欄
 */
function createProblemBand(problemText) {
  return `
    <rect
      x="20"
      y="8"
      width="480"
      height="44"
      rx="12"
      fill="#fff0f1"
      stroke="#d84a58"
      stroke-width="3"
    ></rect>

    <text
      x="40"
      y="35"
      font-size="15"
      font-weight="900"
      fill="#d84a58"
    >
      問題
    </text>

    <text
      x="275"
      y="35"
      text-anchor="middle"
      font-size="16"
      font-weight="800"
      fill="#34434b"
    >
      ${problemText}
    </text>
  `;
}


function createAnswerBand(answerText) {
  return `
    <rect
      x="20"
      y="230"
      width="480"
      height="42"
      rx="12"
      fill="#eaf8ff"
      stroke="#18a6df"
      stroke-width="3"
    ></rect>

    <text
      x="40"
      y="257"
      font-size="15"
      font-weight="900"
      fill="#087eaf"
    >
      解答
    </text>

    <text
      x="290"
      y="258"
      text-anchor="middle"
      font-size="18"
      font-weight="900"
      fill="#087eaf"
    >
      ${answerText}
    </text>
  `;
}

function createSquareRootVisual(page, step) {
  const values = [
    { square: 4, root: 2 },
    { square: 9, root: 3 },
    { square: 16, root: 4 }
  ];

  const value = values[step];

  if (page === 0) {
    return `
      <svg viewBox="0 0 520 280" aria-label="平方根と正方形">
        <rect
          x="95" y="45"
          width="${value.root * 40}"
          height="${value.root * 40}"
          fill="#eaf8ff"
          stroke="#18a6df"
          stroke-width="4"
        ></rect>

        <text
          x="${95 + value.root * 20}"
          y="${45 + value.root * 20}"
          text-anchor="middle"
          dominant-baseline="middle"
          class="svg-label"
        >
          面積 ${value.square}
        </text>

        <text
          x="400" y="115"
          text-anchor="middle"
          class="svg-label"
        >
          1辺 ＝ √${value.square}
        </text>

        <text
          x="400" y="165"
          text-anchor="middle"
          font-size="25"
          font-weight="900"
          fill="#087eaf"
        >
          ${value.root}
        </text>
      </svg>
    `;
  }

  if (page === 1) {
    const roots = [
      ["√12", "√(4×3)", "2√3"],
      ["√18", "√(9×2)", "3√2"],
      ["√32", "√(16×2)", "4√2"]
    ];

    const row = roots[step];

    return `
      <svg viewBox="0 0 520 280" aria-label="根号を簡単にする流れ">
        <rect
          x="35" y="92"
          width="125" height="75"
          rx="15"
          fill="#eaf8ff"
          stroke="#18a6df"
          stroke-width="3"
        ></rect>

        <text
          x="97" y="139"
          text-anchor="middle"
          class="svg-label"
        >
          ${row[0]}
        </text>

        <path
          d="M175 130 L222 130"
          class="svg-main"
        ></path>

        <rect
          x="235" y="92"
          width="135" height="75"
          rx="15"
          fill="#fff5df"
          stroke="#f5a623"
          stroke-width="3"
        ></rect>

        <text
          x="302" y="139"
          text-anchor="middle"
          class="svg-label"
        >
          ${row[1]}
        </text>

        <path
          d="M382 130 L417 130"
          class="svg-second"
        ></path>

        <text
          x="462" y="139"
          text-anchor="middle"
          class="svg-label"
        >
          ${row[2]}
        </text>

        <text
          x="260" y="225"
          text-anchor="middle"
          class="svg-small"
        >
          根号の中から平方数を探す
        </text>
      </svg>
    `;
  }

  const positions = [1.414, 1.732, 2];
  const labels = ["√2", "√3", "√4"];
  const xPosition = 70 + positions[step] * 155;

  return `
    <svg viewBox="0 0 520 280" aria-label="平方根の数直線">
      <line
        x1="60" y1="145"
        x2="460" y2="145"
        class="svg-axis"
      ></line>

      ${[0, 1, 2].map((number) => {
        const x = 70 + number * 155;

        return `
          <line
            x1="${x}" y1="134"
            x2="${x}" y2="156"
            class="svg-axis"
          ></line>

          <text
            x="${x}" y="181"
            text-anchor="middle"
            class="svg-small"
          >
            ${number}
          </text>
        `;
      }).join("")}

      <circle
        cx="${xPosition}"
        cy="145"
        r="12"
        class="svg-point"
      ></circle>

      <line
        x1="${xPosition}" y1="95"
        x2="${xPosition}" y2="129"
        stroke="#ee4b8b"
        stroke-width="3"
      ></line>

      <text
        x="${xPosition}" y="78"
        text-anchor="middle"
        class="svg-label"
      >
        ${labels[step]}
      </text>

      <text
        x="260" y="230"
        text-anchor="middle"
        class="svg-label"
      >
        ${labels[step]} ≒ ${positions[step]}
      </text>
    </svg>
  `;
}


function createEquationVisual(page, step) {
  if (page === 0) {
    const powers = [2, 3, 4];

    return `
      <svg viewBox="0 0 520 280" aria-label="二次方程式の次数">
        <text
          x="260" y="105"
          text-anchor="middle"
          font-size="42"
          font-weight="900"
          fill="#34434b"
        >
          ax<tspan
            dy="-18"
            font-size="24"
            fill="#ee4b8b"
          >${powers[step]}</tspan>
          <tspan dy="18"> ＋ bx ＋ c ＝ 0</tspan>
        </text>

        <path
          d="M252 128 L252 185"
          class="svg-orange"
        ></path>

        <text
          x="252" y="220"
          text-anchor="middle"
          class="svg-label"
        >
          ${powers[step] === 2
            ? "最高次数が2なので二次方程式"
            : `最高次数が${powers[step]}なので二次方程式ではない`}
        </text>
      </svg>
    `;
  }

  if (page === 1) {
    const numbers = [9, 16, 25];
    const roots = [3, 4, 5];

    return `
      <svg viewBox="0 0 520 280" aria-label="平方根を使って解く図">
        <rect
          x="55" y="95"
          width="150" height="80"
          rx="16"
          fill="#eaf8ff"
          stroke="#18a6df"
          stroke-width="3"
        ></rect>

        <text
          x="130" y="145"
          text-anchor="middle"
          class="svg-label"
        >
          x² ＝ ${numbers[step]}
        </text>

        <path
          d="M225 135 L300 135"
          class="svg-main"
        ></path>

        <rect
          x="320" y="95"
          width="150" height="80"
          rx="16"
          fill="#e7f8f5"
          stroke="#008c84"
          stroke-width="3"
        ></rect>

        <text
          x="395" y="145"
          text-anchor="middle"
          class="svg-label"
        >
          x ＝ ±${roots[step]}
        </text>

        <text
          x="260" y="225"
          text-anchor="middle"
          class="svg-small"
        >
          正と負の2つを忘れない
        </text>
      </svg>
    `;
  }

  const roots = [
    [-2, 2],
    [-1, 3],
    [-3, 1]
  ];

  const selected = roots[step];

  return createSimpleGraphSVG(
    selected,
    `x = ${selected[0]}, ${selected[1]}`
  );
}


function createCoordinateVisual(page, step) {
  const points = [
    [2, 2],
    [-2, 2],
    [2, -2]
  ];

  const point = points[step];

  if (page === 0) {
    return createCoordinateGrid(point, `A(${point[0]}, ${point[1]})`);
  }

  if (page === 1) {
    const quadrantPoints = [
      [2, 2],
      [-2, 2],
      [-2, -2]
    ];

    const selected = quadrantPoints[step];
    const quadrant = [1, 2, 3][step];

    return createCoordinateGrid(
      selected,
      `第${quadrant}象限`
    );
  }

  const slopes = [1, 2, -1];

  return createLineGraph(slopes[step]);
}


function createParabolaVisual(page, step) {
  let aValues;

  if (page === 0) {
    aValues = [1, 0.5, 2];
  } else if (page === 1) {
    aValues = [1, -1, 2];
  } else {
    aValues = [0.5, 1, 2];
  }

  return createParabolaSVG(aValues[step]);
}


/* ========================================
   SVG補助関数
======================================== */

function formatSigned(number) {
  if (number >= 0) {
    return `＋${number}`;
  }

  return `−${Math.abs(number)}`;
}


function createCoordinateGrid(point, label) {
  const x = 260 + point[0] * 55;
  const y = 140 - point[1] * 45;

  return `
    <svg viewBox="0 0 520 280" aria-label="座標平面">
      ${createGridLines()}

      <line
        x1="40" y1="140"
        x2="480" y2="140"
        class="svg-axis"
      ></line>

      <line
        x1="260" y1="20"
        x2="260" y2="260"
        class="svg-axis"
      ></line>

      <line
        x1="260" y1="140"
        x2="${x}" y2="140"
        stroke="#18a6df"
        stroke-width="3"
        stroke-dasharray="6 5"
      ></line>

      <line
        x1="${x}" y1="140"
        x2="${x}" y2="${y}"
        stroke="#008c84"
        stroke-width="3"
        stroke-dasharray="6 5"
      ></line>

      <circle
        cx="${x}"
        cy="${y}"
        r="11"
        class="svg-point"
      ></circle>

      <text
        x="${x + 14}"
        y="${y - 12}"
        class="svg-label"
      >
        ${label}
      </text>

      <text
        x="468"
        y="132"
        class="svg-small"
      >
        x
      </text>

      <text
        x="270"
        y="30"
        class="svg-small"
      >
        y
      </text>
    </svg>
  `;
}


function createGridLines() {
  let lines = "";

  for (let x = 40; x <= 480; x += 55) {
    lines += `
      <line
        x1="${x}" y1="20"
        x2="${x}" y2="260"
        class="svg-grid"
      ></line>
    `;
  }

  for (let y = 20; y <= 260; y += 40) {
    lines += `
      <line
        x1="40" y1="${y}"
        x2="480" y2="${y}"
        class="svg-grid"
      ></line>
    `;
  }

  return lines;
}


function createLineGraph(slope) {
  const startX = 100;
  const endX = 420;

  const startY = 140 + slope * 90;
  const endY = 140 - slope * 90;

  return `
    <svg viewBox="0 0 520 280" aria-label="一次関数のグラフ">
      ${createGridLines()}

      <line
        x1="40" y1="140"
        x2="480" y2="140"
        class="svg-axis"
      ></line>

      <line
        x1="260" y1="20"
        x2="260" y2="260"
        class="svg-axis"
      ></line>

      <line
        x1="${startX}" y1="${startY}"
        x2="${endX}" y2="${endY}"
        class="${slope >= 0 ? "svg-main" : "svg-orange"}"
      ></line>

      <circle
        cx="260" cy="140"
        r="8"
        class="svg-point"
      ></circle>

      <text
        x="390" y="55"
        class="svg-label"
      >
        y = ${slope === 1 ? "" : slope}x
      </text>
    </svg>
  `;
}


function createSimpleGraphSVG(roots, label) {
  const leftRootX = 260 + roots[0] * 55;
  const rightRootX = 260 + roots[1] * 55;
  const center = (leftRootX + rightRootX) / 2;

  const points = [];

  for (let x = -180; x <= 180; x += 8) {
    const graphX = 260 + x;
    const mathX = x / 55;

    const yValue =
      (mathX - roots[0]) *
      (mathX - roots[1]);

    const graphY = 140 - yValue * 12;

    points.push(`${graphX},${graphY}`);
  }

  return `
    <svg viewBox="0 0 520 280" aria-label="二次方程式とグラフ">
      ${createGridLines()}

      <line
        x1="40" y1="140"
        x2="480" y2="140"
        class="svg-axis"
      ></line>

      <line
        x1="260" y1="20"
        x2="260" y2="260"
        class="svg-axis"
      ></line>

      <polyline
        points="${points.join(" ")}"
        class="svg-main"
      ></polyline>

      <circle
        cx="${leftRootX}"
        cy="140"
        r="10"
        class="svg-point"
      ></circle>

      <circle
        cx="${rightRootX}"
        cy="140"
        r="10"
        class="svg-point"
      ></circle>

      <text
        x="${center}"
        y="255"
        text-anchor="middle"
        class="svg-label"
      >
        ${label}
      </text>
    </svg>
  `;
}


function createParabolaSVG(a) {
  const points = [];

  for (let x = -150; x <= 150; x += 6) {
    const graphX = 260 + x;
    const mathX = x / 50;
    const graphY = 215 - a * mathX * mathX * 21;

    points.push(`${graphX},${graphY}`);
  }

  const direction = a > 0 ? "上向き" : "下向き";

  return `
    <svg viewBox="0 0 520 280" aria-label="放物線のグラフ">
      ${createGridLines()}

      <line
        x1="40" y1="215"
        x2="480" y2="215"
        class="svg-axis"
      ></line>

      <line
        x1="260" y1="20"
        x2="260" y2="260"
        class="svg-axis"
      ></line>

      <polyline
        points="${points.join(" ")}"
        class="${a > 0 ? "svg-main" : "svg-orange"}"
      ></polyline>

      <circle
        cx="260"
        cy="215"
        r="9"
        class="svg-point"
      ></circle>

      <text
        x="390"
        y="45"
        class="svg-label"
      >
        y = ${a}x²
      </text>

      <text
        x="390"
        y="72"
        class="svg-small"
      >
        ${direction}
      </text>
    </svg>
  `;
}


/* ========================================
   問題
======================================== */

function startQuiz() {
  const unit = getUnit();

  if (!unit) {
    return;
  }

  appState.mode = "quiz";
  appState.questionIndex = 0;
  appState.selectedChoice = null;
  appState.answers = [];
  appState.answerLocked = false;

  setStudyHeader("確認問題", unit.name);

  renderQuestion();
}


function renderQuestion() {
  const unit = getUnit();

  if (!unit) {
    return;
  }

  const question = unit.questions[appState.questionIndex];
  const questionNumber = appState.questionIndex + 1;
  const total = unit.questions.length;
  const progress = (questionNumber / total) * 100;

  setStudyHeader("確認問題", unit.name);

  studyContent.innerHTML = `
    <div class="quiz-layout">

      <aside class="quiz-status">
        <p class="quiz-label">
          QUESTION
        </p>

        <p class="question-count">
          ${questionNumber}
          <span>/ ${total}</span>
        </p>

        <div class="quiz-progress-track">
          <div
            class="quiz-progress-bar"
            style="width: ${progress}%"
          ></div>
        </div>

        <div class="quiz-rule">
          正しいと思う答えを選んでください。
          キーボード入力は必要ありません。
        </div>

        <div class="quiz-status-actions">
          <button
            class="secondary-button"
            type="button"
            data-action="open-lesson"
          >
            解説を見る
          </button>

          <button
            class="secondary-button"
            type="button"
            data-action="back-units"
          >
            6単元へ戻る
          </button>
        </div>
      </aside>

      <section class="quiz-panel">
        <p class="question-type">
          SELECT ONE ANSWER
        </p>

        <h3 class="question-text">
          ${question.text}
        </h3>

        <div class="choice-list">
          ${question.choices.map((choice, index) => {
            return `
              <button
                class="choice-button"
                type="button"
                data-choice="${index}"
              >
                ${String.fromCharCode(65 + index)}．${choice}
              </button>
            `;
          }).join("")}
        </div>

        <div id="feedbackBox" class="feedback-box"></div>
      </section>

    </div>
  `;
}


function selectChoice(choiceIndex) {
  if (appState.answerLocked) {
    return;
  }

  const unit = getUnit();

  if (!unit) {
    return;
  }

  const question = unit.questions[appState.questionIndex];
  const isCorrect = choiceIndex === question.answer;

  appState.answerLocked = true;
  appState.selectedChoice = choiceIndex;

  appState.answers.push({
    questionIndex: appState.questionIndex,
    selectedChoice: choiceIndex,
    correctChoice: question.answer,
    isCorrect
  });

  const choiceButtons =
    document.querySelectorAll(".choice-button");

  choiceButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    } else if (index === choiceIndex) {
      button.classList.add("wrong");
    } else {
      button.classList.add("dimmed");
    }
  });

  const feedbackBox =
    document.getElementById("feedbackBox");

  const isLastQuestion =
    appState.questionIndex === unit.questions.length - 1;

  feedbackBox.innerHTML = `
    <div
      class="feedback-message
      ${isCorrect ? "correct" : "wrong"}"
    >
      <strong>
        ${isCorrect ? "正解です！" : "おしい！"}
      </strong>

      ${question.explanation}
    </div>

    <div class="quiz-next-area">
      <button
        class="next-button"
        type="button"
        data-action="${isLastQuestion
          ? "show-result"
          : "next-question"}"
      >
        ${isLastQuestion
          ? "結果を見る"
          : "次の問題へ →"}
      </button>
    </div>
  `;
}


function nextQuestion() {
  const unit = getUnit();

  if (!unit) {
    return;
  }

  if (
    appState.questionIndex >=
    unit.questions.length - 1
  ) {
    renderResult();
    return;
  }

  appState.questionIndex += 1;
  appState.selectedChoice = null;
  appState.answerLocked = false;

  renderQuestion();
}


/* ========================================
   結果
======================================== */

function renderResult() {
  const unit = getUnit();

  if (!unit) {
    return;
  }

  appState.mode = "result";

  setStudyHeader("学習結果", unit.name);

  const correctCount = appState.answers.filter(
    (answer) => answer.isCorrect
  ).length;

  const total = unit.questions.length;

  recordScore(unit.id, correctCount);

  const rate = Math.round(
    (correctCount / total) * 100
  );

  const firstWrong = appState.answers.find(
    (answer) => !answer.isCorrect
  );

  studyContent.innerHTML = `
    <div class="result-layout">

      <section class="result-score">
        <div class="result-icon">
          ${correctCount === total ? "★" : "✓"}
        </div>

        <h3>
          ${correctCount === total
            ? "全問正解！"
            : "問題終了！"}
        </h3>

        <p class="result-number">
          ${correctCount}
          <span>/ ${total}問</span>
        </p>

        <p class="result-rate">
          正答率 ${rate}%
        </p>
      </section>

      <section class="result-detail">
        <h3>回答結果</h3>

        <div class="result-list">
          ${appState.answers.map((answer, index) => {
            const question =
              unit.questions[answer.questionIndex];

            return `
              <div class="result-row">
                <span
                  class="result-mark
                  ${answer.isCorrect
                    ? "correct"
                    : "wrong"}"
                >
                  ${answer.isCorrect ? "○" : "×"}
                </span>

                <span>
                  問題${index + 1}：
                  ${answer.isCorrect
                    ? "正解"
                    : "不正解"}
                </span>

                <span class="result-answer">
                  正解：
                  ${question.choices[question.answer]}
                </span>
              </div>
            `;
          }).join("")}
        </div>

        <div class="result-actions">
          ${firstWrong ? `
            <button
              class="primary-button"
              type="button"
              data-action="review-wrong"
              data-review-page="${
                unit.questions[firstWrong.questionIndex]
                  .reviewPage
              }"
            >
              間違えた内容を復習
            </button>
          ` : ""}

          <button
            class="secondary-button"
            type="button"
            data-action="retry-quiz"
          >
            もう一度挑戦
          </button>

          <button
            class="secondary-button"
            type="button"
            data-action="back-units"
          >
            6単元へ戻る
          </button>
        </div>
      </section>

    </div>
  `;
}


function reviewWrong(pageIndex) {
  const unit = getUnit();

  if (!unit) {
    return;
  }

  appState.lessonPage = Math.max(
    0,
    Math.min(pageIndex, unit.lessons.length - 1)
  );

  appState.demoStep = 0;

  renderLesson();
}


/* ========================================
   準備中モーダル
======================================== */

function openPreparingModal(subjectName) {
  modalText.textContent =
    `${subjectName}の学習内容は現在作成中です。` +
    "この版では二次関数の学習を利用できます。";

  preparingModal.classList.add("open");
  preparingModal.setAttribute("aria-hidden", "false");

  closeModalBtn.focus();
}


function closePreparingModal() {
  preparingModal.classList.remove("open");
  preparingModal.setAttribute("aria-hidden", "true");
}


/* ========================================
   イベント
======================================== */

document.addEventListener("click", (event) => {
  const subjectButton =
    event.target.closest("[data-subject]");

  if (subjectButton) {
    const subject = subjectButton.dataset.subject;

    if (subject === "quadratic") {
      goToUnits();
      return;
    }

    if (subject === "geometry") {
      openPreparingModal("図形と計量");
      return;
    }

    if (subject === "numbers") {
      openPreparingModal("数と式");
      return;
    }
  }


  const unitButton =
    event.target.closest("[data-unit][data-mode]");

  if (unitButton) {
    openStudy(
      unitButton.dataset.unit,
      unitButton.dataset.mode
    );

    return;
  }


  const choiceButton =
    event.target.closest("[data-choice]");

  if (choiceButton) {
    selectChoice(
      Number(choiceButton.dataset.choice)
    );

    return;
  }


  const actionButton =
    event.target.closest("[data-action]");

  if (!actionButton) {
    return;
  }

  const action = actionButton.dataset.action;

  switch (action) {
    case "open-lesson":
      appState.lessonPage = 0;
      appState.demoStep = 0;
      renderLesson();
      break;

    case "start-quiz":
      startQuiz();
      break;

    case "previous-lesson":
      moveLesson(-1);
      break;

    case "next-lesson":
      moveLesson(1);
      break;

    case "lesson-tab":
      switchLessonTab(actionButton.dataset.tab);
      break;

    case "move-visual":
      moveVisual();
      break;

    case "next-question":
      nextQuestion();
      break;

    case "show-result":
      renderResult();
      break;

    case "retry-quiz":
      startQuiz();
      break;

    case "review-wrong":
      reviewWrong(
        Number(actionButton.dataset.reviewPage)
      );
      break;

    case "back-units":
      goToUnits();
      break;

    default:
      break;
  }
});


backHomeBtn.addEventListener("click", goHome);
studyHomeBtn.addEventListener("click", goHome);
logoHome.addEventListener("click", goHome);

backUnitsBtn.addEventListener("click", () => {
  goToUnits();
});

closeModalBtn.addEventListener("click", () => {
  closePreparingModal();
});

preparingModal.addEventListener("click", (event) => {
  if (event.target === preparingModal) {
    closePreparingModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    preparingModal.classList.contains("open")
  ) {
    closePreparingModal();
  }
});


/* ========================================
   初期表示
======================================== */

renderUnits();
renderProgressSummary();
showScreen("homeScreen");