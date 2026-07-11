const loadingScreen = document.getElementById("loadingScreen");
const loadingTitle = document.getElementById("loadingTitle");
const loadingText = document.getElementById("loadingText");
const loadingIcon = document.getElementById("loadingIcon");
const progressFill = document.getElementById("progressFill");
const progressNumber = document.getElementById("progressNumber");

const claimPage = document.getElementById("claimPage");
const claimForm = document.getElementById("claimForm");
const recipientName = document.getElementById("recipientName");
const errorMessage = document.getElementById("errorMessage");
const cardHeading = document.getElementById("cardHeading");
const successPanel = document.getElementById("successPanel");

const popupOverlay = document.getElementById("popupOverlay");
const popupCard = document.getElementById("popupCard");
const popupEmoji = document.getElementById("popupEmoji");
const popupEyebrow = document.getElementById("popupEyebrow");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");
const popupInputArea = document.getElementById("popupInputArea");
const popupAnswer = document.getElementById("popupAnswer");
const popupError = document.getElementById("popupError");
const popupCancel = document.getElementById("popupCancel");
const popupNext = document.getElementById("popupNext");

const verifyOverlay = document.getElementById("verifyOverlay");
const verifyTitle = document.getElementById("verifyTitle");
const verifyText = document.getElementById("verifyText");
const verifyProgress = document.getElementById("verifyProgress");
const verifyNumber = document.getElementById("verifyNumber");

const fakeErrorOverlay = document.getElementById("fakeErrorOverlay");
const fakeErrorIcon = document.getElementById("fakeErrorIcon");
const fakeErrorLabel = document.getElementById("fakeErrorLabel");
const fakeErrorTitle = document.getElementById("fakeErrorTitle");
const fakeErrorText = document.getElementById("fakeErrorText");

const achievementOverlay = document.getElementById("achievementOverlay");
const achievementButton = document.getElementById("achievementButton");

const downloadButton = document.getElementById("downloadButton");
const downloadOverlay = document.getElementById("downloadOverlay");
const downloadEmoji = document.getElementById("downloadEmoji");
const downloadTitle = document.getElementById("downloadTitle");
const downloadText = document.getElementById("downloadText");
const downloadConfirmButton = document.getElementById(
  "downloadConfirmButton"
);

const realDownloadLink = document.getElementById("realDownloadLink");
const toast = document.getElementById("toast");

let currentPopupStep = 0;
let downloadStep = 0;

const loadingSteps = [
  {
    progress: 12,
    icon: "🔍",
    title: "Menghubungi Orang Ganteng...",
    text: "Harap jangan menutup halaman ini."
  },
  {
    progress: 28,
    icon: "📂",
    title: "Mencari data penerima...",
    text: "Membuka berkas yang katanya sangat rahasia."
  },
  {
    progress: 45,
    icon: "🌐",
    title: "Baru Setengah Jalan...",
    text: "Sebentar doang ko, sabar yaaa."
  },
  {
    progress: 58,
    icon: "⌛",
    title: "Tunggu Bentar ya...",
    text: "Yang buat web nya juga manusia."
  },
  {
    progress: 74,
    icon: "🛠️",
    title: "Menghapus masa lalu...",
    text: "Fokus masa depan aja sekarang mah."
  },
  {
    progress: 88,
    icon: "🤔",
    title: "Bener ga yaa...",
    text: "Sejauh ini cukup mencurigakan."
  },
  {
    progress: 100,
    icon: "✅",
    title: "Sistem berhasil dimuat",
    text: "Silakan lanjutkan proses verifikasi."
  }
];

const popupSteps = [
  {
    emoji: "🤨",
    title: "Yakin?",
    text: "Coba dipikir lagi deh.",
    button: "Yakin"
  },
  {
    emoji: "🧐",
    title: "Beneran yakin?",
    text: "Jangan asal pencet. Sistem kami sensitif banget.",
    button: "Yakin ih"
  },
  {
    emoji: "👀",
    title: "Emang kamu Wadaa?",
    text: "Soalnya banyak orang ngaku-ngaku sebagai penerima sertifikat.",
    button: "Iya, aku Wadaa"
  },
  {
    emoji: "🤔",
    title: "Wadaa yang itu?",
    text: "Wadaa orang Kadudampit yang biasa dipanggil Petet itu?",
    button: "Iya, yang itu"
  },
  {
    emoji: "🚨",
    title: "Bukan penyusup, kan?",
    text: "Kalo bohong langsung disaksikan sama yang maha kuasa loh (Allah).",
    button: "Bukan penyusup"
  },
  {
    emoji: "😑",
    title: "Masih mau lanjut?",
    text: "Kesempatan terakhir sebelum pertanyaan terakhir muncul.",
    button: "Yauda lanjut"
  },
  {
    emoji: "😎",
    eyebrow: "PERTANYAAN KEAMANAN TERAKHIR",
    title: "Siapa orang paling ganteng?",
    text: "Jawablah dengan jujur demi keselamatan sertifikat.",
    button: "Kirim jawaban",
    input: true
  }
];

