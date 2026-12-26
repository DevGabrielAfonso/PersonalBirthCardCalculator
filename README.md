# Calculadora de Arcano Pessoal

Aplicação web que calcula o arcano maior do tarô correspondente a uma data de nascimento e mostra a carta.

**Demo:** https://devgabrielafonso.github.io/PersonalBirthCardCalculator/

## Funcionalidades

- Seleção da data de nascimento
- Cálculo do número do arcano
- Exibição do nome e da imagem da carta

## Como o cálculo funciona

1. Somam-se todos os dígitos da data de nascimento.
2. Se a soma for maior que 22, os dígitos do resultado são somados novamente.
3. O número obtido indica o arcano.

Exemplo para 15/08/2000:

```
2 + 0 + 0 + 0 + 0 + 8 + 1 + 5 = 16  →  A Torre
```

## Tecnologias

- HTML, CSS e JavaScript (sem frameworks)
- Fonte Faculty Glyphic (Google Fonts)

## Como executar localmente

```bash
git clone https://github.com/DevGabrielAfonso/PersonalBirthCardCalculator.git
cd PersonalBirthCardCalculator
```

Abra o `index.html` no navegador. Não há dependências para instalar.

## Estrutura do projeto

```
├── img/          # Imagens dos 22 arcanos maiores
├── index.html    # Estrutura da página
├── script.js     # Cálculo e exibição do resultado
└── style.css     # Estilos
```

## Autor

Gabriel Afonso — [GitHub](https://github.com/DevGabrielAfonso)

## Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).
