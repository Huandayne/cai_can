const editor = document.getElementById("editor");

// Định dạng chữ
document.querySelectorAll("[data-command]").forEach(button => {
    button.addEventListener("click", () => {
        editor.focus();

        document.execCommand(
            button.dataset.command,
            false,
            null
        );
    });
});

// Chọn kiểu đoạn văn
document.getElementById("formatSelect")
    .addEventListener("change", event => {
        editor.focus();

        document.execCommand(
            "formatBlock",
            false,
            event.target.value
        );
    });

// Đổi màu chữ
document.getElementById("textColor")
    .addEventListener("input", event => {
        editor.focus();

        document.execCommand(
            "foreColor",
            false,
            event.target.value
        );
    });

document.getElementById("textBackground")
    .addEventListener("input", event => {
        editor.focus();

        document.execCommand(
            "backColor",
            false,
            event.target.value
        );
    });

document.getElementById("exportBtn")
    .addEventListener("click", () => {
        alert("Bước 1: Nút xuất HTML đã hoạt động!");

        const editor = document.getElementById("editor");

        if (!editor) {
            alert("Lỗi: Không tìm thấy vùng editor!");
            return;
        }

        const content = editor.innerHTML;

        const html = `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tài liệu đã xuất</title>
    <style>
        body {
            max-width: 900px;
            margin: 40px auto;
            padding: 20px;
            font-family: Arial, sans-serif;
            line-height: 1.7;
        }
        img { max-width: 100%; }
    </style>
</head>
<body>
    ${content}
</body>
</html>`;

        const file = new Blob([html], {
            type: "text/html;charset=utf-8"
        });

        const url = URL.createObjectURL(file);
        const link = document.createElement("a");

        link.href = url;
        link.download = "TaiLieuDaXuat.html";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

        alert("Bước 2: Đã yêu cầu tải file. Hãy kiểm tra thư mục Downloads.");
    });
