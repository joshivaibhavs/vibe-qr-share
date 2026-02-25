// Get the current tab URL and generate QR code
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const currentTab = tabs[0];
  const url = currentTab.url;

  // Display the URL
  const urlDisplay = document.getElementById('urlDisplay');
  urlDisplay.textContent = url;

  // Generate QR code
  generateQRCode(url);
});

function generateQRCode(url) {
  const qrcodeContainer = document.getElementById('qrcode');
  
  try {
    // Clear the container
    qrcodeContainer.innerHTML = '';
    
    // Create QR code
    const qr = new QRCode(qrcodeContainer, {
      text: url,
      width: 300,
      height: 300,
      colorDark: '#000000',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });

  } catch (error) {
    qrcodeContainer.className = 'error';
    qrcodeContainer.textContent = 'Error generating QR code: ' + error.message;
  }
}
