// 1. Typing Subtitle Effect & Init
const subtitleText = "Happy 3rd Month Anniversary, sayang... 🤍";
let charIdx = 0;
function typeSubtitle() {
    const el = document.getElementById("typingSubtitle");
    if (el && charIdx < subtitleText.length) {
        el.textContent += subtitleText.charAt(charIdx);
        charIdx++;
        setTimeout(typeSubtitle, 75);
    }
}

window.addEventListener("load", () => {
    typeSubtitle();
    initPetals();
    syncPhotoboothRatios();
});

// 2. Image & Video Preview Helpers
function syncPhotoboothRatios() {
    document.querySelectorAll("#photobooth label img").forEach((img) => {
        const applyRatio = () => {
            if (img.naturalWidth && img.naturalHeight) {
                const label = img.closest("label");
                if (label) {
                    label.classList.add("photobooth-frame");
                    label.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
                }
            }
        };
        if (img.complete && img.naturalWidth > 0) {
            applyRatio();
        } else {
            img.addEventListener("load", applyRatio, { once: true });
        }
    });
}

function previewImage(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const label = input.closest("label");
            const img = label.querySelector("img");
            const placeholder = label.querySelector(".placeholder-ui");
            img.onload = function() {
                if (label.closest("#photobooth") && img.naturalWidth && img.naturalHeight) {
                    label.classList.add("photobooth-frame");
                    label.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
                }
            };
            img.src = e.target.result;
            img.classList.remove("hidden");
            if (placeholder) placeholder.classList.add("hidden");
        };
        reader.readAsDataURL(input.files[0]);
    }
}

function previewVideo(input) {
    if (input.files && input.files[0]) {
        const video = document.getElementById("specialVideo");
        const placeholder = document.getElementById("videoPlaceholder");
        const changeWrap = document.getElementById("changeVideoBtnWrap");
        const url = URL.createObjectURL(input.files[0]);
        video.src = url;
        video.classList.remove("hidden");
        placeholder.classList.add("hidden");
        changeWrap.classList.remove("hidden");
    }
}

// 3. Falling White Jasmine Petals Canvas
function initPetals() {
    const canvas = document.getElementById("petalsCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const petals = Array.from({ length: 28 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 7 + 5,
        speedY: Math.random() * 0.9 + 0.45,
        speedX: Math.random() * 0.6 - 0.3,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.025,
        opacity: Math.random() * 0.5 + 0.45
    }));

    function drawPetal(p) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;

        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "rgba(232, 180, 200, 0.45)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.restore();
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        petals.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX + Math.sin(p.angle) * 0.3;
            p.angle += p.spin;
            if (p.y > height + 20) {
                p.y = -20;
                p.x = Math.random() * width;
            }
            if (p.x > width + 20) p.x = -20;
            if (p.x < -20) p.x = width + 20;
            drawPetal(p);
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// 4. Click Sparkle Burst
const burstIcons = ["🤍", "🌸", "✨", "🌼"];
document.addEventListener("click", (e) => {
    for (let i = 0; i < 6; i++) {
        const span = document.createElement("span");
        span.className = "click-particle";
        span.textContent = burstIcons[Math.floor(Math.random() * burstIcons.length)];
        span.style.left = `${e.clientX}px`;
        span.style.top = `${e.clientY}px`;
        span.style.fontSize = `${Math.random() * 10 + 12}px`;
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 55 + 25;
        span.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
        span.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
        span.style.setProperty("--rot", `${(Math.random() - 0.5) * 90}deg`);
        document.body.appendChild(span);
        setTimeout(() => span.remove(), 1100);
    }
});

