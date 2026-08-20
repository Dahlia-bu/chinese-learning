const words = [
    {
        chinese: "你好",
        pinyin: "nǐ hǎo",
        meaning: "Xin chào"
    },

    {
        chinese: "谢谢",
        pinyin: "xièxie",
        meaning: "Cảm ơn"
    },

    {
        chinese: "再见",
        pinyin: "zàijiàn",
        meaning: "Tạm biệt"
    },

    {
        chinese: "老师",
        pinyin: "lǎoshī",
        meaning: "Giáo viên"
    },

    {
        chinese: "学生",
        pinyin: "xuésheng",
        meaning: "Học sinh / sinh viên"
    }
];
let currentIndex = 0;

function nextCard() {

    currentIndex = currentIndex + 1;

    if (currentIndex >= words.length) {
        currentIndex = 0;
    }

    const currentWord = words[currentIndex];

    document.getElementById("chinese-word").textContent = currentWord.chinese;

    document.getElementById("pinyin").textContent = currentWord.pinyin;

    document.getElementById("meaning").textContent = currentWord.meaning;

    document.getElementById("answer").style.display = "none";
}
function showAnswer() {

    document.getElementById("answer").style.display = "block";

}
const vocabulary = {
    1: [
        {
            chinese: "你好",
            pinyin: "nǐ hǎo",
            meaning: "xin chào"
        },
        {
            chinese: "谢谢",
            pinyin: "xièxie",
            meaning: "cảm ơn"
        },
        {
            chinese: "再见",
            pinyin: "zàijiàn",
            meaning: "tạm biệt"
        },
        {
            chinese: "老师",
            pinyin: "lǎoshī",
            meaning: "giáo viên"
        },
        {
            chinese: "学生",
            pinyin: "xuésheng",
            meaning: "học sinh / sinh viên"
        }
    ],

    2: [
        {
            chinese: "帮助",
            pinyin: "bāngzhù",
            meaning: "giúp đỡ"
        },
        {
            chinese: "开始",
            pinyin: "kāishǐ",
            meaning: "bắt đầu"
        },
        {
            chinese: "觉得",
            pinyin: "juéde",
            meaning: "cảm thấy"
        }
    ],

    3: [
        {
            chinese: "提高",
            pinyin: "tígāo",
            meaning: "nâng cao"
        },
        {
            chinese: "了解",
            pinyin: "liǎojiě",
            meaning: "hiểu, tìm hiểu"
        },
        {
            chinese: "决定",
            pinyin: "juédìng",
            meaning: "quyết định"
        }
    ],

    4: [
        {
            chinese: "经验",
            pinyin: "jīngyàn",
            meaning: "kinh nghiệm"
        },
        {
            chinese: "社会",
            pinyin: "shèhuì",
            meaning: "xã hội"
        }
    ],

    5: [
        {
            chinese: "现象",
            pinyin: "xiànxiàng",
            meaning: "hiện tượng"
        },
        {
            chinese: "承担",
            pinyin: "chéngdān",
            meaning: "đảm nhận, gánh vác"
        }
    ]
};
function showLevel(level) {

    const words = vocabulary[level];

    const wordList = document.getElementById("word-list");

    wordList.innerHTML = "";

    words.forEach(function(word, index) {

        const button = document.createElement("button");

        button.textContent = word.chinese;

        button.onclick = function() {
            showWord(word);
        };

        wordList.appendChild(button);

    });
}
function showWord(word) {

    const detail = document.getElementById("word-detail");

    detail.innerHTML = `
        <div class="word-card">

            <h2>${word.chinese}</h2>

            <p class="pinyin">${word.pinyin}</p>

            <p>${word.meaning}</p>

        </div>
    `;
}
const quizQuestions = [
    {
        question: "“你好”是什么意思？",
        answers: [
            "Xin chào",
            "Tạm biệt",
            "Cảm ơn",
            "Xin lỗi"
        ],
        correct: 0
    },

    {
        question: "“谢谢”是什么意思？",
        answers: [
            "Xin lỗi",
            "Cảm ơn",
            "Tạm biệt",
            "Không có gì"
        ],
        correct: 1
    },

    {
        question: "“再见”是什么意思？",
        answers: [
            "Xin chào",
            "Cảm ơn",
            "Tạm biệt",
            "Giáo viên"
        ],
        correct: 2
    },

    {
        question: "“老师”是什么意思？",
        answers: [
            "Học sinh",
            "Giáo viên",
            "Bạn bè",
            "Bác sĩ"
        ],
        correct: 1
    },

    {
        question: "“学生”是什么意思？",
        answers: [
            "Giáo viên",
            "Bác sĩ",
            "Học sinh / sinh viên",
            "Nhân viên"
        ],
        correct: 2
    }
];
let currentQuestion = 0;
let score = 0;
function checkAnswer(answerIndex) {

    const question = quizQuestions[currentQuestion];

    const result = document.getElementById("result");

    if (answerIndex === question.correct) {

        result.textContent = "✅ 正确！";
        score++;

    } else {

        result.textContent = "❌ 不正确！";

    }
}
function nextQuestion() {

    currentQuestion++;

    if (currentQuestion >= quizQuestions.length) {

        document.getElementById("question").textContent =
            "Quiz 完成！";

        document.getElementById("answers").innerHTML = "";

        document.getElementById("result").textContent =
            "你的分数: " + score + " / " + quizQuestions.length;

        return;
    }

    loadQuestion();
}
function loadQuestion() {

    const question = quizQuestions[currentQuestion];

    document.getElementById("question-number").textContent =
        "Question " + (currentQuestion + 1) +
        " / " + quizQuestions.length;

    document.getElementById("question").textContent =
        question.question;

    document.getElementById("result").textContent = "";

    const answersContainer =
        document.getElementById("answers");

    answersContainer.innerHTML = "";

    question.answers.forEach(function(answer, index) {

        const button = document.createElement("button");

        button.textContent = answer;

        button.onclick = function() {
            checkAnswer(index);
        };

        answersContainer.appendChild(button);

    });
}
if (document.getElementById("question")) {
    loadQuestion();
}