// Lista de vídeos do YouTube (IDs extraídos das URLs)
const channels = [
    { id: 'Ejkb_YpuHWs', name: 'Começa aqui o novo curso de HTML5 e CSS3' },
    { id: 'jgQjeqGRdgA', name: 'O que vamos aprender no módulo 01?' },
    { id: 'VfIXgGJWLvA', name: 'Precisamos fazer um acordo' },
    { id: '57wyfS560Uk', name: 'Será que este curso é para mim?' },
    { id: '0zLjVhHdOm8', name: 'Melhores livros para aprender HTML5 e CSS3' },
    { id: 'F74GKCLXUWM', name: 'Como a Internet chega na minha casa?' },
    { id: 'nlO5hySqJFA', name: 'Como a Internet funciona?' },
    { id: 'RFHSt1PCy0k', name: 'O que é domínio e hospedagem?' },
    { id: 'B4FU3NFRTDw', name: 'A diferença entre HTML, CSS e JavaScript' },
    { id: 'iSqf2iPqJNM', name: 'Front-end, Back-end e Full stack' },
    { id: 'UForX7ehChM', name: 'Instalando todas as ferramentas' },
    { id: 'E6CdIawPTh0', name: 'Seu primeiro código HTML' },
    { id: 'f6NTJdtEFOc', name: 'Parágrafos e Quebras' },
    { id: 'nhMdFe3WwYc', name: 'Símbolos e Emoji no seu site' },
    { id: 'bDULqeGEvAw', name: 'Você tem o direito de usar qualquer imagem no seu site?' },
    { id: 'xg-vHgLF0mI', name: 'Quais são os formatos para imagens na Web?' },
    { id: '8rkuukKA8a4', name: 'O tamanho das imagens importa para um site?' },
    { id: 'CwOmEetWMnU', name: 'A tag img em HTML5' },
    { id: '1ZeettFfxys', name: 'Como mudar o favicon de um site' },
    { id: 'aiOEBhozEOg', name: 'Hierarquia de Títulos' },
    { id: 'HaSgt1hK2Fs', name: 'Semântica na HTML5 é importante' },
    { id: 'T-d_hsO3hUI', name: 'Negrito e Itálico do jeito certo' },
    { id: '8TgKFYkcO5Y', name: 'Formatações adicionais em HTML' },
    { id: '4ynvsrkamt8', name: 'Citações e Códigos' },
    { id: 'JlE0pzESf5g', name: 'Listas OL e UL' },
    { id: 'Ez1kgIyoGuE', name: 'Listas mistas e de definição' },
    { id: 'LeOVXQDsAIY', name: 'Links e Âncoras em HTML5' },
    { id: 'LeLnlT-ZKw8', name: 'Links internos' },
    { id: 'Jszz7M676y8', name: 'Links para download' },
    { id: 'suL56Mdx22Y', name: 'Desafios propostos' },
    { id: 'E01LDVj0Rpg', name: 'Imagens Dinâmicas' },
    { id: 'cAgkwPWE4hU', name: 'Imagens que se adaptam sozinhas' },
    { id: '4OZYsFl-J9s', name: 'Colocando áudio no seu site' },
    { id: 'DjOSM72cYac', name: 'Formatos de vídeo para seu site' },
    { id: 'TCeyIwFGkYo', name: 'Vídeos em hospedagem própria' },
    { id: '3hng-hmSv2Y', name: 'Incorporação de vídeos externos' },
    { id: 'gqrySQQzvvQ', name: 'Desafio: um site com vídeos' },
    { id: 'byqhpuVpvEI', name: 'Estilos CSS inline' },
    { id: 'fzyab4P2pn8', name: 'Estilos CSS internos' },
    { id: '-i1JVMspDJQ', name: 'Estilos CSS externos' },
    { id: 'xYLizixflv4', name: 'Fim do Módulo 1: Certificados liberados' },
    { id: 'vPNIAJ9B4hg', name: 'O que vamos aprender no módulo 02?' },
    { id: 'A8UNBs7nxw4', name: 'Psicologia das Cores' },
    { id: 'uKjKnztS3cY', name: 'Representando Cores com CSS3' },
    { id: 'E2gaDa4ZaTc', name: 'Harmonia de cores' },
    { id: 'KC8dm9OvIOU', name: 'Paleta de cores' },
    { id: 'Swh0Yt2s5Zs', name: 'Como capturar cores da tela?' },
    { id: '_P-guJX-TtU', name: 'Como criar degradê com CSS ?' },
    { id: 'reFQrqxOzsg', name: 'Criando um exemplo real' },
    { id: 'm54omTveWa8', name: 'Primeiros passos em Tipografia' },
    { id: 'YZfzstEquas', name: 'Anatomia do tipo' },
    { id: 'dMp1UFD8_lE', name: 'Famílias de fonte com CSS' },
    { id: 'NGfPXJGiNH8', name: 'Tamanho de fonte e suas medidas' },
    { id: 'oHj5ez1bSkc', name: 'Peso, estilo e shorthand font' },
    { id: 'FLuQonci9wU', name: 'Usando Google Fonts' },
    { id: '3YIXnxA1kqg', name: 'Usando fontes externas baixadas' },
    { id: 'XTtfM0L7Co0', name: 'Capturando as fontes usadas em um site' },
    { id: 'i_c5Fzk807M', name: 'Detectando fontes dentro de imagens' },
    { id: 'tJTtp4qyqdE', name: 'Alinhamento de textos com CSS' },
    { id: 'TZuVpJmSNSE', name: 'Usando o id com CSS' },
    { id: 'zXfTjPrMC_0', name: 'As diferenças entre id e class' },
    { id: 'WPtRX4n0UJs', name: 'Pseudo-classes em CSS' },
    { id: 'vMlrcOVr7po', name: 'Pseudo-elementos em CSS' },
    { id: '3ZFYXkzXhqE', name: 'Modelo de Caixas: primeiros passos' },
    { id: 'rXF1okX0v9E', name: 'Modelo de Caixas na prática (parte 1)' },
    { id: '-CPoDvZLQ6k', name: 'Modelo de Caixas na prática (parte 2)' },
    { id: 'JPMm-jyKOaM', name: 'Grouping Tags em HTML5' },
    { id: 'JACiDRNWjjQ', name: 'Sombra nas Caixas' },
    { id: 'PGIrTzQqpqo', name: 'Caixas com vértices arredondados' },
    { id: 'n0rjAs_Im4w', name: 'Bordas decoradas' },
    { id: 'xS2D9x8odoE', name: 'DESAFIO do Módulo 2' },
    { id: 'cKEA0-MOhOs', name: 'Criando um projeto a partir do zero' },
    { id: 'YB9c1Zg_Ln4', name: 'Navegando pelo projeto pronto' },
    { id: 'Zju-c3YWgSg', name: 'Planejando a estrutura do seu site' },
    { id: 'D7jnoo7UHKE', name: 'Transformando o layout em código' },
    { id: 'I_vi2q6sC1k', name: 'Organizando o conteúdo do site' },
    { id: '3S5ts5bzvzM', name: 'Variáveis em CSS' },
    { id: 'WcGPSeuJDJ0', name: 'Responsividade para sites' },
    { id: 'rAdHLNBTCgs', name: 'Responsividade na prática' },
    { id: 'TrfhQwSYCEk', name: 'Configurando o header e o menu do site' },
    { id: '_KglicHxv3g', name: 'Melhorando o formato do conteúdo' },
    { id: 'pdomr7thueI', name: 'Rodapé, conteúdo periférico e links' },
    { id: 'u9NE0jInb_c', name: 'Tornando um vídeo responsivo' },
    { id: 'V502R5sbIh4', name: 'Fim do Módulo 2: certificados liberados' },
    { id: 'ofFgnDtn_1c', name: 'O que vamos aprender no módulo 3?' },
    { id: 'GDGMf2bnHlE', name: 'O que é Git e GitHub?' },
    { id: 'NgWExh3bswg', name: 'Instalando Git e GitHub no PC' },
    { id: '1QTi8nIlK1o', name: 'Criando conta no GitHub' },
    { id: 'P0Hvrf8T3zo', name: 'Primeiro repositório git e GitHub' },
    { id: 'Sbcu_GuySjo', name: 'Gerenciando Repositórios GitHub' },
    { id: '_jI3782DGDc', name: 'Hospedando site gratuitamente com GitHub Pages' },
    { id: 'ejQwG2cvWxg', name: 'Manutenção em sites hospedados no GitHub Pages' },
    { id: 'g5orqzMzwkY', name: 'Recursos Sociais do GitHub' },
    { id: 'sRBSr9X5nAQ', name: 'Clonando Repositórios GitHub' },
    { id: 'c-MATEcIuPQ', name: 'GitHub em vários PCs' },
    { id: 'sms5H5cKDy4', name: 'Download das imagens do capítulo' },
    { id: '9hV5oXi80-A', name: 'Colocando uma imagem de fundo no seu site' },
    { id: '_5KoMUMCTG0', name: 'Imagens que se repetem no fundo do site' },
    { id: 'RpcmGqvzWxQ', name: 'Configurando a posição da imagem no fundo do site' },
    { id: 'lNaoi5AUCsc', name: 'Mudando o tamanho da imagem de fundo do site' },
    { id: 'PzJwwA6LVts', name: 'background-attachment e shorthand' },
    { id: '-w0Qo_qQiRg', name: 'Centralização vertical de caixas' },
    { id: 'cz7AoKGcwlY', name: 'Um projeto completo usando HTML e CSS' },
    { id: 'V8kF1WZisbg', name: 'Download e organização dos arquivos' },
    { id: 'e-HB90dx_CI', name: 'Ajustes no HTML do projeto' },
    { id: '82vIYws5wF8', name: 'Ajustes no CSS do projeto' },
    { id: '0bBBaHNkzVE', name: 'Colocando as fontes ao projeto' },
    { id: 'UnYur3GqcDc', name: 'Imagens com efeito Parallax simples' },
    { id: '78hBqKLaWCU', name: 'Hospedando o Projeto Cordel gratuitamente' },
    { id: '9IF4xvg5rWI', name: 'Ainda podemos usar tabelas em HTML?' },
    { id: 'lIiZu-94PBk', name: 'Sua primeira tabela em HTML' },
    { id: 'djvX6p9l-Rk', name: 'Alinhando o conteúdo em tabelas' },
    { id: 'XmrNuqmmckM', name: 'Aprendendo a trabalhar com tabelas grandes' },
    { id: 'ZnjU3PzhGi0', name: 'Caption e Escopo de títulos em tabelas' },
    { id: 'IYUiFRE5hpI', name: 'Efeito Zebrado na tabela com HTML e CSS;' },
    { id: 'k277B58kC9c', name: 'Cabeçalho fixo em tabelas grandes' },
    { id: 'olZgL09uDAU', name: 'Mesclagem de células' },
    { id: 'MnznvoNuy-I', name: 'Desafios (parte 1)' },
    { id: 'JJXLr02Gx_c', name: 'Exemplo de tabela completa' },
    { id: 'muKp1-jcs3Q', name: 'Escopos de grupo' },
    { id: 'V2gVaqTSRmo', name: 'Desafios (parte 2)' },
    { id: '1Ro7rjINNb0', name: 'Agrupando Colunas com colgroup' },
    { id: '-0CgGstWMcA', name: 'Tabelas responsivas' },
    { id: 'XJ10-IKH8ig', name: 'Fim do Módulo 3. O Módulo 4 de HTML5 vem aí! (revelamos aqui)' },
    { id: 'zHKHMmEG9vE', name: 'O que vamos aprender no módulo 4?' },
    { id: 'GWULnkTnapM', name: 'O iframe ainda pode ser usado?' },
    { id: 'eAxGt3ObQ24', name: 'Configurando iframes' },
    { id: 'G8H5jhabq8k', name: 'Conteúdo local no iframe' },
    { id: 'y6CKgnBYs5E', name: 'Navegação no iframe' },
    { id: '8Jb75kIqUQs', name: 'Conteúdo no iframe por código' },
    { id: '_bYRQTnFXF8', name: 'Inconvenientes do iframe' },
    { id: 'mRhjlDN4Ezo', name: 'Tornando iframes mais seguros' },
    { id: 'dzhJsc1YszU', name: 'Dicas para iframes melhores' },
    { id: 'hPze5_OYqBw', name: 'Criando um projeto do zero' },
    { id: 'Rgji4o96ZhA', name: 'Vamos começar o projeto' },
    { id: 'HUnltyZ9Rxg', name: 'Criando a página inicial do projeto' },
    { id: 'Gx-zp0aaOto', name: 'Posicionando o conteúdo do site' },
    { id: '1kOhJr4DXIg', name: 'Criando os botões para redes sociais' },
    { id: 'ar5UB2MxraE', name: 'Criando as páginas de cada rede social' },
    { id: 'z30JMe5Cufs', name: 'Personalizando as imagens do projeto' },
    { id: 'Wa1Ji2t2gmc', name: 'Como criar formulários com HTML5' },
    { id: 'MqdSffM1HZc', name: 'Usar Label vai melhorar seus formulários' },
    { id: 'rcaXavXsWGA', name: 'Métodos GET e POST para formulários' },
    { id: 'SinNyasc-zU', name: 'Criando caixas de texto e de senha' },
    { id: '7P22zubU6i8', name: 'Elementos number, month, date e time em formulários HTML' },
    { id: 'jX7v3lFdnvg', name: 'Compatibilidade com navegadores' },
    { id: 'SRMEHklQC4M', name: 'Formulários com telefone e e-mail' },
    { id: 'iGDHFa4znHE', name: 'Checkbox e Radio button em HTML' },
    { id: 'acOURIAlB1Q', name: 'Elementos color, range e file em HTML' },
    { id: 'PFGmSEj2wIo', name: 'Select, datalist e textarea em HTML' },
    { id: '8b6K4UQDm7w', name: 'Elemento output em formulários HTML' },
    { id: '9rY8V2rvP2o', name: 'O que são Media Queries em CSS' },
    { id: 'DMYlN21ajtU', name: 'Criando um site com versão para impressora' },
    { id: 'VGD5Uy1C8Cw', name: 'Múltiplas Media Features com CSS' },
    { id: 'IRCDwdZLlX4', name: 'Seguindo a orientação do dispositivo' },
    { id: 'DkA_OQgjjKg', name: 'Reunindo tudo em um único CSS' },
    { id: 'q6SZKTHUQiw', name: 'Mobile First' },
    { id: 'wU80w4xbNxQ', name: 'Iniciando um site mobile first' },
    { id: 'S8YXMqDsbhA', name: 'Device breakpoints' },
    { id: 'Zp3fnf99kTg', name: 'Menu responsivo com HTML5 e CSS3' },
    { id: '67W4NdxW1kw', name: 'Configurando o layout do projeto' },
    { id: 'Dd6Z3gkud18', name: 'Criando um menu hambúrguer' },
    { id: 'T1rfhkmcH00', name: 'Media Queries para outros dispositivos' },
    { id: '4NB0_DPpjak', name: 'Tela de login responsiva só com HTML e CSS' },
    { id: 'AKj3L3ouVAk', name: 'Versão mobile first da tela de login' },
    { id: 'Ec7Vu96wdpA', name: 'Outras Media Queries para o projeto' },
    { id: 'htekZ2wA7Zo', name: 'Criando o formulário de login' },
    { id: 'JDS9ZLpoS6E', name: 'Aplicando estilo ao formulário de login' },
    { id: 'c2PePX8joKc', name: 'Finalizando projeto tela de login' },
    { id: 'rqvn_c2n9Eg', name: 'O que vamos aprender no módulo 5?' },
    { id: 'YeGn9nGies0', name: 'Primeiros passos com Flexbox CSS' },
    { id: 'qtGI16QcV1U', name: 'Direções e Eixos Flexbox CSS' },
    { id: 'KRk3tjIZeFI', name: 'Empacotamento e fluxo no Flexbox CSS' },
    { id: 'KKdr1KZeFqk', name: 'Alinhamento nos eixos Flexbox' },
    { id: 'gfimpySRhUI', name: 'Centralização absoluta com Flexbox' },
    { id: 'qMTX98pCwXA', name: 'Alinhamento de elementos empacotados no Flexbox' },
    { id: 'D7jeyyfigBM', name: 'Anatomia dos itens Flexbox' },
    { id: 'J8iyHpOoLSU', name: 'Propriedade flex-basis em Flexbox' },
    { id: 'Le_rq-Cz_mo', name: 'Controle do tamanho de itens flexíveis' },
    { id: 'JSf4HuF52g0', name: 'A propriedade flex' },
    { id: 'VlAv9_R_rNY', name: 'Criando um menu com Flexbox (parte 1)' },
    { id: 'MXYtSrkHdCs', name: 'Criando um menu com Flexbox (parte 2)' },
    { id: 'hlp3C9QI3Qk', name: 'Menu Responsivo com Flexbox e Media Queries na Prática' },
    { id: 'VBGMnFHRqcY', name: 'Conteúdo flexível apenas com Flexbox (parte 1)' },
    { id: 'U9-L5yXiNyE', name: 'Conteúdo flexível apenas com Flexbox (parte 2)' },
    { id: 'Homo-ORr-9o', name: '🐸 Jogo que vai te ensinar Flexbox CSS' },
    { id: 'ue1VadygZT8', name: '🐸 Flexbox Froggy: resposta de todos os desafios' },
    { id: 'p8q2_VIk-2Y', name: 'O que é Grid Layout?' },
    { id: 'u1m7ukyC0Yg', name: 'A Anatomia de um Grid' },
    { id: 'rPUK2-dzTmg', name: 'Propriedades de container para Grids (parte 1)' },
    { id: '1FKUfMWBcLM', name: 'CSS Grid Layout na prática (parte 1)' },
    { id: 'RK3TLfFqEDw', name: 'Propriedades de container para Grids (parte 2)' },
    { id: 'k3wb4g6exi8', name: 'CSS Grid Layout na prática (parte 2)' },
    { id: 'q3q3zqyg9_E', name: 'Propriedades de container para Grids (parte 3)' },
    { id: 'eWxNsMI4UWc', name: 'Propriedades de container para Grids (parte 4)' },
    { id: 'UhvHw8SSWVs', name: 'CSS Grid Layout na prática (parte 3)' },
    { id: '4qZ0BL5vauQ', name: 'Propriedades de itens para Grids (parte 1)' },
    { id: 'CGNZnoGiXQc', name: 'Mão na Massa: Posicionando Itens no Grid Layout)' },
    { id: 'HTCaQ28xPMU', name: 'CSS Grid: Shorthands para Itens' },
    { id: 'dwjiUzr_XDg', name: 'Desafio: Criando um Layout de Site com CSS Grid' },
    { id: 'scN0yzKgN0U', name: '🥕💧 Jogo para praticar Grid Layout' },
    { id: 'AXqAhjRHuSY', name: '🥕💧 Grid Garden: resposta de todos os desafios' },
    { id: '6PkfO7jrCLk', name: '🏁🏆 Crie seu portfólio do ZERO com HTML5 e CSS3 (Projeto Final)' },
    { id: 'OJq8EFs6pjw', name: 'Preparando seu portfólio: Organizando Arquivos e Repositório do projeto' },
    { id: 'tNobiwuAaAg', name: 'Primeiro passo para construir seu portfólio' },
    { id: '_Imt5rZuYsk', name: 'Menu superior do seu portfólio' },
    { id: 'NLshoeuKLWw', name: 'Como adicionar ícones no menu com HTML5 e CSS3' },
    { id: 'uSWyhKUhhno', name: 'Construindo o layout do topo do portfólio' },
    { id: 'vl0eatPehLs', name: 'Incorporando vídeo responsivo no portfólio' },
    { id: 'KioYMUZxrSE', name: 'Barras de progresso no seu portfólio' },
    { id: 'iBW7ovHevNk', name: 'Área de Formações no Portfólio' },
    { id: 'KG5-4FOukTo', name: 'Área de Projetos do seu portfólio' },
    { id: 'rFHkMvjdB2A', name: 'Como Tornar o Header Fixo com CSS e Rolagem Suave em JavaScript' },
    { id: 'Jb-EfzqDWEo', name: 'Portfólio Profissional: Sticky Header, Grid e Preparação para Tema' },
    { id: 'fvagCmhbyNE', name: 'Seu Portfólio no Modo Escuro: Design Mais Moderno e Elegante' },
    { id: 'cXbgKlUFBRg', name: 'Módulo 5 Finalizado! Encerramento Oficial do Curso de HTML' }
];

