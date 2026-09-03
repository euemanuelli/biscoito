import React, { Component } from 'react';
import './estilo.css'
 
import biscoito from './assets/biscoito.png';
 
class App extends Component{
 
    constructor(props){
        super(props);
        this.state = {
            textoFrase: ''
        };
 
        this.quebraBiscoito = this.quebraBiscoito.bind(this);
 
        this.frases = ['No campo, cada amanhecer traz uma nova oportunidade.',
    'Cavalo bom não é só parceiro de trabalho, é parceiro de vida.',
    'Quem conhece a lida do campo sabe o valor de cada conquista.',
    'Entre o cavalo e o peão existe uma parceria feita de confiança.',
    'O cheiro da terra e o som dos cascos fazem parte da vida de quem ama o campo.',
    'Na vida do campo, trabalho, respeito e dedicação fazem a diferença.',
    'Onde há cavalo, campo e coragem, existe uma história para contar.'];
 
    }
 
    quebraBiscoito(){
        let state = this.state;
        let numeroAleatorio = Math.floor(Math.random() *
        this.frases.length);
        state.textoFrase = '" ' + this.frases[numeroAleatorio]
         + ' "'
        this.setState(state);
 
    }
 
    render(){
        return(
            <div className="container">
               <img src={biscoito} className="img" alt="Biscoito da sorte" />
                <Botao nome="Abrir biscoito"
                acaoBtn={this.quebraBiscoito}/>
                <h3 className="textoFrase">
                    {this.state.textoFrase}</h3>
            </div>        
        );
    }
}
class Botao extends Component{
    render(){
        return(
            <div>
                <button onClick={this.props.acaoBtn} >
                    {this.props.nome}</button>
            </div>
        );
    }
}
 
 
 
export default App;