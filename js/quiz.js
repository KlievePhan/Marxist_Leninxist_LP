// quiz.js — logic for quiz.html

// Sample question pool — replace or extend with real content from Quiz.pdf
// Each question: { id, question, options: [{text, correct}], explanation? }
const QUESTION_POOL = [
    // --- CHƯƠNG 1: NGUỒN GỐC & KHÁI NIỆM ---
    { id: 1, question: "Triết học Mác - Lênin kế thừa trực tiếp nền triết học nào?", options: [{ text: "Triết học cổ điển Đức", correct: true }, { text: "Triết học Hy Lạp cổ đại", correct: false }, { text: "Phục hưng", correct: false }, { text: "Triết học Pháp", correct: false }] },
    { id: 2, question: "Triết học là loại hình hoạt động gì?", options: [{ text: "Hoạt động tinh thần bậc cao", correct: true }, { text: "Hoạt động thực tiễn cơ bản", correct: false }, { text: "Hoạt động sản xuất vật chất", correct: false }, { text: "Hoạt động chính trị", correct: false }] },
    { id: 3, question: "Triết học có mấy nguồn gốc chính?", options: [{ text: "2 nguồn gốc (Nhận thức & Xã hội)", correct: true }, { text: "3 nguồn gốc", correct: false }, { text: "4 nguồn gốc", correct: false }, { text: "1 nguồn gốc", correct: false }] },
    { id: 4, question: "Hệ thống quan điểm lý luận chung nhất về thế giới và vị trí con người gọi là gì?", options: [{ text: "Triết học", correct: true }, { text: "Khoa học cụ thể", correct: false }, { text: "Nghệ thuật", correct: false }, { text: "Tôn giáo", correct: false }] },
    { id: 5, question: "Cấu trúc của thế giới quan bao gồm các yếu tố chính nào?", options: [{ text: "Tri thức, niềm tin, lý tưởng", correct: true }, { text: "Kinh tế, chính trị, xã hội", correct: false }, { text: "Cảm xúc và ý chí", correct: false }, { text: "Lý luận và thực tiễn", correct: false }] },
    { id: 6, question: "Vấn đề cơ bản của triết học là mối quan hệ giữa:", options: [{ text: "Vật chất và ý thức", correct: true }, { text: "Con người và xã hội", correct: false }, { text: "Lý luận và thực tiễn", correct: false }, { text: "Tự nhiên và tư duy", correct: false }] },
    { id: 7, question: "Học thuyết cho rằng vật chất có trước, quyết định ý thức gọi là:", options: [{ text: "Chủ nghĩa duy vật", correct: true }, { text: "Chủ nghĩa duy tâm", correct: false }, { text: "Thuyết bất khả tri", correct: false }, { text: "Chủ nghĩa hiện sinh", correct: false }] },
    { id: 8, question: "Học thuyết khẳng định con người có khả năng nhận thức thế giới gọi là:", options: [{ text: "Khả tri luận", correct: true }, { text: "Bất khả tri luận", correct: false }, { text: "Hoài nghi luận", correct: false }, { text: "Duy tâm khách quan", correct: false }] },
    { id: 9, question: "Hình thức cao nhất của chủ nghĩa duy vật là:", options: [{ text: "Chủ nghĩa duy vật biện chứng", correct: true }, { text: "Chủ nghĩa duy vật chất phác", correct: false }, { text: "Chủ nghĩa duy vật siêu hình", correct: false }, { text: "Chủ nghĩa duy vật tầm thường", correct: false }] },
    { id: 10, question: "Phép biện chứng nào coi vận động là do 'Ý niệm tuyệt đối' quyết định?", options: [{ text: "Phép biện chứng duy tâm (Hegel)", correct: true }, { text: "Phép biện chứng duy vật", correct: false }, { text: "Phép biện chứng cổ đại", correct: false }, { text: "Siêu hình", correct: false }] },

    // --- CHƯƠNG 2: VẬT CHẤT & Ý THỨC ---
    { id: 11, question: "Thuộc tính cơ bản nhất của vật chất theo định nghĩa của Lênin là:", options: [{ text: "Tồn tại khách quan", correct: true }, { text: "Vận động", correct: false }, { text: "Tính phổ biến", correct: false }, { text: "Tính vô hạn", correct: false }] },
    { id: 12, question: "Phương thức tồn tại của vật chất là:", options: [{ text: "Vận động", correct: true }, { text: "Không gian", correct: false }, { text: "Thời gian", correct: false }, { text: "Đứng im", correct: false }] },
    { id: 13, question: "Theo Ăng-ghen, hình thức vận động cao nhất của vật chất là:", options: [{ text: "Vận động xã hội", correct: true }, { text: "Vận động sinh học", correct: false }, { text: "Vận động hóa học", correct: false }, { text: "Vận động tư duy", correct: false }] },
    { id: 14, question: "Nguồn gốc xã hội quyết định sự ra đời của ý thức là:", options: [{ text: "Lao động và ngôn ngữ", correct: true }, { text: "Bộ não người", correct: false }, { text: "Thế giới khách quan", correct: false }, { text: "Cảm giác", correct: false }] },
    { id: 15, question: "Bản chất của ý thức là gì?", options: [{ text: "Phản ánh năng động, sáng tạo thế giới khách quan", correct: true }, { text: "Bản sao nguyên xi thế giới", correct: false }, { text: "Sự sáng tạo thuần túy của bộ não", correct: false }, { text: "Lực lượng siêu nhiên", correct: false }] },

    // --- CÁC NGUYÊN LÝ & QUY LUẬT ---

    { id: 16, question: "Phép biện chứng duy vật có mấy nguyên lý cơ bản?", options: [{ text: "2 nguyên lý", correct: true }, { text: "3 nguyên lý", correct: false }, { text: "6 nguyên lý", correct: false }, { text: "12 nguyên lý", correct: false }] },
    { id: 17, question: "Quy luật nào vạch ra 'Cách thức' của sự phát triển?", options: [{ text: "Quy luật Lượng - Chất", correct: true }, { text: "Quy luật Mâu thuẫn", correct: false }, { text: "Quy luật Phủ định", correct: false }, { text: "Quy luật Quan hệ sản xuất", correct: false }] },
    { id: 18, question: "Khoảng giới hạn lượng thay đổi chưa làm chất thay đổi gọi là:", options: [{ text: "Độ", correct: true }, { text: "Điểm nút", correct: false }, { text: "Bước nhảy", correct: false }, { text: "Chất mới", correct: false }] },
    { id: 19, question: "Quy luật nào vạch ra 'Nguồn gốc, động lực' của sự phát triển?", options: [{ text: "Quy luật Mâu thuẫn", correct: true }, { text: "Quy luật Lượng - Chất", correct: false }, { text: "Quy luật Phủ định", correct: false }, { text: "Quy luật Tự nhiên", correct: false }] },
    { id: 20, question: "Sự nương tựa, không tách rời nhau giữa các mặt đối lập gọi là:", options: [{ text: "Thống nhất của các mặt đối lập", correct: true }, { text: "Đấu tranh của các mặt đối lập", correct: false }, { text: "Sự chuyển hóa", correct: false }, { text: "Sự đồng hóa", correct: false }] },
    { id: 21, question: "Quy luật nào vạch ra 'Khuynh hướng' của sự phát triển?", options: [{ text: "Quy luật Phủ định của phủ định", correct: true }, { text: "Quy luật Mâu thuẫn", correct: false }, { text: "Quy luật Lượng - Chất", correct: false }, { text: "Quy luật Bảo toàn", correct: false }] },
    { id: 22, question: "Phủ định có tính kế thừa và khách quan gọi là:", options: [{ text: "Phủ định biện chứng", correct: true }, { text: "Phủ định siêu hình", correct: false }, { text: "Phủ định hoàn toàn", correct: false }, { text: "Sự hủy diệt", correct: false }] },
    { id: 23, question: "Hình ảnh của sự phát triển qua quy luật Phủ định của phủ định là:", options: [{ text: "Đường xoáy ốc", correct: true }, { text: "Đường thẳng", correct: false }, { text: "Đường tròn khép kín", correct: false }, { text: "Hình chữ V", correct: false }] },

    // --- CÁC CẶP PHẠM TRÙ ---
    { id: 24, question: "Cái gì dùng để chỉ những mặt, thuộc tính lặp lại ở nhiều sự vật?", options: [{ text: "Cái chung", correct: true }, { text: "Cái riêng", correct: false }, { text: "Cái đơn nhất", correct: false }, { text: "Bản chất", correct: false }] },
    { id: 25, question: "Cái chung chỉ tồn tại ở đâu?", options: [{ text: "Trong cái riêng", correct: true }, { text: "Bên ngoài cái riêng", correct: false }, { text: "Trong ý niệm", correct: false }, { text: "Trong sách vở", correct: false }] },
    { id: 26, question: "Mối quan hệ giữa Nguyên nhân và Kết quả là:", options: [{ text: "Mối quan hệ khách quan", correct: true }, { text: "Mối quan hệ chủ quan", correct: false }, { text: "Chỉ là sự quy ước", correct: false }, { text: "Do con người đặt ra", correct: false }] },
    { id: 27, question: "Cái do nguyên nhân bên trong sự vật quyết định và phải xảy ra gọi là:", options: [{ text: "Tất nhiên", correct: true }, { text: "Ngẫu nhiên", correct: false }, { text: "Khả năng", correct: false }, { text: "Hiện tượng", correct: false }] },
    { id: 28, question: "Phạm trù chỉ tổng hợp những mặt, mối liên hệ ổn định bên trong sự vật:", options: [{ text: "Bản chất", correct: true }, { text: "Hiện tượng", correct: false }, { text: "Hình thức", correct: false }, { text: "Nội dung", correct: false }] },
    { id: 29, question: "Mối quan hệ giữa Nội dung và Hình thức là:", options: [{ text: "Nội dung quyết định hình thức", correct: true }, { text: "Hình thức quyết định nội dung", correct: false }, { text: "Chúng tách rời nhau", correct: false }, { text: "Nội dung không đổi", correct: false }] },
    { id: 30, question: "Phạm trù chỉ cái chưa có, nhưng sẽ có khi có điều kiện thích hợp:", options: [{ text: "Khả năng", correct: true }, { text: "Hiện thực", correct: false }, { text: "Ngẫu nhiên", correct: false }, { text: "Tất nhiên", correct: false }] },

    // --- BỔ SUNG ĐỂ ĐỦ 50 CÂU (Dựa trên kiến thức Triết học Mác-Lênin) ---
    { id: 31, question: "Tiền đề kinh tế - xã hội của sự ra đời Triết học Mác là:", options: [{ text: "Sự phát triển của phương thức sản xuất TBCN", correct: true }, { text: "Cách mạng Pháp", correct: false }, { text: "Phong trào Phục hưng", correct: false }, { text: "Sự sụp đổ của phong kiến", correct: false }] },
    { id: 32, question: "Triết học Mác ra đời vào thời gian nào?", options: [{ text: "Những năm 40 của thế kỷ XIX", correct: true }, { text: "Thế kỷ XVIII", correct: false }, { text: "Đầu thế kỷ XX", correct: false }, { text: "Cuối thế kỷ XIX", correct: false }] },
    { id: 33, question: "Chức năng của triết học Mác - Lênin là:", options: [{ text: "Thế giới quan và Phương pháp luận", correct: true }, { text: "Sản xuất vật chất", correct: false }, { text: "Dự báo thời tiết", correct: false }, { text: "Giải trí tinh thần", correct: false }] },
    { id: 34, question: "Vận động là thuộc tính gì của vật chất?", options: [{ text: "Cố hữu", correct: true }, { text: "Vay mượn", correct: false }, { text: "Tạm thời", correct: false }, { text: "Chủ quan", correct: false }] },
    { id: 35, question: "Đứng im là trạng thái vận động trong:", options: [{ text: "Thăng bằng", correct: true }, { text: "Tuyệt đối", correct: false }, { text: "Vĩnh cửu", correct: false }, { text: "Hư vô", correct: false }] },
    { id: 36, question: "Thời gian là hình thức tồn tại của vật chất xét về độ:", options: [{ text: "Trường tồn (lâu hay mau)", correct: true }, { text: "Quảng tính (dài hay ngắn)", correct: false }, { text: "Nhiệt độ", correct: false }, { text: "Khối lượng", correct: false }] },
    { id: 37, question: "Theo quan điểm duy vật biện chứng, ý thức là:", options: [{ text: "Sản phẩm của một dạng vật chất đặc biệt là bộ não người", correct: true }, { text: "Thế chất linh thiêng", correct: false }, { text: "Do thần linh ban cho", correct: false }, { text: "Tự nhiên mà có", correct: false }] },
    { id: 38, question: "Ngôn ngữ được mệnh danh là:", options: [{ text: "Cái vỏ vật chất của tư duy", correct: true }, { text: "Công cụ sản xuất", correct: false }, { text: "Sản phẩm tự nhiên", correct: false }, { text: "Ý niệm tuyệt đối", correct: false }] },
    { id: 39, question: "Mối liên hệ phổ biến có tính chất gì?", options: [{ text: "Khách quan, phổ biến, đa dạng", correct: true }, { text: "Chủ quan", correct: false }, { text: "Duy nhất", correct: false }, { text: "Bất biến", correct: false }] },
    { id: 40, question: "Phát triển là một trường hợp đặc biệt của:", options: [{ text: "Vận động", correct: true }, { text: "Đứng im", correct: false }, { text: "Suy thoái", correct: false }, { text: "Tuần hoàn", correct: false }] },
    { id: 41, question: "Cái riêng là phạm trù chỉ:", options: [{ text: "Một sự vật, hiện tượng nhất định", correct: true }, { text: "Mọi sự vật", correct: false }, { text: "Ý nghĩ cá nhân", correct: false }, { text: "Một bộ phận của thế giới", correct: false }] },
    { id: 42, question: "Sự thay đổi về lượng đến một mức độ nhất định sẽ dẫn đến:", options: [{ text: "Sự thay đổi về chất", correct: true }, { text: "Sự đứng im", correct: false }, { text: "Sự biến mất hoàn toàn", correct: false }, { text: "Sự lặp lại nguyên xi", correct: false }] },
    { id: 43, question: "Mâu thuẫn là gì theo phép biện chứng?", options: [{ text: "Sự thống nhất và đấu tranh của các mặt đối lập", correct: true }, { text: "Sự cãi vã", correct: false }, { text: "Sự khác biệt đơn thuần", correct: false }, { text: "Sự tiêu diệt lẫn nhau", correct: false }] },
    { id: 44, question: "Phủ định của phủ định làm cho sự vật dường như:", options: [{ text: "Lặp lại cái cũ nhưng ở trình độ cao hơn", correct: true }, { text: "Trở nên tồi tệ hơn", correct: false }, { text: "Đứng im mãi mãi", correct: false }, { text: "Biến thành hư vô", correct: false }] },
    { id: 45, question: "Hiện tượng là gì?", options: [{ text: "Sự biểu hiện ra bên ngoài của bản chất", correct: true }, { text: "Cái không có thực", correct: false }, { text: "Cái ổn định bên trong", correct: false }, { text: "Nguyên nhân của mọi việc", correct: false }] },
    { id: 46, question: "Đặc điểm của phủ định biện chứng là:", options: [{ text: "Khách quan và kế thừa", correct: true }, { text: "Chủ quan và bác bỏ sạch trơn", correct: false }, { text: "May rủi", correct: false }, { text: "Do ý muốn con người", correct: false }] },
    { id: 47, question: "Trong mối quan hệ Vật chất - Ý thức, vật chất đóng vai trò:", options: [{ text: "Quyết định ý thức", correct: true }, { text: "Phụ thuộc ý thức", correct: false }, { text: "Song hành độc lập", correct: false }, { text: "Không quan trọng", correct: false }] },
    { id: 48, question: "Ý thức có tính độc lập tương đối và có thể:", options: [{ text: "Tác động trở lại vật chất thông qua thực tiễn", correct: true }, { text: "Tự tạo ra vật chất", correct: false }, { text: "Thay đổi quy luật tự nhiên", correct: false }, { text: "Tồn tại không cần bộ não", correct: false }] },
    { id: 49, question: "Thực tiễn là gì?", options: [{ text: "Toàn bộ hoạt động vật chất có mục đích, tính lịch sử - xã hội", correct: true }, { text: "Hoạt động suy nghĩ", correct: false }, { text: "Sách vở lý thuyết", correct: false }, { text: "Sự quan sát thụ động", correct: false }] },
    { id: 50, question: "Vai trò của thực tiễn đối với nhận thức là:", options: [{ text: "Cơ sở, động lực, mục đích và tiêu chuẩn của chân lý", correct: true }, { text: "Chỉ để minh họa", correct: false }, { text: "Không liên quan", correct: false }, { text: "Làm cản trở nhận thức", correct: false }] }
];