// Estado atual
let currentChannel = 0;
let currentVolume = 100;
let isMuted = false;
let isPlaying = true;

// Elementos DOM
const iframe = document.getElementById('youtubePlayer');
const channelNumberDisplay = document.getElementById('channelNumber');
const channelListContainer = document.getElementById('channelListContainer');

// Botões de controle
const channelUpBtn = document.getElementById('channelUp');
const channelDownBtn = document.getElementById('channelDown');
const volumeUpBtn = document.getElementById('volumeUp');
const volumeDownBtn = document.getElementById('volumeDown');
const playPauseBtn = document.getElementById('playPause');
const stopBtn = document.getElementById('stop');
const muteBtn = document.getElementById('mute');

// Variável para player do YouTube API
let player;

// Carregar API do YouTube
function loadYouTubeAPI() {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

// Callback quando a API do YouTube está pronta
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtubePlayer', {
        videoId: channels[currentChannel].id,
        playerVars: {
            'playsinline': 1,
            'enablejsapi': 1,
            'controls': 1,
            'modestbranding': 1,
            'rel': 0
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

// Quando o player está pronto
function onPlayerReady(event) {
    updateChannelDisplay();
    createChannelList();
    player.setVolume(currentVolume);
}

// Quando o estado do player muda
function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.PLAYING) {
        isPlaying = true;
    } else if (event.data === YT.PlayerState.PAUSED) {
        isPlaying = false;
    }
}

