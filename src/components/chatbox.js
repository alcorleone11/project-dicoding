// === CHATBOX UI ===
export function ChatboxWidget() {
  return `
<div class="chatbox-wrapper">
  <!-- CHAT BOX -->
  <div class="chat-box hidden" id="chatBox">
    <div class="chat-header">
      <img src="https://cdn-icons-png.flaticon.com/512/1946/1946429.png" alt="Chat Icon" />
      <div>
        <h2>Halo Developers 👋</h2>
        <p>Terima kasih telah mengunjungi situs kami!</p>
      </div>
    </div>

    <div class="chat-body">
      <div id="chatWelcome">
        <div class="chat-card">
          <h3>Kami sedang tidak tersedia saat ini</h3>
          <p>We will be back online at 08:00 AM</p>
          <button id="startChat">Mulai Percakapan</button>
        </div>
        <div class="articles">
          <h4>Artikel Populer</h4>
          <ul>
            <li>✨ Tips Belajar Bahasa Inggris Efektif</li>
            <li>📚 Cara Melatih Speaking Setiap Hari</li>
            <li>🚀 Belajar Vocabulary dengan AI</li>
          </ul>
        </div>
      </div>

      <div id="chatForm" class="chat-form hidden">
        <label>Email</label>
        <input id="chatEmail" type="email" />
        <label>Nama Lengkap</label>
        <input id="chatName" type="text" />
        <label>Pilih Topik</label>
        <select id="chatTopic">
          <option>Pilih Topik</option>
          <option>Belajar Dasar</option>
          <option>Kelas Menengah</option>
          <option>Kelas Lanjutan</option>
        </select>

        <label>Pesan</label>
        <textarea id="chatMessage"></textarea>

        <div style="display:flex; gap:10px">
          <button id="sendMsg">Kirim Pesan</button>
          <button id="backBtn" type="button" style="background:#6b7280;">Kembali</button>
        </div>
        <div class="powered">⚙️ Powered by Chatwoot</div>
      </div>
    </div>
  </div>

  <!-- BUTTON TOGGLE -->
  <button class="chat-toggle" id="chatToggle">
    <img src="https://cdn-icons-png.flaticon.com/512/134/134914.png" alt="toggle"/>
  </button>
</div>
`;
}

// === SHOW/HIDE CHATBOX ===
export function showChatbox() {
  document.querySelector(".chatbox-wrapper")?.classList.remove("hidden");
}

export function hideChatbox() {
  document.querySelector(".chatbox-wrapper")?.classList.add("hidden");
}

// === CHATBOX LOGIC ===
export function initChatbox() {
  const chatToggle = document.getElementById("chatToggle");
  const chatBox = document.getElementById("chatBox");
  const startChat = document.getElementById("startChat");
  const chatWelcome = document.getElementById("chatWelcome");
  const chatForm = document.getElementById("chatForm");
  const backBtn = document.getElementById("backBtn");
  const sendBtn = document.getElementById("sendMsg");

  // Redirect to /chat
  chatToggle.addEventListener("click", () => {
    chatBox.classList.add("show");
    window.navigateTo("/chat");
  });

  // Start → Form
  startChat?.addEventListener("click", () => {
    chatWelcome.classList.add("hidden");
    chatForm.classList.remove("hidden");
  });

  backBtn?.addEventListener("click", () => {
    chatForm.classList.add("hidden");
    chatWelcome.classList.remove("hidden");
  });

  sendBtn?.addEventListener("click", () => {
    alert("Pesan berhasil dikirim!");
  });
}