// If pool is small, duplicate with slight variations until at least 40 entries so random picks vary
function expandPoolTo(n) {
    const base = QUESTION_POOL.slice();
    let id = Math.max(...base.map(q => q.id)) + 1;
    while (QUESTION_POOL.length < n) {
        const source = base[(Math.floor(Math.random() * base.length))];
        const copy = JSON.parse(JSON.stringify(source));
        copy.id = id++;
        // append small suffix to question so uniqueness
        copy.question = copy.question + ' (phiên bản ôn tập)';
        QUESTION_POOL.push(copy);
    }
}

expandPoolTo(40);

// Generate initial pre-quiz notes (mind map & tags)
try { if (typeof generatePrequizNotes === 'function') generatePrequizNotes(); } catch (e) { console.error('generatePrequizNotes init error', e); }

function shuffleArray(a) {
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

const startBtn = document.getElementById('start-quiz');
const quizForm = document.getElementById('quiz-form');
const questionsEl = document.getElementById('questions');
const submitBtn = document.getElementById('submit-quiz');
const resetBtn = document.getElementById('reset-quiz');
const backBtn = document.getElementById('back-btn');
const resultEl = document.getElementById('result');

let currentQuestions = [];

function pickRandomQuestions(count = 25) {
    const pool = shuffleArray(QUESTION_POOL.slice());
    const selection = pool.slice(0, Math.min(count, pool.length));
    // Return deep copies so we don't mutate the master pool, and shuffle options per question
    return selection.map(q => {
        const copy = JSON.parse(JSON.stringify(q));
        copy.options = shuffleArray(copy.options.slice());
        return copy;
    });
}

function renderQuestions(qs) {
    questionsEl.innerHTML = '';
    qs.forEach((q, idx) => {
        const qDiv = document.createElement('div');
        qDiv.className = 'p-4 bg-gray-50 rounded-lg border border-gray-100';
        qDiv.innerHTML = `
            <div class="mb-2"><strong>Q${idx + 1}.</strong> ${q.question}</div>
            <div class="grid gap-2 md:grid-cols-2">${q.options.map((opt, i) => `
                <label class="flex items-center gap-3 p-2 rounded-lg bg-white border border-gray-200 cursor-pointer">
                    <input type="radio" name="q_${idx}" value="${i}" class="accent-primary">
                    <span class="text-sm">${opt.text}</span>
                </label>
            `).join('')}</div>
        `;
        questionsEl.appendChild(qDiv);
    });
}

function startQuiz() {
    currentQuestions = pickRandomQuestions(25);
    renderQuestions(currentQuestions);
    startBtn.parentElement.classList.add('hidden');
    quizForm.classList.remove('hidden');
    resultEl.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function computeResult() {
    const answers = currentQuestions.map((q, idx) => {
        const chosen = document.querySelector(`input[name="q_${idx}"]:checked`);
        const chosenIndex = chosen ? parseInt(chosen.value, 10) : null;
        const correctIndex = q.options.findIndex(o => o.correct);
        return { chosenIndex, correctIndex };
    });

    let correctCount = 0;
    answers.forEach(a => { if (a.chosenIndex === a.correctIndex) correctCount++; });

    // Show score
    resultEl.classList.remove('hidden');
    resultEl.innerHTML = `\
        <div class="p-4 bg-primary/10 rounded-lg border border-primary/20">\
            <h3 class="text-lg font-bold text-primary-dark">Kết quả: ${correctCount} / ${currentQuestions.length}</h3>\
            <p class="text-sm text-slate-700">Điểm: ${Math.round((correctCount / currentQuestions.length) * 100)}%</p>\
        </div>\
    `;

    // Reveal correct answers (bold) and show which user chose (underline)
    // Iterate questions DOM to update labels
    currentQuestions.forEach((q, idx) => {
        const container = questionsEl.children[idx];
        const labels = container.querySelectorAll('label');
        labels.forEach((lab, i) => {
            const opt = q.options[i];
            lab.classList.remove('border-green-300');
            lab.classList.remove('ring-2');
            lab.style.fontWeight = 'normal';
            // bold the correct answer
            if (opt.correct) {
                lab.style.fontWeight = '700';
            }
            // underline user's choice
            const chosen = answers[idx].chosenIndex;
            if (chosen !== null && chosen === i) {
                lab.style.textDecoration = 'underline';
                if (opt.correct) {
                    lab.classList.add('ring-2');
                } else {
                    lab.classList.add('opacity-80');
                }
            }
            // disable inputs
            const input = lab.querySelector('input');
            input.disabled = true;
        });
    });

    // Save last score to localStorage
    localStorage.setItem('lastQuizScore', JSON.stringify({ score: correctCount, total: currentQuestions.length, timestamp: new Date().getTime() }));
}

function resetQuiz() {
    startBtn.parentElement.classList.remove('hidden');
    quizForm.classList.add('hidden');
    questionsEl.innerHTML = '';
    resultEl.classList.add('hidden');
}

startBtn.addEventListener('click', startQuiz);
submitBtn.addEventListener('click', computeResult);
resetBtn.addEventListener('click', () => { startQuiz(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
backBtn.addEventListener('click', () => { window.location.href = 'quiz.html'; });

// Expose a helper to load questions programmatically (e.g., from Quiz.pdf extraction)
window.loadQuestions = function (questionsArray) {
    // Expected format: [{question: '...', options: [{text: '...', correct: true}, ...]}, ...]
    // Replace current pool
    QUESTION_POOL.length = 0;
    questionsArray.forEach((q, i) => { q.id = i + 1; QUESTION_POOL.push(q); });
    expandPoolTo(40);
    // update pre-quiz notes/mind map after loading new questions
    try { if (typeof generatePrequizNotes === 'function') generatePrequizNotes(); } catch (e) { console.error('generatePrequizNotes error', e); }
};

// Generate mind-map / quick notes for pre-quiz review
function generatePrequizNotes() {
    try {
        const pool = QUESTION_POOL.slice();
        const stopwords = new Set(['và', 'của', 'là', 'những', 'để', 'trong', 'với', 'có', 'theo', 'sự', 'các', 'một', 'người', 'điều', 'được', 'vì', 'cho', 'như', 'khi', 'hoặc', 'đến', 'trên', 'ở', 'và', 'trong']);
        const counts = {};
        const nameCounts = {};
        pool.forEach(q => {
            const textAll = (q.question + ' ' + q.options.map(o => o.text).join(' '));
            // token counting (lowercase)
            const text = textAll.toLowerCase();
            const tokens = text.replace(/[^a-z0-9\u00C0-\u024Fạ-ỹ\s]/gi, ' ').split(/\s+/).filter(t => t && t.length > 2);
            tokens.forEach(t => { if (!stopwords.has(t)) counts[t] = (counts[t] || 0) + 1; });
            // detect capitalized names (approx)
            const nameMatches = textAll.match(/[A-ZÀ-Ỹ][a-zà-ỹ]{2,}/g);
            if (nameMatches) nameMatches.forEach(n => { nameCounts[n] = (nameCounts[n] || 0) + 1; });
        });
        const topKeywords = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8).map(e => e[0]);
        const topNames = Object.entries(nameCounts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(e => e[0]);

        // Populate tags
        const tagsEl = document.getElementById('note-tags');
        if (tagsEl) {
            tagsEl.innerHTML = '';
            topKeywords.forEach(t => {
                const chip = document.createElement('span');
                chip.className = 'px-2 py-1 bg-white border border-gray-200 rounded text-xs';
                chip.textContent = t;
                tagsEl.appendChild(chip);
            });
        }

        // Populate bullet notes
        const listEl = document.getElementById('note-list');
        if (listEl) {
            listEl.innerHTML = '';
            if (topKeywords.length) {
                const li1 = document.createElement('li'); li1.textContent = 'Từ khóa quan trọng: ' + topKeywords.join(', '); listEl.appendChild(li1);
                const li2 = document.createElement('li'); li2.textContent = 'Gợi ý ôn tập: tập trung vào định nghĩa và điểm khác nhau của: ' + topKeywords.slice(0, 3).join(', '); listEl.appendChild(li2);
                if (topNames.length) { const li3 = document.createElement('li'); li3.textContent = 'Nhân vật/tác giả xuất hiện: ' + topNames.join(', '); listEl.appendChild(li3); }
                const li4 = document.createElement('li'); li4.textContent = 'Mẹo: tìm từ khóa trùng giữa câu hỏi và lựa chọn để nhận diện đáp án.'; listEl.appendChild(li4);
            } else {
                const li = document.createElement('li'); li.textContent = 'Không đủ dữ liệu để sinh ghi chú.'; listEl.appendChild(li);
            }
        }

        // Update mind-map nodes to fixed laws with clear descriptions (Lượng-Chất, Mâu thuẫn, Phủ định của phủ định)
        const mind = document.getElementById('mind-map-review');
        const lawNodes = [
            { sel: 'left-top', label: 'Lượng–Chất', desc: 'Tích luỹ lượng dẫn tới thay đổi chất.' },
            { sel: 'left-bottom', label: 'Mâu thuẫn', desc: 'Đấu tranh của các mặt đối lập.' },
            { sel: 'right-top', label: 'Phủ định', desc: 'Lặp lại ở trình độ cao hơn.' },
            { sel: 'right-bottom', label: 'Thực tiễn', desc: 'Thực tiễn là tiêu chuẩn của chân lý.' }
        ];
        if (mind) {
            const center = mind.querySelector('.rounded-full');
            // Center node text is now static or could be updated if we added a specific class. 
            // For now, let's just leave the hardcoded HTML as the source of truth for "Quy luật", 
            // but if we *did* want to update it, we should use a specific class. 
            // The previous code was: spans[1].innerHTML = ... 
            // In new HTML: spans are nested differently.
            // Let's rely on the HTML being correct for the center node as it's static "Quy luật".
            // If we really need dynamic updates there, we'd add a class.
            // For safely, let's just skip the fragile span modification for the center node unless strictly needed.
            if (center) {
                center.title = 'Tổng quan: 3 quy luật cơ bản.';
            }

            // map the 4 visual nodes to the lawNodes definitions
            // map the 4 visual nodes to the lawNodes definitions
            lawNodes.forEach(nodeDef => {
                const el = mind.querySelector(`[data-node="${nodeDef.sel}"]`);
                if (!el) return;
                const labelEl = el.querySelector('.node-label');
                if (labelEl) labelEl.textContent = nodeDef.label;
                el.title = nodeDef.desc;
                el.setAttribute('data-desc', nodeDef.desc);
            });

            // add short helper text
            const topKeywordsStr = topKeywords && topKeywords.length ? (topKeywords[0]) : '';
            lawNodes.forEach(nodeDef => {
                const el = mind.querySelector(`[data-node="${nodeDef.sel}"]`);
                if (!el) return;
                let helper = el.querySelector('.node-helper');
                if (!helper) {
                    helper = document.createElement('div');
                    helper.className = 'node-helper text-[10px] text-slate-500 text-center leading-snug mt-1';
                    el.appendChild(helper);
                }
                helper.textContent = (nodeDef.desc.split('.')[0]) + (topKeywordsStr ? ' — ' + topKeywordsStr : '');
            });

            if (pdfStatus) pdfStatus.textContent = `Ghi chú ôn tập đã cập nhật (${QUESTION_POOL.length} câu).`;
        }

        const pdfStatus = document.getElementById('pdf-status');
        if (pdfStatus) pdfStatus.textContent = `Ghi chú ôn tập đã cập nhật (${pool.length} câu).`;
    } catch (err) {
        console.error('generatePrequizNotes error', err);
    }
}

// ---------------- Pre-quiz helpers ----------------
const pdfStatus = document.getElementById('pdf-status');
const refreshNotesBtn = document.getElementById('refresh-notes-btn');
if (refreshNotesBtn) refreshNotesBtn.addEventListener('click', () => { try { generatePrequizNotes(); } catch (e) { console.error(e); } });

// Try to fetch PDF by relative path (works when served via HTTP)
async function loadPdfFromRepo(url) {
    pdfStatus.textContent = 'Đang tải PDF...';
    try {
        const resp = await fetch(url);
        if (!resp.ok) throw new Error('Không thể tải PDF từ ' + url);
        const buf = await resp.arrayBuffer();
        parsePdfArrayBuffer(buf);
    } catch (err) {
        pdfStatus.textContent = 'Lỗi khi tải PDF: ' + err.message + ' — kiểm tra tệp Quiz.pdf hoặc phục vụ trang qua HTTP.';
        console.error(err);
    }
}

// Parse ArrayBuffer (PDF) using pdf.js and simple heuristics
async function parsePdfArrayBuffer(arrayBuffer) {
    pdfStatus.textContent = 'Đang phân tích PDF...';
    try {
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const lines = [];
        for (let p = 1; p <= pdf.numPages; p++) {
            const page = await pdf.getPage(p);
            const content = await page.getTextContent();
            // Group items by rounded Y coordinate so nearby text is combined into a line
            const byY = {};
            content.items.forEach(item => {
                const y = Math.round(item.transform[5]);
                if (!byY[y]) byY[y] = [];
                byY[y].push({ str: item.str, fontName: item.fontName });
            });
            const ys = Object.keys(byY).map(n => parseInt(n, 10)).sort((a, b) => b - a); // top to bottom
            ys.forEach(y => {
                const segs = byY[y];
                const text = segs.map(s => s.str).join(' ').replace(/\s+/g, ' ').trim();
                lines.push({ text, segs });
            });
        }

        // Heuristic grouping into questions and options
        const parsed = [];
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].text;
            // detect questions like: '1.' or starting with number and dot, or endings with '?'
            if (/^\d+\./.test(line) || /\?$/.test(line)) {
                // question text: remove leading number if present
                const qText = line.replace(/^\d+\.?\s*/, '').trim();
                const options = [];
                let j = i + 1;
                // collect options lines (labeled A. B. C. D. or next 4 lines)
                while (j < lines.length && options.length < 6) {
                    const t = lines[j].text;
                    if (/^\d+\./.test(t)) break; // next question
                    if (/^[A-D]\.|^[A-D]\)/i.test(t)) {
                        // labeled option
                        const labelRemoved = t.replace(/^[A-D]\.?\)?\s*/i, '').trim();
                        const segs = lines[j].segs;
                        const isBold = segs.some(s => /Bold/i.test(s.fontName || ''));
                        options.push({ text: labelRemoved, correct: isBold });
                        j++;
                        continue;
                    }
                    // If unlabeled but looks like short option, take it
                    if (t.length > 0 && t.length < 120 && /^[-–•\*]/.test(t)) {
                        const labelRemoved = t.replace(/^[-–•\*]\s*/, '').trim();
                        const isBold = lines[j].segs.some(s => /Bold/i.test(s.fontName || ''));
                        options.push({ text: labelRemoved, correct: isBold });
                        j++; continue;
                    }
                    // fallback: if next lines are not questions and we don't have options yet, gather up to 4 lines as options
                    if (options.length === 0 && j <= i + 4) {
                        const isBold = lines[j].segs.some(s => /Bold/i.test(s.fontName || ''));
                        options.push({ text: t, correct: isBold });
                        j++; continue;
                    }
                    break;
                }
                if (options.length >= 2) {
                    parsed.push({ question: qText, options });
                    i = j - 1; // advance
                }
            }
        }

        if (parsed.length === 0) {
            pdfStatus.textContent = 'Không phát hiện được câu hỏi theo định dạng. Vui lòng kiểm tra tài liệu nguồn hoặc định dạng PDF.';
            return;
        }

        // Normalize parsed options: if any question has 0 correct flags, attempt to find bold inside option chunks (already done), or leave as-is
        const normalized = parsed.map(q => {
            // ensure at least 2 options and set correct where font was bold;
            // if no bold found, we'll not set any correct and user must mark
            // But to be helpful, prefer first option as correct if none found (only if content clearly matches earlier sample)
            const hasCorrect = q.options.some(o => o.correct);
            if (!hasCorrect) {
                // try to detect trailing '(Đáp án: A)' patterns
                const lastLine = q.options[q.options.length - 1].text;
                const m = lastLine.match(/Đáp án[:\s]*([A-D])/i);
                if (m) {
                    const idx = m[1].toUpperCase().charCodeAt(0) - 65;
                    if (q.options[idx]) q.options[idx].correct = true;
                }
            }
            return { question: q.question, options: q.options.map(o => ({ text: o.text, correct: !!o.correct })) };
        });

        // Load into quiz
        window.loadQuestions(normalized);
        pdfStatus.textContent = `Đã nạp ${normalized.length} câu từ PDF (best-effort). Bấm 'Bắt đầu' để sinh 25 câu ngẫu nhiên.`;
    } catch (err) {
        pdfStatus.textContent = 'Lỗi khi phân tích PDF: ' + err.message;
        console.error(err);
    }
}

// ---------------- end PDF import ----------------


// If you want to pre-fill from a JSON file, you can call window.loadQuestions(...) after loading file.

// End of quiz.js
