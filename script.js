
const codeReader = new ZXing.BrowserMultiFormatReader();
const videoElement = document.getElementById('video');

// ビープ音を鳴らす関数
function playBeepSound() {
  const context = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = context.createOscillator();
  const gainNode = context.createGain();
  oscillator.connect(gainNode);
  gainNode.connect(context.destination);
  oscillator.type = 'sine';
  oscillator.frequency.value = 1000;
  gainNode.gain.value = 0.1;
  oscillator.start();
  oscillator.stop(context.currentTime + 0.1);
}

window.addEventListener('load', () => {
  codeReader.listVideoInputDevices().then(videoInputDevices => {
    const backCamera = videoInputDevices.find(device =>
      device.label.toLowerCase().includes('back')
    );
    const selectedDeviceId = backCamera ? backCamera.deviceId : videoInputDevices[0].deviceId;

    codeReader.decodeFromVideoDevice(
      selectedDeviceId,
      videoElement,
      (result, err) => {
        if (result) {
          playBeepSound();
          const encoded = encodeURIComponent(result.getText());
          codeReader.reset();
          window.location.href = "https://scmcp.flutterflow.app/qRAndoBarCode?qr=" + encoded;
        }
        if (err && !(err instanceof ZXing.NotFoundException)) {
          console.error(err);
        }
      }
    );
  }).catch(err => {
    console.error(err);
    alert('カメラへのアクセス中にエラーが発生しました。');
  });
});
