const membersData = [
    { name: "Đặng Hoài Triệu", avatar: "assets/trieu.jpg", role: "Tiên cầm đầu", link: "trieu.html" },
    { name: "Phan Nguyễn Như Phúc", avatar: "assets/nphuc.jpg", role: "Tiên vai gãy", link: "phuc.html" },
    { name: "Dương Phạm Ánh Ngân", avatar: "assets/angan.jpg", role: "Tiên điên", link: "angan.html" },
    { name: "Lê Huỳnh Khánh Ngọc", avatar: "assets/lngoc.jpg", role: "Út Khỉ", link: "lngoc.html" },
    { name: "Dương Bảo Ngọc", avatar: "assets/bngoc.jpg", role: "Tiên Techna", link: "bngoc.html" },
    { name: "Huỳnh Thanh Mai", avatar: "assets/tmai.jpg", role: "Tiên thú", link: "tmai.html" }
];

const assignmentsData = [
    { title: "Bài 1: Làm quen với trí tuệ nhân tạo", topic: "Trí tuệ nhân tạo", description: "Tìm hiểu về trí tuệ nhân tạo", status: "Hoàn thành", statusClass: "status-done", author: "Nhóm 5", link: "Bai1.html" },
    { title: "Bài 3: Một số thiết bị mạng thông dụng", topic: "Mạng máy tính", description: "Tìm hiểu thiết bị mạng gia đình và kết nối di động.", status: "Hoàn thành", statusClass: "status-done", author: "Nhóm 5", link: "Bai3.html" },
    { title: "Bài 4: Giao thức mạng và tên miền", topic: "Giao thức & DNS", description: "Tìm hiểu giao thức gọi điện thoại, địa chỉ IP, DNS và lệnh ping.", status: "Hoàn thành", statusClass: "status-done", author: "Nhóm 5", link: "Bai4.html" },
    { title: "Bài 5: Thực hành chia sẻ tệp và thư mục", topic: "Thực hành mạng", description: "Chia sẻ thư mục quyền Read/Write giữa các máy tính.", status: "Hoàn thành", statusClass: "status-done", author: "Nhóm 5", link: "Bai5.html" },
    { title: "Bài 6: Giao tiếp trong không gian mạng", topic: "Đạo đức & Xã hội", description: "Trải nghiệm giao tiếp mạng và soạn thảo email ứng xử.", status: "Hoàn thành", statusClass: "status-done", author: "Nhóm 5", link: "Bai6.html" },
    { title: "Bài 7: Thực hành tạo trang web đầu tiên", topic: "HTML Cơ bản", description: "Xây dựng trang web đầu tiên với thẻ img và văn bản.", status: "Hoàn thành", statusClass: "status-done", author: "Nhóm 5", link: "Bai7.html" },
    { title: "Bài 8: Định dạng văn bản trên trang web", topic: "HTML & CSS", description: "Thực hành các thẻ định dạng văn bản strong, em và màu sắc chữ.", status: "Hoàn thành", statusClass: "status-done", author: "Nhóm 5", link: "Bai8.html" },
    { title: "Bài 9: Tạo bảng trong trang web", topic: "HTML & CSS Table", description: "Thực hành sử dụng thuộc tính style tạo viền và gộp ô cho bảng.", status: "Hoàn thành", statusClass: "status-done", author: "Nhóm 5", link: "Bai9.html" },
    { title: "Bài 10: Liên kết trang web", topic: "HTML Links", description: "Thực hành tạo liên kết nội bộ và liên kết ngoài (Facebook).", status: "Hoàn thành", statusClass: "status-done", author: "Nhóm 5", link: "Bai10.html" },
    { title: "Bài 11: Tạo khung nội tuyến và liên kết đa phương tiện", topic: "HTML Iframe & Media", description: "Tính tỉ lệ kích thước ảnh và nhúng khung YouTube vào trang web.", status: "Hoàn thành", statusClass: "status-done", author: "Nhóm 5", link: "Bai11.html" }
];

const presentationsData = [
    { title: "Chủ đề 1: ...", topic: "?", description: "...", status: "Chưa chuẩn bị", statusClass: "status-doing", author: "6 bà tiên", link: "#" },
    { title: "Chủ đề 2: ...", topic: "?", description: "...", status: "Chưa chuẩn bị", statusClass: "status-doing", author: "6 bà tiên", link: "#" }
];

