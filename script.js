const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");

let filesArray = [];

/* CLICK TO UPLOAD */

dropArea.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", (e)=>{
    handleFiles(e.target.files);
});

/* DRAG EVENTS */

dropArea.addEventListener("dragover", (e)=>{
    e.preventDefault();
    dropArea.classList.add("dragover");
});

dropArea.addEventListener("dragleave", ()=>{
    dropArea.classList.remove("dragover");
});

dropArea.addEventListener("drop", (e)=>{
    e.preventDefault();
    dropArea.classList.remove("dragover");

    handleFiles(e.dataTransfer.files);
});

/* HANDLE FILES */

function handleFiles(files){

    [...files].forEach(file=>{
        filesArray.push(file);
    });

    renderPreview();
}

/* PREVIEW */

function renderPreview(){

    preview.innerHTML="";

    filesArray.forEach((file,index)=>{

        const card = document.createElement("div");
        card.className="file-card";

        let filePreview = "";

        if(file.type.startsWith("image/")){
            filePreview = `<img src="${URL.createObjectURL(file)}">`;
        }else{
            filePreview = `<div style="font-size:40px">📄</div>`;
        }

        card.innerHTML=`
            ${filePreview}
            <div class="file-name">${file.name}</div>
            <button class="remove" onclick="removeFile(${index})">×</button>
        `;

        preview.appendChild(card);
    });
}

/* REMOVE FILE */

function removeFile(index){
    filesArray.splice(index,1);
    renderPreview();
}
