function generateQR() {
  let container = document.getElementById("qrcode");
  container.innerHTML = ""; // يمسح أي كود قديم
  let text = document.getElementById("text").value;

  if (text.trim() === "") {
    alert("من فضلك اكتب نص أو رابط!");
    return;
  }

  // توليد الكود
  let qr = new QRCode(container, {
    text: text,
    width: 200,
    height: 200,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });

  // إضافة زر تحميل
  setTimeout(() => {
    let img = container.querySelector("img") || container.querySelector("canvas");
    if (img) {
      let downloadBtn = document.createElement("a");
      downloadBtn.innerText = "Download QR";
      downloadBtn.href = img.src || img.toDataURL("image/png");
      downloadBtn.download = "qrcode.png";
      downloadBtn.style.display = "block";
      downloadBtn.style.marginTop = "10px";
      downloadBtn.style.color = "aqua";
      container.appendChild(downloadBtn);
    }
  }, 500);
}
