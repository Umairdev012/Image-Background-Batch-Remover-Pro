const resultContainer =
document.getElementById("resultContainer");

const API_KEY =
"2eT3ywE4z5Yh7dYQMKVSLE5o";

async function processImages(files) {

    resultContainer.innerHTML = "";

    processedImages = [];

    for (const file of files) {

        try {

            await removeBackground(file);

        } catch (error) {

            console.error(
                "Processing Error:",
                error
            );

            alert(
                "Failed to process image: " +
                file.name
            );
        }
    }
}

async function removeBackground(file) {

    const formData =
    new FormData();

    formData.append(
        "image_file",
        file
    );

    formData.append(
        "size",
        "auto"
    );

    const response =
    await fetch(
        "https://api.remove.bg/v1.0/removebg",
        {
            method: "POST",

            headers: {
                "X-Api-Key": API_KEY
            },

            body: formData
        }
    );

    if (!response.ok) {

        const errorText =
        await response.text();

        console.error(
            "API Error:",
            errorText
        );

        throw new Error(
            errorText
        );
    }

    const blob =
    await response.blob();

    const imageURL =
    URL.createObjectURL(blob);

    processedImages.push({

        name: file.name,
        url: imageURL,
        blob: blob

    });

    createResultCard(
        file.name,
        imageURL
    );
}

function createResultCard(
    fileName,
    imageURL
) {

    const card =
    document.createElement("div");

    card.className =
    "image-card";

    card.innerHTML = `

        <img src="${imageURL}" alt="${fileName}">

        <div class="card-body">

            <div class="file-name">
                ${fileName}
            </div>

            <button class="download-btn">
                Download
            </button>

        </div>

    `;

    const downloadBtn =
    card.querySelector(
        ".download-btn"
    );

    downloadBtn.addEventListener(
        "click",
        function () {

            const link =
            document.createElement("a");

            link.href =
            imageURL;

            link.download =
            fileName;

            document.body.appendChild(
                link
            );

            link.click();

            document.body.removeChild(
                link
            );
        }
    );

    resultContainer.appendChild(
        card
    );
}