let imgbox = document.getElementById('imgbox');
let qrimg = document.getElementById('Qrimage');
let qrinput = document.getElementById('Qrinput')



function GenerateQr(){
    qrimg.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + qrinput.value;
    imgbox.classList.add('show-image');
}

