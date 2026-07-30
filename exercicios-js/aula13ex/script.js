function carregar() {
    center;
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    var hora = 22
    msg.innerHTML = `Agora sao ${hora} horas. `
    if (hora >= 0 && hora < 12) {
        // BOM DIA!
        img.src = ('de-manha.png')
        document.body.style.background = '#e2cd9f'
    } else if (hora >= 12 && hora <= 18) {
        // BOA TARDE!
        img.src = ('de-tarde.png')
        document.body.style.backround = '#b9846f'
    } else {
        // BOA NOITE!
        img.src = ('de-noite.png')
        document.body.style.background = '#515154'
    }
}