document.addEventListener("DOMContentLoaded", () => {
    // 1. Hiệu ứng chuột & âm thanh click
    const symbols = ["⭐", "✨", "💖", "💫"];
    document.addEventListener("mousemove", (e) => {
        if (Math.random() < 0.15) {
            const span = document.createElement("span");
            span.className = "cursor-particle";
            span.innerText = symbols[Math.floor(Math.random() * symbols.length)];
            span.style.left = e.pageX + "px";
            span.style.top = e.pageY + "px";
            span.style.position = "absolute";
            span.style.fontSize = "14px";
            span.style.pointerEvents = "none";
            span.style.zIndex = "9999";
            span.style.transition = "transform 0.8s ease, opacity 0.8s ease";
            document.body.appendChild(span);

            setTimeout(() => {
                span.style.transform = `translate(${(Math.random() - 0.5) * 50}px, ${-50 - Math.random() * 30}px) scale(0.5)`;
                span.style.opacity = "0";
            }, 20);

            setTimeout(() => span.remove(), 800);
        }
    });

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const audioCtx = AudioContextClass ? new AudioContextClass() : null;

    function playClickSound() {
        if (!audioCtx) return;
        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 0.08);

        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.08);
    }

    document.addEventListener("click", (e) => {
        if (e.target.closest("button, a")) {
            playClickSound();
        }
    });

    // 2. Chuyển đổi tab Navigation
    const navButtons = document.querySelectorAll(".nav-btn");
    const sections = document.querySelectorAll(".content-section");

    navButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            navButtons.forEach((b) => b.classList.remove("active"));
            sections.forEach((s) => s.classList.remove("active"));

            btn.classList.add("active");
            const targetId = btn.getAttribute("data-target");
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add("active");
            }
        });
    });

    // 3. Render Thành viên
    const membersContainer = document.getElementById("members-container");
    if (membersContainer) {
        membersContainer.innerHTML = membersData.map((m) => `
            <div class="member-card">
                <div class="avatar-wrapper">
                    <img src="${m.avatar}" alt="${m.name}" onerror="this.onerror=null; this.src='https://via.placeholder.com/150/ffef5a/14704f?text=PIXEL';">
                </div>
                <div class="member-name">${m.name}</div>
                <span class="member-role">${m.role}</span>
                <div style="margin-top: 15px;">
                    <a href="${m.link}" class="retro-btn" style="display: inline-block; font-size: 0.82rem; padding: 5px 14px;">📖 Xem tiểu sử</a>
                </div>
            </div>
        `).join("");
    }

    // 4. Render Bài tập
    const assignmentsContainer = document.getElementById("assignments-container");
    function renderAssignments(filter = "") {
        if (!assignmentsContainer) return;
        const filtered = assignmentsData.filter((a) => a.title.toLowerCase().includes(filter.toLowerCase()));
        assignmentsContainer.innerHTML = filtered.length ? filtered.map((a) => `
            <div class="retro-card">
                <div>
                    <div class="card-header-info">
                        <span class="card-tag">${a.topic}</span>
                        <span class="card-status ${a.statusClass}">${a.status}</span>
                    </div>
                    <h3>${a.title}</h3>
                    <p>${a.description}</p>
                </div>
                <div class="card-footer-action">
                    <span class="author-tag">👤 ${a.author}</span>
                    <a href="${a.link}" class="retro-btn">Xem chi tiết</a>
                </div>
            </div>
        `).join("") : `<p style="grid-column: 1/-1; text-align: center; color: #666;">Không tìm thấy bài tập phù hợp.</p>`;
    }
    renderAssignments();

    const searchAssignmentInput = document.getElementById("search-assignment");
    if (searchAssignmentInput) {
        searchAssignmentInput.addEventListener("input", (e) => {
            renderAssignments(e.target.value);
        });
    }

    // 5. Render Thuyết trình
    const presentationsContainer = document.getElementById("presentations-container");
    function renderPresentations(filter = "") {
        if (!presentationsContainer) return;
        const filtered = presentationsData.filter((p) => p.title.toLowerCase().includes(filter.toLowerCase()));
        presentationsContainer.innerHTML = filtered.length ? filtered.map((p) => `
            <div class="retro-card">
                <div>
                    <div class="card-header-info">
                        <span class="card-tag">${p.topic}</span>
                        <span class="card-status ${p.statusClass}">${p.status}</span>
                    </div>
                    <h3>${p.title}</h3>
                    <p>${p.description}</p>
                </div>
                <div class="card-footer-action">
                    <span class="author-tag">👤 ${p.author}</span>
                    <a href="${p.link}" class="retro-btn">Xem Slide</a>
                </div>
            </div>
        `).join("") : `<p style="grid-column: 1/-1; text-align: center; color: #666;">Không tìm thấy bài thuyết trình phù hợp.</p>`;
    }
    renderPresentations();

    const searchPresentationInput = document.getElementById("search-presentation");
    if (searchPresentationInput) {
        searchPresentationInput.addEventListener("input", (e) => {
            renderPresentations(e.target.value);
        });
    }

    // 6. Sổ lưu bút
    const guestbookForm = document.getElementById("guestbook-form");
    const messagesList = document.getElementById("messages-list");
    let savedMessages = [];

    try {
        savedMessages = JSON.parse(localStorage.getItem("pixel_guestbook")) || [
            { name: "Người đẹp nhất hành tinh", text: "Trang web nhóm này còn đẹp hơn cả tôi nữa!!!", time: "Hôm nay" }
        ];
    } catch (err) {
        savedMessages = [
            { name: "Your name ~~~", text: "Vì trang web quá tuỵt vời nên bạn gửi lời xin chúng tui chỉ dạy", time: "Hôm nay" }
        ];
    }

    function renderMessages() {
        if (!messagesList) return;
        messagesList.innerHTML = savedMessages.map((m) => `
            <div style="background: #fff; border: 2px solid #14704f; padding: 10px; border-radius: 6px; box-shadow: 2px 2px 0px rgba(20,112,79,0.2);">
                <strong style="color: #00a0b5;">👤 ${m.name}</strong> <span style="font-size: 0.75rem; color: #888; float: right;">${m.time}</span>
                <p style="margin-top: 5px; font-size: 0.95rem; color: #333;">${m.text}</p>
            </div>
        `).join("");
    }
    renderMessages();

    if (guestbookForm) {
        guestbookForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const nameInput = document.getElementById("guest-name");
            const msgInput = document.getElementById("guest-msg");
            const name = nameInput ? nameInput.value.trim() : "";
            const text = msgInput ? msgInput.value.trim() : "";
            if (name && text) {
                savedMessages.unshift({ name, text, time: new Date().toLocaleDateString("vi-VN") });
                try {
                    localStorage.setItem("pixel_guestbook", JSON.stringify(savedMessages));
                } catch (err) {
                    // Bỏ qua lỗi lưu trữ nếu trình duyệt chặn
                }
                renderMessages();
                guestbookForm.reset();
            }
        });
    }

    // --- 7. Mini-game Gõ Chữ Retro (Type Rush - Kho từ lớn & Chống lặp) ---
    const gameContainer = document.getElementById("game-canvas-container");
    const scoreDisplay = document.getElementById("game-score");
    const startBtn = document.getElementById("start-game-btn");

    // Ẩn giỏ & vật rơi cũ nếu còn tồn tại trong HTML
    const oldBasket = document.getElementById("player-basket");
    const oldItem = document.getElementById("falling-item");
    if (oldBasket) oldBasket.style.display = "none";
    if (oldItem) oldItem.style.display = "none";

    const wordBank = [
        // Thuật ngữ Tin học 12 / Web / AI
        "iframe", "embed", "pixel", "retro", "syntaxerror", "localhost",
        "localstorage", "hyperlink", "protocol", "domain", "browser",
        "responsive", "viewport", "thumbnail", "fullscreen", "audio",
        "machinelearning", "chatbot", "assistant", "algorithm", "database",
        "index", "script", "github", "commit", "deploy", "console", "debug",
        "404", "html", "css", "dns", "ping", "nlp", "siri", "alexa",
        // Từ khóa vui nhộn & thành viên Sáu bà tiên
        "sau ba tien", "tien cam dau", "tien vai gay", "tien dien",
        "tien thu", "tien cong nghe", "tecna", "ut khi", "phucphan",
        "hoai trieu", "anh ngan", "khanh ngoc", "bao ngoc", "thanh mai",
        "doc than vui tinh", "yeu anh nhat tren doi", "chuyen gioi nu pkl",
        "choay that choay", "cute pho mai que", "nhung chuong trinh hay"
    ];

    let wordDeck = [];
    let currentWord = "";
    let lastWord = "";
    let score = 0;
    let combo = 0;
    let timeLeft = 45; // Tổng thời gian 1 ván (giây)
    let wordTimeLeft = 6; // Thời gian cho từng từ (giây)
    let isTypingPlaying = false;
    let gameTimerId = null;

    // Tạo giao diện Type Rush bên trong khung game
    let typeArena = document.getElementById("type-rush-arena");
    if (!typeArena && gameContainer) {
        gameContainer.style.display = "flex";
        gameContainer.style.flexDirection = "column";
        gameContainer.style.justifyContent = "center";
        gameContainer.style.alignItems = "center";
        gameContainer.style.padding = "16px";
        gameContainer.style.gap = "10px";

        typeArena = document.createElement("div");
        typeArena.id = "type-rush-arena";
        typeArena.style.cssText = "width:100%;max-width:520px;text-align:center;background:#ffffff;border:3px solid #14704f;border-radius:10px;padding:16px;box-shadow:3px 3px 0px #14704f;";
        typeArena.innerHTML = `
            <div style="display:flex;justify-content:space-between;font-weight:700;font-size:0.9rem;color:#00a0b5;margin-bottom:8px;">
                <span id="tr-round-time">⏱️ Giờ: 45s</span>
                <span id="tr-combo">🔥 Combo: x0</span>
                <span id="tr-word-bar">⏳ Từ: 6.0s</span>
            </div>
            <div id="tr-target-word" style="font-family:'VT323',monospace;font-size:2.2rem;letter-spacing:2px;color:#14704f;background:#ffef5a;border:2px solid #14704f;border-radius:8px;padding:8px 12px;margin-bottom:10px;word-break:break-word;">
                NHẤN BẮT ĐẦU ĐỂ GÕ CHỮ
            </div>
            <input
                id="tr-input"
                type="text"
                autocomplete="off"
                autocorrect="off"
                autocapitalize="off"
                spellcheck="false"
                placeholder="Gõ từ hiển thị ở trên rồi nhấn Enter (hoặc gõ đúng là ăn điểm)..."
                disabled
                style="width:100%;padding:10px 12px;font-size:1rem;font-family:'Quicksand',sans-serif;font-weight:700;border:2px solid #14704f;border-radius:8px;color:#14704f;outline:none;"
            />
            <div id="tr-feedback" style="margin-top:8px;min-height:22px;font-size:0.9rem;font-weight:700;color:#14704f;"></div>
        `;
        gameContainer.appendChild(typeArena);
    }

    const roundTimeEl = document.getElementById("tr-round-time");
    const comboEl = document.getElementById("tr-combo");
    const wordBarEl = document.getElementById("tr-word-bar");
    const targetWordEl = document.getElementById("tr-target-word");
    const inputEl = document.getElementById("tr-input");
    const feedbackEl = document.getElementById("tr-feedback");

    function refillDeck() {
        wordDeck = [...wordBank];
        for (let i = wordDeck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [wordDeck[i], wordDeck[j]] = [wordDeck[j], wordDeck[i]];
        }
        // Tránh từ đầu tiên của bộ mới trùng từ vừa chơi xong
        if (wordDeck.length > 1 && wordDeck[wordDeck.length - 1] === lastWord) {
            const swapIdx = Math.floor(Math.random() * (wordDeck.length - 1));
            [wordDeck[wordDeck.length - 1], wordDeck[swapIdx]] = [wordDeck[swapIdx], wordDeck[wordDeck.length - 1]];
        }
    }

    function pickNextWord() {
        if (wordDeck.length === 0) {
            refillDeck();
        }
        currentWord = wordDeck.pop();
        lastWord = currentWord;
        if (targetWordEl) targetWordEl.innerText = currentWord;
        if (inputEl) {
            inputEl.value = "";
            inputEl.focus();
        }
        // Từ dài cho thêm chút thời gian
        wordTimeLeft = Math.min(8.5, Math.max(4.0, 3.8 + currentWord.length * 0.22));
    }

    function updateTypeHud() {
        if (roundTimeEl) roundTimeEl.innerText = `⏱️ Giờ: ${Math.ceil(timeLeft)}s`;
        if (comboEl) comboEl.innerText = `🔥 Combo: x${combo}`;
        if (wordBarEl) wordBarEl.innerText = `⏳ Từ: ${Math.max(0, wordTimeLeft).toFixed(1)}s`;
        if (scoreDisplay) scoreDisplay.innerText = score;
    }

    function finishTypeRush() {
        isTypingPlaying = false;
        if (gameTimerId) {
            clearInterval(gameTimerId);
            gameTimerId = null;
        }
        if (inputEl) {
            inputEl.disabled = true;
        }
        if (targetWordEl) {
            targetWordEl.innerText = `HẾT GIỜ! TỔNG ĐIỂM: ${score}`;
        }
        if (feedbackEl) {
            feedbackEl.style.color = "#00a0b5";
            feedbackEl.innerText = `Combo cao nhất lượt này: x${combo}. Bấm nút bên dưới để chơi ván mới!`;
        }
        if (startBtn) {
            startBtn.innerText = "🔄 Chơi lại Type Rush";
            startBtn.style.display = "inline-block";
        }
    }

    function handleCorrectWord() {
        combo += 1;
        const lengthBonus = Math.max(10, currentWord.length * 3);
        const comboBonus = combo >= 2 ? (combo - 1) * 5 : 0;
        score += lengthBonus + comboBonus;
        // Cộng thưởng nhẹ 0.8s vào tổng giờ khi gõ trúng
        timeLeft = Math.min(60, timeLeft + 0.8);

        if (feedbackEl) {
            feedbackEl.style.color = "#14704f";
            feedbackEl.innerText = `✨ Chuẩn! +${lengthBonus + comboBonus} điểm (từ "${currentWord}")`;
        }
        pickNextWord();
        updateTypeHud();
    }

    if (inputEl) {
        inputEl.addEventListener("input", () => {
            if (!isTypingPlaying) return;
            const typed = inputEl.value.trim().toLowerCase();
            if (typed === currentWord.toLowerCase()) {
                handleCorrectWord();
            }
        });

        inputEl.addEventListener("keydown", (e) => {
            if (!isTypingPlaying) return;
            if (e.key === "Enter") {
                e.preventDefault();
                const typed = inputEl.value.trim().toLowerCase();
                if (typed === currentWord.toLowerCase()) {
                    handleCorrectWord();
                } else {
                    combo = 0;
                    if (feedbackEl) {
                        feedbackEl.style.color = "#d9387a";
                        feedbackEl.innerText = `❌ Chưa khớp "${currentWord}", đổi từ khác nhé!`;
                    }
                    pickNextWord();
                    updateTypeHud();
                }
            }
        });
    }

    if (startBtn && typeArena) {
        startBtn.addEventListener("click", () => {
            if (isTypingPlaying) return;
            isTypingPlaying = true;
            score = 0;
            combo = 0;
            timeLeft = 45;
            lastWord = "";
            refillDeck();
            pickNextWord();
            updateTypeHud();

            if (inputEl) {
                inputEl.disabled = false;
                inputEl.focus();
            }
            if (feedbackEl) {
                feedbackEl.style.color = "#14704f";
                feedbackEl.innerText = "Gõ đúng chữ trên khung màu vàng để ghi điểm!";
            }
            startBtn.style.display = "none";

            if (gameTimerId) clearInterval(gameTimerId);
            const tickMs = 100;
            gameTimerId = setInterval(() => {
                if (!isTypingPlaying) return;
                timeLeft -= tickMs / 1000;
                wordTimeLeft -= tickMs / 1000;

                if (wordTimeLeft <= 0) {
                    combo = 0;
                    if (feedbackEl) {
                        feedbackEl.style.color = "#d9387a";
                        feedbackEl.innerText = `⏰ Hết giờ từ "${currentWord}"! Sang từ mới...`;
                    }
                    pickNextWord();
                }

                updateTypeHud();

                if (timeLeft <= 0) {
                    timeLeft = 0;
                    updateTypeHud();
                    finishTypeRush();
                }
            }, tickMs);
        });
    }

    // 8. Cập nhật Thống kê tự động
    const statMembers = document.getElementById("stat-members");
    const statAssignments = document.getElementById("stat-assignments");
    const statPresentations = document.getElementById("stat-presentations");

    if (statMembers) statMembers.innerText = membersData.length;
    if (statAssignments) statAssignments.innerText = assignmentsData.length;
    if (statPresentations) statPresentations.innerText = presentationsData.length;
});
