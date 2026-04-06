
import { useState } from "react";

export default function DepositoDuplo() {
  const [dinheiro, setDinheiro] = useState(0);

  const transferir = () => {
    setDinheiro(valor => valor + 100);
    setDinheiro(valor => valor + 100);
  };

  return <button onClick={transferir}>Depositar R$ 200,00</button>;
}