# Image Background Batch Remover

A web-based application that allows users to remove backgrounds from multiple images at once. This tool supports batch processing and provides easy download options for processed images.

## Features

- **Batch Upload**: Upload multiple images at once
- **Background Removal**: Remove backgrounds using advanced AI algorithms
- **Batch Processing**: Process all images together
- **Zip Download**: Download all processed images as a ZIP file
- **Responsive Design**: Works on desktop and mobile devices
- **Drag & Drop**: Intuitive drag-and-drop interface

## Project Structure

```
image-background-batch-remover/
├── index.html              # Main HTML file
├── README.md              # Project documentation
├── assets/
│   ├── css/
│   │   ├── style.css      # Main styles
│   │   └── responsive.css # Responsive design styles
│   ├── js/
│   │   ├── app.js         # Main application logic
│   │   ├── uploader.js    # File upload handling
│   │   ├── remover.js     # Background removal logic
│   │   └── downloader.js  # Download functionality
│   ├── images/
│   │   └── logo.svg       # Application logo
│   └── icons/
│       ├── upload-icon.svg
│       ├── download.svg
│       └── delete.svg
├── uploads/
│   └── temp/              # Temporary upload storage
├── processed/
│   └── output/            # Processed images output
└── libs/
    ├── jszip.min.js       # ZIP file creation library
    └── rembg.js           # Background removal library
```

## Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. No installation or build process required - it's a pure client-side application

## Usage

1. **Upload Images**: Drag and drop images or click to select them
2. **Preview**: View uploaded images in the preview section
3. **Process**: Click "Process Images" to remove backgrounds
4. **Download**: Download individual images or all as a ZIP file

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)
- JSZip - For ZIP file creation
- RemBG - For background removal

## Browser Support

- Chrome/Chromium
- Firefox
- Safari
- Edge

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## Troubleshooting

### Images not processing
- Ensure your browser supports the required features
- Try using a modern browser (Chrome, Firefox, Safari, Edge)

### Download not working
- Check your browser's download settings
- Ensure you have enough disk space
- Disable any ad blockers that might interfere

## Support

For issues and questions, please create an issue in the repository.