// 5. Scroll Reveal Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// 6. Indomie Modal
function openIndomieModal() {
    const modal = document.getElementById("indomieModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}
function closeIndomieModal() {
    const modal = document.getElementById("indomieModal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

// 7. Envelope & Tabs Logic
let isEnvelopeOpen = false;
function toggleEnvelope() {
    const content = document.getElementById("letterContent");
    const title = document.getElementById("envelopeTitle");
    const sub = document.getElementById("envelopeSub");
    isEnvelopeOpen = !isEnvelopeOpen;

    if (isEnvelopeOpen) {
        content.classList.remove("hidden");
        content.scrollIntoView({ behavior: "smooth", block: "nearest" });
        title.textContent = "Amplop Terbuka 🤍";
        sub.textContent = "Pilih tab di bawah untuk membaca setiap pesannya.";
    } else {
        content.classList.add("hidden");
        title.textContent = "Klik untuk Membuka Amplop";
        sub.textContent = "Ada ucapan anniversary, harapan kita, dan permintaan maaf tulus di dalamnya.";
    }
}

function switchLetterTab(tabName) {
    document.querySelectorAll(".letter-panel").forEach(p => p.classList.add("hidden"));
    document.getElementById(`panel-${tabName}`).classList.remove("hidden");

    document.querySelectorAll(".letter-tab").forEach(btn => {
        btn.classList.remove("bg-[#B56E8B]", "text-white", "shadow-md");
        btn.classList.add("bg-[#F8E8EE]", "text-[#7D5364]");
    });
    const activeBtn = document.getElementById(`tab-${tabName}`);
    activeBtn.classList.remove("bg-[#F8E8EE]", "text-[#7D5364]");
    activeBtn.classList.add("bg-[#B56E8B]", "text-white", "shadow-md");
}

function forgiveMe(event) {
    event.stopPropagation();
    const res = document.getElementById("forgiveResponse");
    const btn = document.getElementById("forgiveBtn");
    res.classList.remove("hidden");
    btn.textContent = "Sudah Dimaafin 🤍";
    btn.disabled = true;

    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < 20; i++) {
        const span = document.createElement("span");
        span.className = "click-particle";
        span.textContent = ["🤍", "🌸", "🌼", "✨"][i % 4];
        span.style.left = `${cx}px`;
        span.style.top = `${cy}px`;
        span.style.fontSize = `${Math.random() * 14 + 16}px`;
        const angle = (Math.PI * 2 * i) / 20;
        const dist = Math.random() * 110 + 50;
        span.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
        span.style.setProperty("--ty", `${Math.sin(angle) * dist - 40}px`);
        span.style.setProperty("--rot", `${(Math.random() - 0.5) * 120}deg`);
        document.body.appendChild(span);
        setTimeout(() => span.remove(), 1200);
    }
}

// 8. Background Music: Local MP3 + Web Audio API Fallback
let audioCtx = null;
let musicInterval = null;
let isMusicPlaying = false;
let useLocalAudio = true;
const localAudioEl = document.getElementById("localAudioEl");

if (localAudioEl) {
    localAudioEl.addEventListener("error", () => {
        useLocalAudio = false;
    });
}

const melody = [
    [392.00, 196.00], [493.88, null], [587.33, null], [493.88, null],
    [659.25, 164.81], [587.33, null], [493.88, null], [392.00, null],
    [523.25, 130.81], [659.25, null], [783.99, null], [659.25, null],
    [587.33, 146.83], [493.88, null], [440.00, null], [392.00, null],
    [587.33, 196.00], [659.25, null], [783.99, null], [659.25, null],
    [659.25, 164.81], [587.33, null], [493.88, null], [440.00, null],
    [523.25, 130.81], [587.33, null], [659.25, null], [523.25, null],
    [587.33, 146.83], [523.25, null], [493.88, null], [440.00, null]
];
let noteIdx = 0;

function playMusicBoxNote(pair) {
    if (!audioCtx || !pair) return;
    const [freq, bassFreq] = pair;
    const now = audioCtx.currentTime;

    if (freq) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.075, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 1.4);
    }

    if (bassFreq) {
        const bassOsc = audioCtx.createOscillator();
        const bassGain = audioCtx.createGain();
        bassOsc.type = "sine";
        bassOsc.frequency.setValueAtTime(bassFreq, now);

        bassGain.gain.setValueAtTime(0.001, now);
        bassGain.gain.exponentialRampToValueAtTime(0.05, now + 0.06);
        bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

        bassOsc.connect(bassGain);
        bassGain.connect(audioCtx.destination);
        bassOsc.start(now);
        bassOsc.stop(now + 2.2);
    }
}

function toggleMusic() {
    const icon = document.getElementById("musicIcon");
    const status = document.getElementById("musicStatus");

    if (useLocalAudio && localAudioEl) {
        if (localAudioEl.paused) {
            localAudioEl.play();
            icon.textContent = "❚❚";
            status.textContent = "Sedang diputar...";
            isMusicPlaying = true;
        } else {
            localAudioEl.pause();
            icon.textContent = "▶";
            status.textContent = "Dijeda";
            isMusicPlaying = false;
        }
        return;
    }

    if (!isMusicPlaying) {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }
        isMusicPlaying = true;
        icon.textContent = "❚❚";
        status.textContent = "Sedang diputar...";
        playMusicBoxNote(melody[noteIdx % melody.length]);
        noteIdx++;
        musicInterval = setInterval(() => {
            playMusicBoxNote(melody[noteIdx % melody.length]);
            noteIdx++;
        }, 480);
    } else {
        isMusicPlaying = false;
        clearInterval(musicInterval);
        icon.textContent = "▶";
        status.textContent = "Dijeda";
    }
}

function loadLocalAudio(input) {
    if (input.files && input.files[0]) {
        clearInterval(musicInterval);
        const file = input.files[0];
        const url = URL.createObjectURL(file);
        localAudioEl.src = url;
        useLocalAudio = true;
        localAudioEl.play();
        isMusicPlaying = true;

        document.getElementById("musicTitle").textContent = file.name.replace(/\.[^/.]+$/, "").slice(0, 22);
        document.getElementById("musicStatus").textContent = "Sedang diputar...";
        document.getElementById("musicIcon").textContent = "❚❚";
    }
}