// Demo only. Replace the timer with your application's upload handler.
export function simulateUploads(picker, failOnce = new WeakSet()) {
  const timers = new Map();
  const stop = ({ detail: { file } }) => {
    clearInterval(timers.get(file));
    timers.delete(file);
  };
  const simulate = (event) => {
    const { file } = event.detail;
    let progress = 0;
    picker.setFileState(file, { status: "uploading", progress });
    const timer = setInterval(() => {
      progress += 5;
      if (progress === 45 && failOnce.delete(file)) {
        stop(event);
        picker.setFileState(file, { status: "error", message: "Simulated failure. Try again." });
      } else if (progress === 100) {
        stop(event);
        picker.setFileState(file, { status: "success" });
      } else {
        picker.setFileState(file, { status: "uploading", progress });
      }
    }, 200);
    timers.set(file, timer);
  };
  picker.addEventListener("file-upload", simulate);
  picker.addEventListener("file-retry", simulate);
  picker.addEventListener("file-cancel", stop);
  picker.addEventListener("file-remove", stop);
  return () => {
    for (const timer of timers.values()) clearInterval(timer);
    timers.clear();
    picker.removeEventListener("file-upload", simulate);
    picker.removeEventListener("file-retry", simulate);
    picker.removeEventListener("file-cancel", stop);
    picker.removeEventListener("file-remove", stop);
  };
}
