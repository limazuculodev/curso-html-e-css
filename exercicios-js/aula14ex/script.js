function verificar() {
    let data = new Date()
    let ano = data.getFullYear()
    let fano = document.getElementById('txtano')
    let res = document.getElementById('res')

    if (fano.value.length == 0 || Number(fano.value) > ano) {
        alert('[ERRO] Verifique os dados!')
    } else {
        let fsex = document.getElementsByName('radsex')
        let idade = ano - Number(fano.value)
        let genero = ''
        
        // VARIÁVEL DA IMAGEM (IMPORTANTE)
        let img = document.createElement('img')
        img.setAttribute('id', 'foto')

        if (fsex[0].checked) {
            genero = 'Homem'
            if (idade <= 5) {
                img.src = 'bebemenino3.png'
            } else if (idade < 60) {
                img.src = 'homemjovem3.png'
            } else {
                img.src = 'homemvelho3.png'
            }
        } else {
            genero = 'Mulher'
            if (idade <= 5) {
                img.src = 'bebemenina4.png'
            } else if (idade < 60) {
                img.src = 'mulher-jovem3.png'
            } else {
                img.src = 'mulhervelha3.png'
            }
        }

        res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
        res.appendChild(img)
    }
}