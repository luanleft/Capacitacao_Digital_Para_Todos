# Capacitação Digital para Todos

Guia gratuito para jovens e adultos que estão aprendendo a usar o celular e a internet em São João de Meriti (RJ). O material pode ser usado durante uma aula pelo Google Meet ou para estudar de forma independente.

Projeto de extensão de Luan Magalhães, estudante de Análise e Desenvolvimento de Sistemas da UNINTER. O projeto contribui para o [ODS 4 da ONU, Educação de qualidade](https://brasil.un.org/pt-br/sdgs/4).

## Como usar

1. Abra `index.html` no navegador. Mantenha as pastas `assets`, `js` e `style` ao lado dele.
2. Escolha um dos seis temas ou digite uma tarefa na busca. Experimente “enviar currículo”, “senha” ou “Pix”.
3. Siga as instruções numeradas, amplie a imagem se precisar e responda à pergunta de prática.
4. Use “Marcar como concluído” para acompanhar o seu progresso. Toque em “Todos os temas” para voltar ao início das lições.

Use os botões A− e A+ para ajustar o texto. O botão de lua ou sol muda o tema. Na busca, use as setas para escolher um resultado e Enter para abrir. A tecla Esc fecha a busca, o menu ou uma imagem ampliada.

Para compartilhar uma tarefa com a turma, copie o endereço da página publicada com o trecho final, como `#email`, `#pix` ou `#senhas`. A opção “Imprimir” no alto de uma lição imprime esse tema. “Imprimir guia”, no rodapé, abre a versão completa para impressão.

## Como publicar a atualização

1. Extraia o ZIP em uma pasta de trabalho.
2. No [repositório do projeto](https://github.com/luanleft/Capacitacao_Digital_Para_Todos), copie o conteúdo extraído para a raiz do projeto. Atualize os arquivos correspondentes sem apagar os demais. O arquivo `index.html` deve ficar diretamente na raiz, sem uma pasta adicional.
3. Confira as alterações e faça o commit na branch usada pelo GitHub Pages.
4. Quando a publicação terminar, abra o [guia no GitHub Pages](https://luanleft.github.io/Capacitacao_Digital_Para_Todos/) e teste a busca e as imagens no celular.

## Como editar

- `index.html` contém os textos, as etapas, as perguntas, as referências e o glossário. Cada atributo `data-search` define o nome de um resultado de busca. Mantenha os identificadores das seções para preservar os links compartilhados.
- `style/styles.css` define cores, tamanhos, disposição dos elementos e estilos de impressão.
- `js/main.js` controla a navegação, a busca, os exercícios e as preferências de leitura.
- `assets/` reúne a ilustração, a marca, as imagens das lições e o QR Code. A pasta `assets/fonts/` contém as fontes locais e suas licenças.

O site usa HTML, CSS e JavaScript. Não requer instalação, compilação ou servidor para uso local. O conteúdo didático funciona sem internet depois que os arquivos são baixados. Os sites de referência e a pasta de avaliação dependem de conexão.

## Privacidade e avaliação

O navegador guarda o tamanho das letras, o tema e as lições concluídas em `localStorage`, quando disponível. O progresso fica no navegador e pode ser perdido ao limpar os dados do site. As buscas e as respostas dos exercícios são processadas no aparelho.

O QR Code e o botão de avaliação levam à mesma pasta do Google Drive do projeto original. Antes de uma turma enviar relatos, confira as permissões de envio e de visualização com uma conta de participante. Evite expor os áudios de uma turma para outra. Se alterar o destino, atualize o link em `#evidencias` e a imagem `assets/qrcode.png` juntos.

## Créditos

As fontes consultadas estão vinculadas às respectivas lições. As capturas de tela e o QR Code foram preservados do projeto original. A ilustração de capa foi gerada para esta versão do guia. DM Sans e Bricolage Grotesque usam a SIL Open Font License. Os ícones de interface incluem elementos do Lucide. As licenças acompanham os arquivos em `assets/` e `assets/fonts/`.
