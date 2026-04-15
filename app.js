document.getElementById('extractBtn').addEventListener('click', () => {
    const fileInput = document.getElementById('fileInput');
    const status = document.getElementById('status');

    if (fileInput.files.length === 0) {
        status.innerText = "Please select a file first!";
        return;
    }

    const file = fileInput.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
        const text = e.target.result;

        // Split text by lines (handles both Windows \r\n and Unix \n)
        const lines = text.split(/\r?\n/);

        // Filter lines: keep only those that are purely numeric (\d+)
        // ^ means start of line, $ means end of line
        const numericLines = lines.filter(line => /^\d+$/.test(line.trim()));

        if (numericLines.length === 0) {
            status.innerText = "No purely numeric lines found.";
            return;
        }

        // Join the numbers back into a single string with new lines
        const outputText = numericLines.join('\n');

        // Trigger download
        downloadFile(outputText, 'extracted_numbers.txt');
        status.innerText = `Success! Extracted ${numericLines.length} lines.`;
    };

    reader.readAsText(file);
});

function downloadFile(content, fileName) {
    const blob = new Blob([content], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
}