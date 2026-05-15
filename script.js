function toggleCard(event, card){

   if (event.shiftKey) {
              abrirModal();
        return;
    }

   if(card.classList.contains('shrunk'))
   {
        card.classList.remove('shrunk');
   } else{
    card.classList.add('shrunk');
   }

}

const modal = document.getElementById("modalOverlay");

function abrirModal(){
    modal.classList.add("active");
}

function fecharModal(){
    modal.classList.remove("active");
}

modal.addEventListener("click", (event) => {

    // se clicou no fundo
    if(event.target === modal){
        fecharModal();
    }

});