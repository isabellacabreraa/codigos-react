
import CartaoUsuario from "./components/CartaoUsuario";
import ContadorTravado from "./components/ContadorTravado";
import ListaInvisivel from "./components/ListaInvisivel";
import PainelAlunos from "./components/PainelAlunos";
import ListagemAntiga from "./components/ListagemAntiga";
import AlertaPerigoso from "./components/AlertaPerigoso";
import BuscaSegura from "./components/BuscaSegura";
import Mural from "./components/Mural";
import CaixaVermelha from "./components/CaixaVermelha";
import AtualizaOcupacao from "./components/AtualizaOcupacao";
import Catalogo from "./components/Catalogo";
import PainelVip from "./components/PainelVip";
import DepositoDuplo from "./components/DepositoDuplo";
import BuscaAtenta from "./components/BuscaAtenta";

export default function App() {
  const produtos = [
    { id: 1, nome: "Notebook" },
    { id: 2, nome: "Mouse" }
  ];

  return (
    <div>
      <CartaoUsuario nomePerfil="João" idade={25} />
      <ContadorTravado />
      <ListaInvisivel />
      <PainelAlunos />
      <ListagemAntiga />
      <AlertaPerigoso />
      <BuscaSegura />
      <Mural />
      <CaixaVermelha />
      <AtualizaOcupacao />
      <Catalogo produtos={produtos} />
      <PainelVip isVip={true} />
      <DepositoDuplo />
      <BuscaAtenta />
    </div>
  );
}