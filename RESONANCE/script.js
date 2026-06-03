
const statusImages = {
    idle: "images/RECONANCE-Press_to_share.png",
    live: "images/RECONANCE-Sharing_your_music.png",
    listening: "images/RECONANCE-Someone_is_listening.png"
};

const statusImage = document.getElementById("statusImage");

const drawer = document.getElementById("drawer");

const pdfUpload = document.getElementById("pdfUpload");

const pdfViewer = document.getElementById("pdfViewer");

const placeholder = document.getElementById("placeholder");

const listenerButton = document.getElementById("listenerButton");

const pdfList = document.getElementById("pdfList");

const stopButton = document.getElementById("stopButton");

stopButton.addEventListener("click", () => {

    setState("idle");

});

let uploadedPdfs = [];

let currentPdf = null;

let state = "idle";

let currentState = "idle";


function setState(state){

    currentState = state;

    statusImage.src = statusImages[state];

    if(state === "idle"){
        stopButton.classList.remove("show");
    }

    if(state === "live"){
        stopButton.classList.add("show");
    }

    if(state === "listening"){
        stopButton.classList.add("show");
    }
}

statusImage.addEventListener("click", () => {

    if(currentState === "idle"){
        setState("live");
    }

});


//listenerButton.addEventListener("click", () => {
//
//    setState("listening");
//
//});

pdfUpload.addEventListener("change",(e)=>{

    const files =
    Array.from(e.target.files);

    files.forEach(file=>{

        uploadedPdfs.push({

            name:file.name,

            url:URL.createObjectURL(file)

        });

    });

    renderPdfList();

});


function renderPdfList(){

    pdfList.innerHTML = "";

    uploadedPdfs.forEach((pdf,index)=>{

        const item =
        document.createElement("div");

        item.className = "pdf-item";

        item.innerHTML = `
            <div class="pdf-name">
                ${pdf.name}
            </div>

            <div class="pdf-actions">

                <button onclick="openPdf(${index})">
                    Open
                </button>

                <button onclick="deletePdf(${index})">
                    Delete
                </button>

            </div>
        `;

        pdfList.appendChild(item);

    });

}

function openPdf(index){

    const pdf = uploadedPdfs[index];

    currentPdf = index;

    pdfViewer.src = pdf.url;

    pdfViewer.style.display = "block";

    placeholder.style.display = "none";

}

function deletePdf(index){

    URL.revokeObjectURL(
        uploadedPdfs[index].url
    );

    uploadedPdfs.splice(index,1);

    renderPdfList();

}

function openDrawer() {
    drawer.classList.toggle("active");
}

async function pollListenerStatus() {

    try {

        const response = await fetch(
            "http://192.168.0.102:8000/listener_status.txt?t=" + Date.now()
        );

        const status = (await response.text()).trim();

        if (status === "listening") {
            setState("listening");
        } else {
            setState("live");
        }

    } catch (err) {
        console.log(err);
    }
}

setInterval(pollListenerStatus, 1000);
pollListenerStatus();
