(function () {
    "use strict";

    var LOCALES = {
        RU: {
            title: "Acessor — root@acessor",
            identify: "> ./identify --user",
            bio: "Разработчик: C#, C/C++, Java. Специалист по реверс-инжинирингу и анализу ПО. Автор модов для игр, чит-клиентов и низкоуровневого софта. Специалист по информационной безопасности. Дизайнер.",
            about: "ОБО МНЕ // whoami",
            about_list: "- Языки: русский (родной), английский (свободный). Базовое понимание: французский, белорусский\n\n- Глубокое понимание архитектуры ЭВМ; уверенная работа в Windows, Linux и Android, включая их специфику\n\n- Профильная разработка на C#, C/C++, Java; JS, Python, Web (HTML, JS, CSS) и другие языки — по мере необходимости\n\n- Более {years} лет практики в разработке ПО\n\n- Реверс-инжиниринг, прикладная криптография, взлом ПО\n\n- Профессиональная обработка фото и видео, дизайн и монтаж\n\n- Исследование и файнтюн LLM: запуск и оптимизация моделей на потребительском железе, глубокое понимание движков инференса (llama.cpp, vLLM, ExLlama и др.)",
            ai_h: "AI: ИСПОЛЬЗОВАНИЕ И ПОЗИЦИЯ",
            ai_link: "AI: использование и позиция",
            contacts: "КОНТАКТЫ // connect",
            projects: "ПРОЕКТЫ // ls ./projects",
            loading: "> загрузка репозиториев...",
            error: "> error: не удалось загрузить проекты. Попробуйте перезагрузить страницу.",
            status: "STATUS: ONLINE"
        },
        EN: {
            title: "Acessor — root@acessor",
            identify: "> ./identify --user",
            bio: "Software developer: C#, C/C++, Java. Reverse engineer and software-analysis specialist. Author of game mods, cheat clients and low-level tooling. Information-security specialist. Designer.",
            about: "ABOUT ME // whoami",
            about_list: "- Languages: Russian (native), English (fluent). Basic comprehension: French, Belarusian\n\n- Deep understanding of computer architecture; proficient across Windows, Linux and Android, including their specifics\n\n- Core expertise in C#, C/C++, Java; JS, Python, WEB (HTML, JS, CSS) and other languages as the task requires\n\n- {years}+ years of hands-on software development experience\n\n- Reverse engineering, applied cryptography and software cracking\n\n- Professional photo and video processing, design and editing\n\n- LLM research and fine-tuning: running and optimizing models on consumer hardware, solid working knowledge of inference engines (llama.cpp, vLLM, ExLlama, etc.)",
            ai_h: "AI: USAGE & POSITION",
            ai_link: "AI: usage and position",
            contacts: "CONTACTS // connect",
            projects: "PROJECTS // ls ./projects",
            loading: "> loading repositories...",
            error: "> error: failed to load projects. Try reloading the page.",
            status: "STATUS: ONLINE"
        }
    };

    var lang = getBrowserLang();
    var beep = new Audio("assets/beep.mp3");

    function getBrowserLang() {
        return /ru/i.test(navigator.language || "") ? "RU" : "EN";
    }

    function $(id) { return document.getElementById(id); }

    /* years of experience: current year - 2018, updated automatically */
    function yearsOfExperience() {
        var years = new Date().getFullYear() - 2018;
        return years > 0 ? years : 1;
    }

    function applyLang() {
        var dict = LOCALES[lang];
        if (!dict) return;
        document.documentElement.lang = lang.toLowerCase();
        document.title = dict.title;
        $("title").setAttribute("data-text", dict.title);
        $("title").textContent = dict.title;
        $("identify").textContent = dict.identify;
        $("bio").textContent = dict.bio;
        $("about_h").textContent = dict.about;
        $("about_list").textContent = dict.about_list.replace("{years}", yearsOfExperience());
        $("ai_h").textContent = dict.ai_h;
        $("ai_link").textContent = dict.ai_link;
        $("contacts_h").textContent = dict.contacts;
        $("projects_h").textContent = dict.projects;
        var loading = $("projects_loading");
        if (loading) loading.textContent = dict.loading;
        var status = document.querySelector(".topbar__status");
        if (status) status.innerHTML = dict.status + '<span class="blink">_</span>';
        var footer = document.querySelector(".footer span:first-child");
        if (footer) footer.textContent = "// NO IDENTITIES // ONLY DATA // FREEDOM.";
        var buttons = document.querySelectorAll("#langs button");
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].classList.toggle("active", buttons[i].getAttribute("data-lang") === lang);
        }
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
        lines.push("[1.204877] mask.so: loading anonymous module, identity = NULL");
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

        /* type the whole log over ~0.9s via requestAnimationFrame, so the
           boot finishes in about 1 second regardless of device speed */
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

        // clicking / pressing a key skips the boot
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
            if (!visible) return;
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
    sizeBezel();

    /* ---------- github repos ---------- */

    function safeGet(key) {
        try { return window.localStorage.getItem(key); } catch (e) { return null; }
    }

    function safeSet(key, value) {
        try { window.localStorage.setItem(key, value); } catch (e) {}
    }

    function getCached() {
        try {
            var data = JSON.parse(safeGet("REPOS_CACHE"));
            return Array.isArray(data) ? data : null;
        } catch (e) { return null; }
    }

    function fetchRepos() {
        return fetch("https://api.github.com/users/ac3ss0r/repos?per_page=100")
            .then(function (resp) {
                if (!resp.ok) throw new Error("GitHub API " + resp.status);
                return resp.json();
            })
            .then(function (repos) {
                if (!Array.isArray(repos)) throw new Error("bad payload");
                safeSet("REPOS_CACHE", JSON.stringify(repos));
                safeSet("REPOS_STAMP", String(Date.now()));
                return repos;
            })
            .catch(function () { return null; });
    }

    function esc(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function renderRepos(repos) {
        var container = $("projects_container");
        if (!Array.isArray(repos)) {
            container.innerHTML = '<p class="error">' + esc(LOCALES[lang].error) + "</p>";
            return;
        }
        repos.sort(function (a, b) { return b.stargazers_count - a.stargazers_count; });
        var html = "";
        repos.forEach(function (repo) {
            if (!repo.fork && repo.description && repo.topics && repo.topics.length) {
                html += '<a class="repo" href="' + esc(repo.html_url) + '" target="_blank" rel="noopener">' +
                    '<div class="repo__top"><span class="repo__name">' + esc(repo.name) +
                    '</span><span class="repo__stars">' + repo.stargazers_count + " ★</span></div>" +
                    '<p class="repo__desc">' + esc(repo.description) + "</p></a>";
            }
        });
        container.innerHTML = html || '<p class="loading">// empty</p>';
    }

    function loadRepos() {
        var stamp = parseInt(safeGet("REPOS_STAMP") || "0", 10);
        var fresh = Date.now() - stamp < 1000 * 60 * 25;
        var repos = fresh ? getCached() : null;
        if (!repos) repos = fetchRepos();
        Promise.resolve(repos).then(function (data) {
            renderRepos(data || getCached());
        });
    }

    /* ---------- init ---------- */

    window.addEventListener("DOMContentLoaded", function () {
        var buttons = document.querySelectorAll("#langs button");
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener("click", function () {
                lang = this.getAttribute("data-lang");
                var played = beep.play();
                if (played && played.catch) played.catch(function () {});
                applyLang();
            });
        }
        applyLang();
        runBoot();
        loadRepos();
        initCursor();
    });
})();