// Atualizar display do canal
function updateChannelDisplay() {
    const channelNum = (currentChannel + 1).toString().padStart(2, '0');
    channelNumberDisplay.textContent = channelNum;
    
    // Atualizar lista de canais
    updateChannelListActive();
}

// Criar lista de canais
function createChannelList() {
    channelListContainer.innerHTML = '';
    
    channels.forEach((channel, index) => {
        const channelItem = document.createElement('div');
        channelItem.className = 'channel-item';
        if (index === currentChannel) {
            channelItem.classList.add('active');
        }
        
        const channelNum = document.createElement('span');
        channelNum.className = 'channel-num';
        channelNum.textContent = `Aula ${(index + 1).toString().padStart(2, '0')}`;
        
        const channelName = document.createElement('span');
        channelName.textContent = channel.name;
        
        channelItem.appendChild(channelNum);
        channelItem.appendChild(channelName);
        
        channelItem.addEventListener('click', () => {
            changeChannel(index);
        });
        
        channelListContainer.appendChild(channelItem);
    });
}

// Atualizar item ativo na lista de canais
function updateChannelListActive() {
    const items = document.querySelectorAll('.channel-item');
    items.forEach((item, index) => {
        if (index === currentChannel) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Mudar canal
function changeChannel(newChannel) {
    if (newChannel >= 0 && newChannel < channels.length) {
        currentChannel = newChannel;
        if (player && player.loadVideoById) {
            player.loadVideoById(channels[currentChannel].id);
        }
        updateChannelDisplay();
        
        // Efeito visual de mudança de canal
        addChannelChangeEffect();
    }
}

// Efeito visual de mudança de canal
function addChannelChangeEffect() {
    const screenGlass = document.querySelector('.screen-glass');
    screenGlass.style.opacity = '0.3';
    setTimeout(() => {
        screenGlass.style.opacity = '1';
    }, 200);
}

// Canal anterior
function channelUp() {
    const newChannel = currentChannel - 1;
    if (newChannel < 0) {
        changeChannel(channels.length - 1);
    } else {
        changeChannel(newChannel);
    }
}

// Próximo canal
function channelDown() {
    const newChannel = currentChannel + 1;
    if (newChannel >= channels.length) {
        changeChannel(0);
    } else {
        changeChannel(newChannel);
    }
}

// Aumentar volume
function volumeUp() {
    if (currentVolume < 100) {
        currentVolume = Math.min(100, currentVolume + 10);
        if (player && player.setVolume) {
            player.setVolume(currentVolume);
            if (isMuted) {
                player.unMute();
                isMuted = false;
                updateMuteButton();
            }
        }
        showVolumeNotification(currentVolume);
    }
}

// Diminuir volume
function volumeDown() {
    if (currentVolume > 0) {
        currentVolume = Math.max(0, currentVolume - 10);
        if (player && player.setVolume) {
            player.setVolume(currentVolume);
        }
        showVolumeNotification(currentVolume);
    }
}

// Toggle Play/Pause
function togglePlayPause() {
    if (player && player.getPlayerState) {
        const state = player.getPlayerState();
        if (state === YT.PlayerState.PLAYING) {
            player.pauseVideo();
            isPlaying = false;
        } else {
            player.playVideo();
            isPlaying = true;
        }
    }
}

// Parar vídeo
function stopVideo() {
    if (player && player.stopVideo) {
        player.stopVideo();
        isPlaying = false;
    }
}

// Toggle Mute
function toggleMute() {
    if (player) {
        if (isMuted) {
            player.unMute();
            isMuted = false;
        } else {
            player.mute();
            isMuted = true;
        }
        updateMuteButton();
    }
}

// Atualizar botão de mute
function updateMuteButton() {
    if (isMuted) {
        muteBtn.innerHTML = '🔇';
    } else {
        muteBtn.innerHTML = '🔊';
    }
}

// Mostrar notificação de volume
function showVolumeNotification(volume) {
    // Remove notificação existente
    const existingNotification = document.querySelector('.volume-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Criar nova notificação
    const notification = document.createElement('div');
    notification.className = 'volume-notification';
    notification.textContent = `Volume: ${volume}%`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: #00ff00;
        padding: 15px 25px;
        border-radius: 10px;
        font-size: 12px;
        z-index: 1000;
        animation: fadeInOut 2s ease-in-out;
        border: 2px solid #00ff00;
        box-shadow: 0 0 20px rgba(0, 255, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Event Listeners
channelUpBtn.addEventListener('click', channelUp);
channelDownBtn.addEventListener('click', channelDown);
volumeUpBtn.addEventListener('click', volumeUp);
volumeDownBtn.addEventListener('click', volumeDown);
playPauseBtn.addEventListener('click', togglePlayPause);
stopBtn.addEventListener('click', stopVideo);
muteBtn.addEventListener('click', toggleMute);

// Atalhos de teclado
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'ArrowUp':
            e.preventDefault();
            channelUp();
            break;
        case 'ArrowDown':
            e.preventDefault();
            channelDown();
            break;
        case 'ArrowRight':
            e.preventDefault();
            volumeUp();
            break;
        case 'ArrowLeft':
            e.preventDefault();
            volumeDown();
            break;
        case ' ':
            e.preventDefault();
            togglePlayPause();
            break;
        case 'm':
        case 'M':
            e.preventDefault();
            toggleMute();
            break;
        case 's':
        case 'S':
            e.preventDefault();
            stopVideo();
            break;
    }
});

// Adicionar CSS para animação de notificação
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% {
            opacity: 0;
            transform: translateY(-20px);
        }
        20% {
            opacity: 1;
            transform: translateY(0);
        }
        80% {
            opacity: 1;
            transform: translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// Inicializar quando a página carregar
window.addEventListener('load', () => {
    loadYouTubeAPI();
});

// Tornar a função disponível globalmente para a API do YouTube
window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;
