# Capacitação Digital para Todos

Guia gratuito para jovens e adultos de São João de Meriti (RJ) que estão aprendendo a usar o celular e a internet. Pode ser usado em uma aula pelo Google Meet ou para estudar por conta própria.

**[Acessar o guia](https://luanleft.github.io/Capacitacao_Digital_Para_Todos/)**

Sou Luan Magalhães, estudante de Análise e Desenvolvimento de Sistemas da UNINTER, e desenvolvi este guia como meu projeto de extensão. Ele contribui para os Objetivos de Desenvolvimento Sustentável da ONU [4, Educação de qualidade](https://brasil.un.org/pt-br/sdgs/4), e 10, Redução das desigualdades.

## Como usar

1. Escolha um dos seis temas ou busque uma tarefa, como “enviar currículo”, “senha” ou “Pix”.
2. Siga os passos numerados. Se precisar, amplie a imagem.
3. Responda à pergunta de prática.
4. Toque em “Marcar como concluído” para acompanhar seu progresso.

Para voltar à lista de lições, toque em “Todos os temas”.

### Recursos de leitura e navegação

| Recurso | Como usar |
|---|---|
| Tamanho do texto | Botões A− e A+ |
| Tema claro ou escuro | Botão de lua ou sol |
| Busca pelo teclado | Setas para escolher e Enter para abrir |
| Fechar busca, menu ou imagem | Tecla Esc |
| Compartilhar uma lição | Copie o endereço com o final, como `#email`, `#pix` ou `#senhas` |
| Imprimir uma lição | “Imprimir”, no alto da lição |
| Imprimir o guia completo | “Imprimir guia”, no rodapé |

## Como executar no computador

Baixe o projeto e abra `index.html` no navegador, mantendo as pastas `assets`, `js` e `style` ao lado dele.

O site usa HTML, CSS e JavaScript, sem instalação, compilação ou servidor. Depois de baixado, o conteúdo didático funciona sem internet. Os sites de referência e a pasta de avaliação precisam de conexão.

## Estrutura do projeto

| Caminho | Conteúdo |
|---|---|
| `index.html` | Textos, etapas, perguntas, referências e glossário |
| `style/styles.css` | Cores, tamanhos, layout e impressão |
| `js/main.js` | Navegação, busca, exercícios e preferências de leitura |
| `assets/` | Ilustração, marca, imagens e QR Code |
| `assets/fonts/` | Fontes locais e licenças |

Ao editar o `index.html`:

- cada atributo `data-search` define o nome de um resultado da busca;
- mantenha os identificadores das seções para não quebrar links compartilhados.

## Como publicar

1. Copie os arquivos para a raiz do [repositório](https://github.com/luanleft/Capacitacao_Digital_Para_Todos), com o `index.html` fora de subpastas.
2. Faça o commit na branch usada pelo GitHub Pages.
3. Após a publicação, teste a busca e as imagens no celular.

## Privacidade e avaliação

O navegador guarda o tamanho do texto, o tema e as lições concluídas em `localStorage`, quando disponível. Limpar os dados do site pode apagar o progresso. As buscas e as respostas dos exercícios são processadas no próprio aparelho.

O QR Code e o botão de avaliação levam a uma pasta do Google Drive. Antes de pedir relatos a uma turma:

- confira as permissões de envio e visualização com uma conta de participante;
- evite que os áudios de uma turma fiquem visíveis para outra;
- se mudar o destino, atualize o link em `#evidencias` e a imagem `assets/qrcode.png`.

## Créditos

As fontes consultadas estão indicadas em cada lição. As capturas de tela e o QR Code vêm do projeto original, e a ilustração de capa foi gerada para esta versão.

As fontes DM Sans e Bricolage Grotesque usam a SIL Open Font License. Os ícones incluem elementos do Lucide. As licenças estão em `assets/` e `assets/fonts/`.
