// =========================
// DOWNLOAD SINGLE IMAGE
// =========================

function downloadImage(url, fileName){

    const link =
    document.createElement("a");

    link.href = url;

    link.download = fileName;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

}

// =========================
// DOWNLOAD ALL AS ZIP
// =========================

async function downloadZip(){

    const zip = new JSZip();

    for(const image of processedImages){

        const response =
        await fetch(image.url);

        const blob =
        await response.blob();

        zip.file(
            image.name,
            blob
        );

    }

    const zipBlob =
    await zip.generateAsync({

        type:"blob"

    });

    const zipUrl =
    URL.createObjectURL(
        zipBlob
    );

    const a =
    document.createElement("a");

    a.href = zipUrl;

    a.download =
    "background-removed-images.zip";

    document.body.appendChild(a);

    a.click();

    document.body.removeChild(a);

    URL.revokeObjectURL(
        zipUrl
    );

}