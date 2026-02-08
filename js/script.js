// O .trim() é essencial para o teste 4 passar!
const comando = gets().trim();

// O desafio EXIGE o uso de switch case
switch (comando) {
  case "horario":
    print("Atendemos das 8h as 18h");
    break;

  case "telefone":
    print("Nosso telefone e 4002-8922");
    break;

  case "servicos":
    print("Oferecemos suporte, vendas e consultoria");
    break;

  case "sair":
    print("Sair");
    break;

  default:
    // Atenção: "invalido" com "i" minúsculo conforme o exemplo
    print("Comando invalido");
    break;
}
