function loadSurvey() {
    const urlInput = document.getElementById('surveyUrl').value;
    const iframe = document.getElementById('surveyFrame');
    const placeholder = document.querySelector('.placeholder-text');

    if (urlInput.trim() !== "") {
        // Cập nhật nguồn cho iframe
        iframe.src = urlInput;
        
        // Hiển thị iframe và ẩn placeholder
        iframe.style.display = "block";
        placeholder.style.display = "none";

        console.log("Đang tải khảo sát từ: " + urlInput);
    } else {
        alert("Vui lòng nhập URL khảo sát hợp lệ!");
    }
}

// Thêm tính năng nhấn Enter để tải
document.getElementById('surveyUrl').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        loadSurvey();
    }
});