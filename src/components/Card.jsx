import foto from "../img/moonleap_logo.png";

function Card(){

    const nome = "Moon Boy";
    const nome_jogo = "Moonleap";
    const desenvolvedora = "Guselect";
    const engine = "Game Maker";

    function mensagem (){
      alert("aaaaaaaaaaaaaaaaaaaaaaaaaaaaa")
    }
    return(
      <div className="card">
        <img src = {foto} alt= "foto"/>
        <h1>
          {nome}
        </h1>
        <h3>
          <strong>Nome do Jogo:</strong> {nome_jogo}
        </h3>
        <p>
          <strong>Dev:</strong> {desenvolvedora}
        </p>
        <p>
          <strong>Engine:</strong> {engine}
        </p>
        <a 
          href="https://store.steampowered.com/app/2166050/Moonleap/"
          target="_blank"
          rel="noopener noreferrer"
        >
        <button>
          Comprar o jogo
        </button>
        </a>
      </div>
    )
}

export default Card;