const verifySteps = [
  {
    progress: 20,
    title: "Memeriksa jawaban...",
    text: "Sistem sedang membaca tingkat kejujuran."
  },
  {
    progress: 42,
    title: "Mencocokkan dengan fakta...",
    text: "Ditemukan fakta orang ganteng bernama Iki."
  },
  {
    progress: 64,
    title: "Menghubungi Pusat...",
    text: "Pusat mengetahui siapa orang ganteng itu."
  },
  {
    progress: 82,
    title: "Menganalisis tingkat kegantengan...",
    text: "Hasil sementara sangat meyakinkan."
  },
  {
    progress: 100,
    title: "Pusat telah menjawab",
    text: "“Iya sih, emang ganteng.”"
  }
];

const downloadSteps = [
  {
    emoji: "📥",
    title: "Yakin mau diunduh?",
    text: "Sertifikat ini bakal masuk ke hp/laptop kamu.",
    button: "Yakin"
  },
  {
    emoji: "🤨",
    title: "Yakin banget?",
    text: "Setelah diunduh, kamu resmi memiliki bukti kemenangan.",
    button: "Yakin banget"
  },
  {
    emoji: "🧐",
    title: "Sudah dipikirkan?",
    text: "Kami tidak menerima pengembalian sertifikat.",
    button: "Sudah"
  },
  {
    emoji: "😭",
    title: "Yaudah deh",
    text: "Silakan ambil sertifikatnya. Capek juga nanyanya.",
    button: "Download sekarang"
  }
];

function delay(milliseconds) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[.,!?'"`]/g, "")
    .replace(/\s+/g, " ");
}

function isValidRecipient(value) {
  return normalizeText(value) === "warda amalia";
}

function isValidHandsomeAnswer(value) {
  const answer = normalizeText(value);

  const acceptedAnswers = [
    "muhammad rizky adianto",
    "muhammad rizky",
    "rizky adianto",
    "rizky",
    "iki",
    "paus"
  ];

  return acceptedAnswers.some((accepted) => {
    return answer.includes(accepted);
  });
}

async function runInitialLoading() {
  for (const step of loadingSteps) {
    loadingIcon.textContent = step.icon;
    loadingTitle.textContent = step.title;
    loadingText.textContent = step.text;
    progressFill.style.width = `${step.progress}%`;
    progressNumber.textContent = `${step.progress}%`;

    await delay(850);
  }

  await delay(500);

  loadingScreen.classList.add("hide-loading");

  await delay(500);

  loadingScreen.hidden = true;
  claimPage.hidden = false;
  claimPage.classList.add("show-claim");

  recipientName.focus();
}

function showPopupStep() {
  const step = popupSteps[currentPopupStep];

  popupEmoji.textContent = step.emoji;
  popupEyebrow.textContent =
    step.eyebrow || "VERIFIKASI IDENTITAS";

  popupTitle.textContent = step.title;
  popupText.textContent = step.text;
  popupNext.textContent = step.button;

  popupAnswer.value = "";
  popupError.textContent = "";

  popupInputArea.hidden = !step.input;

  if (step.input) {
    popupCancel.textContent = "Kabur";
    setTimeout(() => popupAnswer.focus(), 100);
  } else {
    popupCancel.textContent = "Tidak jadi";
  }
}

function openVerificationPopup() {
  currentPopupStep = 0;
  popupOverlay.hidden = false;
  showPopupStep();
}

function shakePopup() {
  popupCard.classList.remove("shake");

  requestAnimationFrame(() => {
    popupCard.classList.add("shake");
  });

  setTimeout(() => {
    popupCard.classList.remove("shake");
  }, 450);
}

function closeVerificationPopup() {
  popupOverlay.hidden = true;
}

async function runVerifyLoading() {
  closeVerificationPopup();
  verifyOverlay.hidden = false;

  verifyProgress.style.width = "0%";
  verifyNumber.textContent = "0%";

  for (const step of verifySteps) {
    verifyTitle.textContent = step.title;
    verifyText.textContent = step.text;
    verifyProgress.style.width = `${step.progress}%`;
    verifyNumber.textContent = `${step.progress}%`;

    await delay(850);
  }

  await delay(600);
  verifyOverlay.hidden = true;

  runFakeError();
}

