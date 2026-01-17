window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const compressedData = urlParams.get('q'); // Lấy mã nén từ tham số 'q'

    if (compressedData) {
        // Giải nén mã để lấy lại URL gốc
        const decodedUrl = LZString.decompressFromEncodedURIComponent(compressedData);
        if (decodedUrl) {
            document.getElementById('adminPanel').style.display = 'none'; // Ẩn bảng admin với người dùng
            loadSurvey(decodedUrl);
        }
    }
};

function generateShortLink() {
    const urlInput = document.getElementById('surveyUrl').value;
    if (!urlInput) return alert("Hãy dán link vào đã!");

    // Nén URL lại thành chuỗi ngắn
    const compressed = LZString.compressToEncodedURIComponent(urlInput);
    
    // Tạo link đầy đủ
    const fullLink = window.location.origin + window.location.pathname + "?q=" + compressed;
    
    document.getElementById('shareLink').value = fullLink;
    document.getElementById('shareArea').style.display = 'block';
    
    loadSurvey(urlInput);
}

function loadSurvey(url) {
    const iframe = document.getElementById('surveyFrame');
    const status = document.getElementById('statusText');
    
    iframe.src = url;
    iframe.style.display = "block";
    status.style.display = "none";
}

function copyLink() {
    const copyText = document.getElementById("shareLink");
    copyText.select();
    navigator.clipboard.writeText(copyText.value);
    alert("Đã copy link chia sẻ!");
}