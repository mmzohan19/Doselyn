document.getElementById('year').textContent = new Date().getFullYear();
// Replace YOUR_GOOGLE_DRIVE_DOWNLOAD_LINK in index.html with your public APK link.
const downloadButton = document.getElementById('download-button');
downloadButton.addEventListener('click', function (event) {
  if (this.getAttribute('href') === 'YOUR_GOOGLE_DRIVE_DOWNLOAD_LINK') {
    event.preventDefault();
    document.getElementById('download-help').textContent =
      'The APK link has not been added yet. Follow README.txt to connect your Google Drive file.';
  }
});