async function runFakeError() {
  fakeErrorOverlay.hidden = false;

  fakeErrorOverlay.classList.remove("fake-success");
  fakeErrorIcon.textContent = "✕";
  fakeErrorLabel.textContent = "SYSTEM ERROR";
  fakeErrorTitle.textContent = "Jawaban terlalu benar";
  fakeErrorText.textContent =
    "Sistem mengalami kebingungan dan krisis kepercayaan.";

  await delay(2200);

  fakeErrorOverlay.classList.add("fake-success");
  fakeErrorIcon.textContent = "😜";
  fakeErrorLabel.textContent = "HEHE";
  fakeErrorTitle.textContent = "Bercanda";
  fakeErrorText.textContent =
    "Jawaban diterima dengan tingkat kejujuran sebesar 1000%.";

  await delay(1800);

  fakeErrorOverlay.hidden = true;
  achievementOverlay.hidden = false;

  launchConfetti();
}

function showCertificate() {
  achievementOverlay.hidden = true;

  claimForm.hidden = true;
  cardHeading.hidden = true;
  successPanel.hidden = false;

  claimPage.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  launchConfetti();
}

function openDownloadPopup() {
  downloadStep = 0;
  downloadOverlay.hidden = false;
  showDownloadStep();
}

function showDownloadStep() {
  const step = downloadSteps[downloadStep];

  downloadEmoji.textContent = step.emoji;
  downloadTitle.textContent = step.title;
  downloadText.textContent = step.text;
  downloadConfirmButton.textContent = step.button;
}

function startRealDownload() {
  downloadOverlay.hidden = true;

  realDownloadLink.click();

  toast.hidden = false;
  toast.classList.add("show-toast");

  setTimeout(() => {
    toast.classList.remove("show-toast");

    setTimeout(() => {
      toast.hidden = true;
    }, 400);
  }, 4500);
}

claimForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = recipientName.value;

  if (!name.trim()) {
    errorMessage.textContent =
      "Namanya belum diisi. Masa sistemnya harus menebak juga 😭";

    recipientName.focus();
    return;
  }

  if (!isValidRecipient(name)) {
    errorMessage.textContent =
      "Nama tidak dikenali. Kemungkinan kamu bukan Warda yang kami cari 👀";

    recipientName.focus();
    return;
  }

  errorMessage.textContent = "";
  openVerificationPopup();
});

popupNext.addEventListener("click", () => {
  const step = popupSteps[currentPopupStep];

  if (step.input) {
    const answer = popupAnswer.value;

    if (!answer.trim()) {
      popupError.textContent =
        "Pertanyaannya belum dijawab. Masa harus menebak lagi 😔";

      shakePopup();
      popupAnswer.focus();
      return;
    }

    if (!isValidHandsomeAnswer(answer)) {
      popupError.textContent =
        "Jawaban kurang ganteng. Coba ingat Iki, Paus, atau Muhammad Rizky Adianto 😡";

      shakePopup();
      popupAnswer.select();
      return;
    }

    runVerifyLoading();
    return;
  }

  currentPopupStep += 1;

  if (currentPopupStep < popupSteps.length) {
    showPopupStep();
  }
});

popupCancel.addEventListener("click", () => {
  popupEmoji.textContent = "😏";
  popupEyebrow.textContent = "TERLAMBAT";
  popupTitle.textContent = "Tidak bisa mundur";
  popupText.textContent =
    "Kamu sudah masuk terlalu jauh. Mau tidak mau harus lanjut.";

  popupInputArea.hidden = true;
  popupCancel.hidden = true;
  popupNext.textContent = "Yaudah lanjut";

  popupNext.onclick = () => {
    popupCancel.hidden = false;
    popupNext.onclick = null;
    showPopupStep();
  };
});

popupAnswer.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    popupNext.click();
  }
});

achievementButton.addEventListener("click", showCertificate);

downloadButton.addEventListener("click", openDownloadPopup);

downloadConfirmButton.addEventListener("click", () => {
  if (downloadStep < downloadSteps.length - 1) {
    downloadStep += 1;
    showDownloadStep();
    return;
  }

  startRealDownload();
});

function launchConfetti() {
  const colors = [
    "#f8c950",
    "#244e92",
    "#ef8d9f",
    "#78a7e8",
    "#ffffff"
  ];

  const container = document.getElementById("confetti");

  for (let i = 0; i < 100; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;

    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.setProperty(
      "--drift",
      `${(Math.random() - 0.5) * 300}px`
    );

    piece.style.animationDuration =
      `${2.8 + Math.random() * 2.4}s`;

    piece.style.animationDelay =
      `${Math.random() * 0.8}s`;

    piece.style.borderRadius =
      Math.random() > 0.5 ? "50%" : "2px";

    container.appendChild(piece);
  }

  setTimeout(() => {
    container.replaceChildren();
  }, 7000);
}

runInitialLoading();