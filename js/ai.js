(function () {
    "use strict";

    var LOCALES = {
        RU: {
            title: "Acessor — AI // использование",
            identify: "> ./ai --usage --disclose",
            hero: "AI // МОЙ WORKFLOW",
            bio: "Публичное раскрытие того, как я использую AI в работе, и моя позиция по текущему дискурсу вокруг AI.",
            disclosure_h: "РАСКРЫТИЕ // ai.config",
            disclosure_list: "- Я использую ИИ в своём ежедневном workflow и публично это раскрываю: никаких скрытых AI-ассистентов в моих проектах и публикациях.\n- Приватно я работаю с локальными open-weight моделями и активно поддерживаю open-source экосистему: скачиваю, тестирую, дообучаю и применяю в реальных задачах всё, что распространяется свободно.\n- Облачные проприетарные сервисы — точечно, когда они объективно лучше; по умолчанию — локальный инференс на своём железе.",
            experience_h: "ОПЫТ // 8 лет в разработке — и всё равно с AI",
            experience_list: "8 лет профессиональной разработки: C#, C/C++, Java, реверс-инжиниринг и низкоуровневый код. Мой выбор AI — осознанный: я использую нейросети потому что они дают конкретные преимущества — скорость итераций, больший объём решаемых задач, более чистый код и всё то, что руками слишком долго делается.\n\nВ AI я с ноября 2026. Всё началось с коллеги: он рассказал, насколько уже прокачалась агентная AI. Я решил проверить её на реальных задачах — и результаты меня впечатлили. С тех пор агентный workflow стал частью моего ежедневного процесса.",
            position_h: "ПОЗИЦИЯ // почему AI-хейт — это самообман",
            position_list: "1. Жадность, а не забота о качестве.\nТе, кто демонизирует AI, по сути хотят закрепить монополию на собственный навык и выставить баснословные ценники за свою работу. Их злость — это страх быть заменёнными. Артисты — классический пример: вместо принятия нового инструмента они воюют с ним, потому что он размывает их эксклюзивность.\n\n2. Обучение ≠ кража.\nМодель учится тем же способом, как человек: изучает референсы и книги, обобщает паттерны. Архитектура современных LLM восходит к тому, как устроены настоящие нейронные сети. Это не копирование — это машинное обучение.\n\n3. Современные LLM — это реальный инструмент.\nВключая open-weight модели, они способны работать над крупными проектами, рефакторить и писать код точнее и чище, чем средний разработчик. Они повышают продуктивность, не вредят экологии (если запускаются локально) и не заперты за пейволом. Это безграничные возможности для разработчиков и обычных людей, которые хотят воплощать свои идеи в жизнь.",
            back: "вернуться на главную"
        },
        EN: {
            title: "Acessor — AI // usage",
            identify: "> ./ai --usage --disclose",
            hero: "AI // MY WORKFLOW",
            bio: "A public disclosure of how I use AI in my work, which models I back — and my position on the current AI discourse.",
            disclosure_h: "DISCLOSURE // ai.config",
            disclosure_list: "- I use AI in my daily workflow and I disclose it publicly: no hidden AI assistants in my projects or publications.\n- Privately I run local open-weight models and actively back the open-source ecosystem: I download, test, fine-tune and apply in real tasks everything that is freely released.\n- Proprietary cloud services — only case by case when they are objectively better; by default, local inference on my own hardware.",
            experience_h: "EXPERIENCE // 8 years of code — and still all-in on AI",
            experience_list: "Eight years of professional development: C#, C/C++, Java, reverse engineering and low-level code. My choice of AI is deliberate: I use neural networks because they offer concrete advantages — iteration speed, a larger volume of tasks I can take on, cleaner code, and everything that takes too long to do by hand.\n\nI've been using AI since November 2026. It started with a colleague telling me how far agentic AI had come. I decided to test it on real tasks — and the results genuinely impressed me. Since then the agentic workflow has been part of my daily process.",
            position_h: "POSITION // why AI hate is self-deception",
            position_list: "1. Gatekeeping, not craft.\nPeople who demonize AI essentially want to lock a monopoly on their own skill and charge absurd prices for their work. Their anger is the fear of being replaced. Artists are the classic case: instead of adopting a new tool they wage war on it, because it erodes their exclusivity.\n\n2. Training ≠ stealing.\nA model learns the same way a human does: it studies references and books and generalizes patterns. Modern LLM architectures descend from how real neural networks work. This is not copying — it is machine learning.\n\n3. Modern LLMs are a real tool.\nIncluding open-weight models, they can carry large projects, refactor and write code that is cleaner and more accurate than an average developer's. They boost productivity, don't harm the environment (when run locally) and aren't locked behind a paywall. They offer unlimited possibilities for developers and ordinary people who want to bring their ideas to life.",
            back: "back to home"
        }
    };

    var lang = /ru/i.test(navigator.language || "") ? "RU" : "EN";
    var beep = new Audio("assets/beep.mp3");

    function $(id) { return document.getElementById(id); }

    function setText(id, text) {
        var el = $(id);
        if (el) el.textContent = text;
    }

    function applyLang() {
        var dict = LOCALES[lang];
        if (!dict) return;
        document.documentElement.lang = lang.toLowerCase();
        document.title = dict.title;
        setText("identify", dict.identify);
        var title = $("title");
        if (title) {
            title.setAttribute("data-text", dict.hero);
            title.textContent = dict.hero;
        }
        setText("bio", dict.bio);
        setText("disclosure_h", dict.disclosure_h);
        setText("disclosure_list", dict.disclosure_list);
        setText("experience_h", dict.experience_h);
        setText("experience_list", dict.experience_list);
        setText("position_h", dict.position_h);
        setText("position_list", dict.position_list);
        setText("back_link", dict.back);
    }

    /* ---------- boot sequence (spec-aware, dmesg-style) ---------- */

    function detectGpu() {
        try {
            var c = document.createElement("canvas");
            var gl = c.getContext("webgl") || c.getContext("experimental-webgl");
            if (!gl) return null;
            var dbg = gl.getExtension("WEBGL_debug_renderer_info");
            if (!dbg) return null;
            var r = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
            return r && String(r).length < 80 ? String(r) : null;
        } catch (e) { return null; }
    }

    function buildBootLines() {
        var ua = navigator.userAgent || "";
        var os = "Linux", arch = "x86_64";
        if (/Android/i.test(ua)) {
            os = "Android " + (ua.match(/Android\s+([0-9.]+)/i) || [, ""])[1];
            arch = /aarch64|arm/i.test(ua) ? "aarch64" : "x86_64";
        } else if (/Windows/i.test(ua)) {
            os = "Windows NT " + (ua.match(/Windows NT\s+([0-9.]+)/i) || [, "10.0"])[1];
            arch = /WOW64|Win64|x64/i.test(ua) ? "x86_64" : "x86";
        } else if (/Macintosh|Mac OS X/i.test(ua)) {
            os = "macOS (Darwin/XNU)";
            arch = /Apple/i.test(ua) ? "aarch64" : "x86_64";
        } else if (/Linux/i.test(ua)) {
            os = "Linux";
            arch = /aarch64|arm64/i.test(ua) ? "aarch64" : (/x86_64|i686/i.test(ua) ? "x86_64" : "x86");
        }

        var cores = navigator.hardwareConcurrency || 4;
        var ramMb = (navigator.deviceMemory || 8) * 1024;
        var w = screen.width || 1920, h = screen.height || 1080;
        var dpr = window.devicePixelRatio || 1;
        var gpu = detectGpu();

        var lines = [];
        lines.push("[0.000000] " + os + " kernel 6.8.0-generic (gcc 13.2.1) #" + cores + " SMP PREEMPT_DYNAMIC " + arch);
        lines.push("[0.000000] Command line: BOOT_IMAGE=/boot/vmlinuz root=UUID=8f3a2c1e ro quiet");
        lines.push("[0.004121] CPU0: " + cores + " cores online, microcode updated");
        lines.push("[0.018874] Memory: " + ramMb + "M available, " + Math.round(ramMb * 0.02) + "M reserved, 2 hugepages");
        lines.push("[0.104512] EXT4-fs (nvme0n1p2): mounted filesystem with ordered data mode");
        if (gpu) lines.push("[0.152330] GPU: " + gpu + " initialized");
        lines.push("[0.231884] Display: framebuffer " + w + "x" + h + " @" + dpr.toFixed(2) + "x, 60Hz");
        lines.push("[0.412007] usb 1-1: New USB device found, idVendor=0ac3, idProduct=0r55");
        lines.push("[0.521007] eth0: link up, 1000 Mbps full duplex, IPv6 addrconf done");
        lines.push("[0.688113] systemd[1]: Reached target Multi-User System.");
        lines.push("[0.912445] iptables: trace = 0 packets logged, conntrack entries = 0");
        lines.push("[1.204877] mask.so: loading ai.disclosure module, transparency = 100%");
        lines.push("[1.445001] >> SYSTEM ONLINE. NO IDENTITIES. ONLY DATA. FREEDOM.");
        lines.push("");
        return lines;
    }

    function safeSession(key, value) {
        try {
            if (value === undefined) return window.sessionStorage.getItem(key);
            window.sessionStorage.setItem(key, value);
        } catch (e) { return null; }
        return null;
    }

    function runBoot() {
        var pre = $("bootText");
        var boot = $("boot");
        if (!pre || !boot) return;
        var full = buildBootLines().join("\n") + "\n";
        var typing = true;

        function finish() {
            if (typing) return;
            boot.classList.add("done");
            document.body.classList.add("booted");
            window.setTimeout(function () { boot.style.display = "none"; }, 300);
        }

        var reduceMotion = window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var skipBoot = reduceMotion ||
            new URLSearchParams(window.location.search).has("noboot") ||
            safeSession("AC_BOOTED") === "1";
        if (skipBoot) {
            pre.textContent = full;
            document.body.classList.add("instant");
            typing = false;
            finish();
            safeSession("AC_BOOTED", "1");
            return;
        }

        var DURATION = 900;
        var start = 0;

        function step(ts) {
            if (!start) start = ts;
            var progress = Math.min(1, (ts - start) / DURATION);
            pre.textContent = full.slice(0, Math.floor(full.length * progress));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                pre.textContent = full;
                typing = false;
                window.setTimeout(finish, 150);
            }
        }
        window.requestAnimationFrame(step);

        var skip = function () {
            pre.textContent = full;
            typing = false;
            finish();
            document.removeEventListener("keydown", skip);
            boot.removeEventListener("click", skip);
        };
        document.addEventListener("keydown", skip);
        boot.addEventListener("click", skip);
    }

    /* ---------- screen cursor ---------- */

    function initCursor() {
        if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        var el = $("screenCursor");
        if (!el) return;

        document.documentElement.classList.add("custom-cursor");

        var raf = 0;
        var px = 0, py = 0;
        var visible = false;
        var lastTarget = null;
        var hover = false;
        var appliedHover = false;

        function render() {
            raf = 0;
            el.style.transform = "translate3d(" + (px - 3) + "px," + (py - 1) + "px,0)";
            if (hover !== appliedHover) {
                appliedHover = hover;
                el.classList.toggle("hover", hover);
            }
        }

        document.addEventListener("pointermove", function (e) {
            if (e.pointerType && e.pointerType !== "mouse") return;
            px = e.clientX;
            py = e.clientY;

            if (!visible) {
                visible = true;
                el.classList.add("visible");
            }

            if (e.target !== lastTarget) {
                lastTarget = e.target;
                var node = e.target && e.target.nodeType === 1 ? e.target : (e.target && e.target.parentElement);
                hover = Boolean(node && node.closest && node.closest('a, button, input, [role="button"]'));
            }

            if (!raf) raf = window.requestAnimationFrame(render);
        }, { passive: true });

        document.addEventListener("pointerdown", function (e) {
            if (!e.pointerType || e.pointerType === "mouse") el.classList.add("clicking");
        }, { passive: true });

        document.addEventListener("pointerup", function (e) {
            if (!e.pointerType || e.pointerType === "mouse") el.classList.remove("clicking");
        }, { passive: true });

        function hide() {
            visible = false;
            el.classList.remove("visible", "clicking");
        }

        document.addEventListener("mouseleave", hide);
        window.addEventListener("blur", hide);
    }

    /* ---------- bezel geometry (SVG redrawn on resize, never stretched) ---------- */

    var bzFrame = document.getElementById("bzFrame");
    var bzSheen = document.getElementById("bzSheen");
    var bzRim = document.getElementById("bzRim");

    function sizeBezel() {
        var w = window.innerWidth;
        var h = window.innerHeight;
        var wall = Math.max(10, Math.min(20, Math.round(w * 0.0125)));
        var radius = Math.max(14, Math.min(24, Math.round(w * 0.018)));
        document.documentElement.style.setProperty("--bezel-wall", wall + "px");
        document.documentElement.style.setProperty("--bezel-radius", radius + "px");

        var x2 = w - wall;
        var y2 = h - wall;
        var hole =
            "M" + (wall + radius) + " " + wall +
            "H" + (x2 - radius) +
            "A" + radius + " " + radius + " 0 0 1 " + x2 + " " + (wall + radius) +
            "V" + (y2 - radius) +
            "A" + radius + " " + radius + " 0 0 1 " + (x2 - radius) + " " + y2 +
            "H" + (wall + radius) +
            "A" + radius + " " + radius + " 0 0 1 " + wall + " " + (y2 - radius) +
            "V" + (wall + radius) +
            "A" + radius + " " + radius + " 0 0 1 " + (wall + radius) + " " + wall +
            "Z";
        var frame = "M0 0H" + w + "V" + h + "H0Z" + hole;
        bzFrame.setAttribute("d", frame);
        bzSheen.setAttribute("d", frame);
        bzRim.setAttribute("d", hole);
    }

    var bezelQueued = false;
    window.addEventListener("resize", function () {
        if (bezelQueued) return;
        bezelQueued = true;
        window.requestAnimationFrame(function () {
            bezelQueued = false;
            sizeBezel();
        });
    });

    function initLangButtons() {
        var buttons = document.querySelectorAll("#langs button");
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener("click", function () {
                lang = this.getAttribute("data-lang");
                var played = beep.play();
                if (played && played.catch) played.catch(function () {});
                var buttons2 = document.querySelectorAll("#langs button");
                for (var j = 0; j < buttons2.length; j++) {
                    buttons2[j].classList.toggle("active", buttons2[j].getAttribute("data-lang") === lang);
                }
                applyLang();
            });
        }
    }

    window.addEventListener("DOMContentLoaded", function () {
        var buttons = document.querySelectorAll("#langs button");
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].classList.toggle("active", buttons[i].getAttribute("data-lang") === lang);
        }
        initLangButtons();
        applyLang();
        runBoot();
        sizeBezel();
        initCursor();
    });
})();
