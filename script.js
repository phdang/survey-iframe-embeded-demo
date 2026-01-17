window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const q = urlParams.get('q');

    if (q) {
        // Giải nén từ mã q
        const decoded = LZString.decompressFromEncodedURIComponent(q);
        if (decoded) {
            // Ẩn bảng quản trị và tiêu đề để tối ưu diện tích cho người dùng
            document.getElementById('adminPanel').style.display = 'none';
            document.getElementById('mainHeader').style.margin = '10px 0';
            loadIframe(decoded);
        }
    }
};

function processSurvey() {
    const urlInput = document.getElementById('surveyUrl').value;
    if (!urlInput) return;

    // 1. Hiển thị khảo sát ngay
    loadIframe(urlInput);

    // 2. Tạo mã nén siêu ngắn bằng LZ-String
    const compressed = LZString.compressToEncodedURIComponent(urlInput);
    const fullLink = window.location.origin + window.location.pathname + "?q=" + compressed;
    
    // 3. Hiển thị link share nhỏ phía dưới
    const shareArea = document.getElementById('shareArea');
    document.getElementById('shareLink').value = fullLink;
    shareArea.style.display = 'block';
}

function loadIframe(url) {
    const iframe = document.getElementById('surveyFrame');
    const status = document.getElementById('statusText');
    iframe.src = url;
    iframe.style.display = "block";
    status.style.display = "none";
}

function copyLink() {
    const copyText = document.getElementById("shareLink");
    const btn = document.getElementById("copyBtn");
    
    copyText.select();
    navigator.clipboard.writeText(copyText.value);
    
    // Đổi icon báo thành công
    btn.innerHTML = '<i class="fas fa-check"></i>';
    btn.style.background = "#2ecc71";
    setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-copy"></i>';
        btn.style.background = "#3498db";
    }, 1500);
}