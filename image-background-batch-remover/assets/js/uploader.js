// =========================
// GLOBAL STORAGE
// =========================

let uploadedImages = [];
let processedImages = [];

// =========================
// ELEMENTS
// =========================

const imageInput =
document.getElementById("imageInput");

const previewContainer =
document.getElementById("previewContainer");

const dropArea =
document.getElementById("drop-area");

// =========================
// FILE INPUT
// =========================

imageInput.addEventListener(
    "change",
    function (e) {

        const files =
        Array.from(e.target.files);

        handleFiles(files);
    }
);

// =========================
// DRAG EVENTS
// =========================

dropArea.addEventListener(
    "dragover",
    function (e) {

        e.preventDefault();

        dropArea.style.borderColor =
        "#00C9A7";

        dropArea.style.transform =
        "scale(1.02)";
    }
);

dropArea.addEventListener(
    "dragleave",
    function () {

        dropArea.style.borderColor =
        "#6C63FF";

        dropArea.style.transform =
        "scale(1)";
    }
);

dropArea.addEventListener(
    "drop",
    function (e) {

        e.preventDefault();

        dropArea.style.borderColor =
        "#6C63FF";

        dropArea.style.transform =
        "scale(1)";

        const files =
        Array.from(e.dataTransfer.files);

        handleFiles(files);
    }
);

// =========================
// FILE HANDLER
// =========================

function handleFiles(files) {

    files.forEach(file => {

        if (
            file.type.startsWith("image/")
        ) {

            uploadedImages.push(file);

            createPreview(file);

        }

    });

}

// =========================
// PREVIEW CREATOR
// =========================

function createPreview(file) {

    const reader =
    new FileReader();

    reader.onload = function (e) {

        const card =
        document.createElement("div");

        card.className =
        "image-card";

        card.innerHTML = `

            <img src="${e.target.result}" alt="Preview">

            <div class="card-body">

                <div class="file-name">

                    ${file.name}

                </div>

            </div>

        `;

        previewContainer.appendChild(card);

    };

    reader.readAsDataURL(file);

}

// =========================
// CLEAR PREVIEW
// =========================

function clearPreview() {

    previewContainer.innerHTML = "";

    uploadedImages = [];

}

// =========================
// GET FILES
// =========================

function getUploadedImages() {

    return uploadedImages;

}