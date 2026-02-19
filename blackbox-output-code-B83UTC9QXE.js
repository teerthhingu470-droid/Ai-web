const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const uploadedImage = document.getElementById('uploaded-image');
const resultImage = document.getElementById('result-image');
const enhanceBtn = document.getElementById('enhance-btn');
const downloadBtn = document.getElementById('download-btn');
const loader = document.getElementById('loader');
const previewContainer = document.getElementById('preview-container');
const badgeEnhanced = document.querySelector('.enhanced');

// 1. Handle Drag & Drop
dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length) handleFile(files[0]);
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length) handleFile(e.target.files[0]);
});

function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file.');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        uploadedImage.src = e.target.result;
        // Initially set result image to same as original but blurred via CSS
        resultImage.src = e.target.result; 
        resultImage.classList.remove('processed');
        
        previewContainer.style.display = 'flex';
        dropZone.style.display = 'none';
        
        enhanceBtn.disabled = false;
        downloadBtn.disabled = true;
        badgeEnhanced.style.display = 'none';
    };
    reader.readAsDataURL(file);
}

// 2. Handle AI Enhancement (Simulation)
enhanceBtn.addEventListener('click', () => {
    // Show loader
    loader.style.display = 'block';
    enhanceBtn.disabled = true;
    
    // Simulate AI processing delay (3 seconds)
    // In a real app, you would fetch() to your API here
    setTimeout(() => {
        // Hide loader
        loader.style.display = 'none';
        
        // Apply CSS filter to simulate "Sharpening"
        // Note: Real AI requires a backend. This is a frontend demo.
        resultImage.classList.add('processed');
        
        // Show result controls
        enhanceBtn.innerHTML = '<i class="fas fa-check"></i> Processed';
        downloadBtn.disabled = false;
        badgeEnhanced.style.display = 'block';
        
        alert("Enhancement Complete! (This is a simulation using CSS filters. Connect an API for real upscaling).");

    }, 3000);
});

// 3. Handle Download
downloadBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = resultImage.src;
    link.download = 'enhanced-image.jpg';
    link.click();
});