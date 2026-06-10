// =========================
// ELEMENTS
// =========================

const removeBtn =
document.getElementById("removeBtn");

const downloadAllBtn =
document.getElementById("downloadAllBtn");

const loader =
document.getElementById("loader");

// =========================
// LOADER FUNCTIONS
// =========================

function showLoader() {

    loader.style.display = "flex";

}

function hideLoader() {

    loader.style.display = "none";

}

// =========================
// ALERT SYSTEM
// =========================

function showMessage(message) {

    alert(message);

}

// =========================
// REMOVE BUTTON
// =========================

removeBtn.addEventListener(
    "click",
    async function () {

        const files =
        getUploadedImages();

        if(files.length === 0){

            showMessage(
                "Please upload images first."
            );

            return;
        }

        showLoader();

        try{

            await processImages(files);

        }
        catch(error){

            console.error(error);

            showMessage(
                "Error processing images."
            );
        }

        hideLoader();

    }
);

// =========================
// DOWNLOAD ZIP
// =========================

downloadAllBtn.addEventListener(
    "click",
    async function(){

        if(
            processedImages.length === 0
        ){

            showMessage(
                "No processed images available."
            );

            return;
        }

        try{

            await downloadZip();

        }
        catch(error){

            console.error(error);

            showMessage(
                "ZIP download failed."
            );
        }

    }
);

// =========================
// APP START
// =========================

window.addEventListener(
    "load",
    function(){

        console.log(
            "BG Remover Pro Loaded"
        );

    }
);