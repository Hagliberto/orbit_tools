# 🛰️ Orbit Tools

> Ferramentas visuais para tratamento de **PDFs** e **imagens**, com interface moderna, prévias em tempo real e fluxo simples para manipulação de arquivos diretamente no navegador.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-22c55e?style=for-the-badge)
![Frontend](https://img.shields.io/badge/frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-38bdf8?style=for-the-badge)
![PDF](https://img.shields.io/badge/PDF-pdf--lib%20%7C%20PDF.js-f97316?style=for-the-badge)
![Imagens](https://img.shields.io/badge/imagens-canvas%20API-a855f7?style=for-the-badge)
![Licença](https://img.shields.io/badge/licença-MIT-64748b?style=for-the-badge)

---

## 📌 Sobre o projeto

O **Orbit Tools** é uma aplicação web criada para reunir, em uma única interface, ferramentas úteis para tratamento de **PDFs** e **imagens**.

A proposta do projeto é oferecer uma experiência visual, organizada e prática, com foco em:

- ⚡ rapidez no uso;
- 🧭 navegação clara;
- 🖼️ prévias visuais;
- 📄 manipulação de PDFs;
- 🖌️ tratamento de imagens;
- 🎛️ ações por arquivo ou por página;
- 💻 funcionamento direto no navegador;
- 🎨 interface moderna com efeitos visuais e elementos neon.

O projeto foi desenvolvido com uma abordagem **frontend-first**, utilizando **HTML**, **CSS** e **JavaScript**, sem necessidade de backend obrigatório para as principais funcionalidades.

---

## ✨ Funcionalidades principais

### 📄 Ferramentas para PDF

#### 🔗 Juntar PDF

Permite combinar vários arquivos PDF em um único documento.

Recursos disponíveis:

- adicionar múltiplos PDFs;
- organizar a ordem dos arquivos;
- visualizar páginas antes de gerar;
- selecionar páginas específicas;
- ocultar ou exibir páginas;
- baixar página individual;
- gerar PDF final com base na seleção.

---

#### ✂️ Dividir PDF

Permite separar páginas de um PDF.

Recursos disponíveis:

- dividir por páginas ou intervalos;
- selecionar visualmente páginas;
- usar toggles para incluir ou excluir páginas;
- visualizar páginas em tempo real;
- abrir página em modal;
- baixar resultado final.

---

#### 🔄 Girar PDF

Permite girar documentos PDF.

Recursos disponíveis:

- girar PDF por arquivo;
- escolher direção padrão;
- girar páginas individualmente;
- ocultar ou exibir páginas;
- baixar páginas individualmente;
- visualizar resultado antes de exportar.

---

#### 💧 Marca d’água

Permite aplicar marca d’água em PDFs.

Recursos disponíveis:

- definir texto da marca d’água;
- escolher posição;
- ajustar transparência;
- ajustar tamanho da fonte;
- ativar cor personalizada;
- escolher cor por paleta;
- visualizar aplicação em tempo real;
- aplicar em arquivos PDF.

---

### 🖼️ Ferramentas para imagens

#### 🔁 Converter imagem

Permite converter imagens entre formatos.

Formatos suportados:

- PNG;
- JPG;
- WEBP;
- ICO.

Recursos disponíveis:

- conversão por imagem;
- prévia visual;
- suporte a geração de `.ico`;
- download do arquivo convertido.

---

#### 📐 Redimensionar imagem

Permite alterar o tamanho das imagens.

Recursos disponíveis:

- dimensões pré-definidas;
- formatos de saída;
- prévia em tempo real;
- giro de imagem;
- download individual.

---

#### 🗜️ Comprimir imagem

Permite reduzir o tamanho dos arquivos de imagem.

Recursos disponíveis:

- ajuste de qualidade;
- escolha do formato de saída;
- prévia em tempo real;
- exibição de redução aproximada;
- download da imagem comprimida.

---

#### 🧽 Remover fundo

Permite tentar remover o fundo de imagens automaticamente.

Recursos disponíveis:

- aplicação por imagem;
- botão individual de aplicar;
- botão individual de desfazer;
- prévia do resultado;
- saída em PNG transparente;
- download individual.

> Observação: a remoção de fundo é feita no navegador e funciona melhor em imagens com contraste claro entre objeto principal e fundo.

---

## 🧩 Diferenciais da interface

O Orbit Tools foi construído com foco em uma experiência visual moderna e funcional.

Principais elementos de UI/UX:

- 🌌 fundo escuro com estética espacial;
- 💡 brilho neon por ferramenta;
- 🧭 appbar organizada;
- 📤 upload destacado;
- 📂 upload inicial centralizado;
- 🎞️ carrossel animado de ícones;
- 🧾 cards de arquivos;
- 🖼️ cards de prévia;
- 📑 paginação de prévias;
- 🔍 modal para visualização ampliada;
- 🎛️ botões por item;
- 📱 layout responsivo;
- 🖥️ páginas em formato wide.

---

## 🧱 Estrutura do projeto

Estrutura geral esperada do projeto:

```text
orbit_tools/
├── index.html
├── style.css
├── script.js
├── README.md
├── assets/
│   ├── icon/
│   │   └── icon.gif
│   └── tools/
│       ├── tool-app.js
│       ├── tool-ui.css
│       ├── developer.css
│       └── developer.js
└── paginas/
    ├── juntar_pdf/
    │   └── index.html
    ├── dividir_pdf/
    │   └── index.html
    ├── rodar_pdf/
    │   └── index.html
    ├── marca_dagua/
    │   └── index.html
    ├── converter_imagem/
    │   └── index.html
    ├── redimensionar_imagem/
    │   └── index.html
    ├── comprimir_imagem/
    │   └── index.html
    ├── remover_fundo/
    │   └── index.html
    └── desenvolvedor/
        └── index.html
```

---

## 🛠️ Tecnologias utilizadas

### Frontend

- HTML5;
- CSS3;
- JavaScript Vanilla.

### Bibliotecas

- PDF-lib;
- PDF.js;
- JSZip;
- Boxicons.

### APIs nativas do navegador

- Canvas API;
- File API;
- Blob API;
- URL API;
- Drag and Drop API.

---

## 🚀 Como executar localmente

### 1. Clone o repositório

```bash
git clone https://github.com/Hagliberto/orbit_tools.git
```

### 2. Acesse a pasta

```bash
cd orbit_tools
```

### 3. Execute com um servidor local

Opção com Python:

```bash
python -m http.server 8000
```

Depois acesse no navegador:

```text
http://localhost:8000
```

---

## 🌐 Publicação

O projeto pode ser publicado em hospedagens estáticas, como:

- GitHub Pages;
- Cloudflare Pages;
- Netlify;
- Vercel;
- servidor estático local ou interno.

Como é uma aplicação frontend, não exige backend para o funcionamento principal.

---

## 📸 Prévia visual

A aplicação possui uma tela inicial em formato orbital, onde cada botão representa uma ferramenta.

Cada ferramenta possui uma página independente, com:

- appbar;
- upload de arquivos;
- painel de ações;
- prévia visual;
- paginação;
- botões individuais por item.

---

## 🧭 Fluxo básico de uso

1. Acesse a página inicial.
2. Escolha uma ferramenta.
3. Adicione um ou mais arquivos.
4. Ajuste as opções disponíveis.
5. Visualize a prévia.
6. Aplique ações por arquivo ou página.
7. Baixe o resultado final.

---

## 👤 Desenvolvedor

**Hagliberto Alves de Oliveira**

Sou pós-graduado em Docência para a Educação Profissional e Tecnológica por intermédio do Instituto Federal de Educação, Ciência e Tecnologia da Paraíba — IFPB.

Sou Bacharel em Tecnologia da Informação, Técnico em Redes de Computadores e formado em Informática para Internet pela Universidade Federal do Rio Grande do Norte — UFRN, por intermédio do Instituto Metrópole Digital — IMD.

Também possuo curso técnico em Administração pelo Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte — IFRN.

Atualmente, sou Operador de Sistema de Água e Esgoto na Companhia de Águas e Esgotos do Rio Grande do Norte — CAERN, atuando no setor de Recursos Humanos.

Minha trajetória combina tecnologia, administração, redes, desenvolvimento web, docência e experiência operacional, o que influencia diretamente a forma como penso e construo soluções digitais: com foco em organização, clareza, praticidade, manutenção e melhoria contínua.

---

## 🔗 Currículo Lattes

📚 Acesse:

```text
http://lattes.cnpq.br/3494278420363616
```

---

## 🎯 Objetivo do projeto

O objetivo do Orbit Tools é entregar uma aplicação simples, bonita e funcional para manipular arquivos comuns do dia a dia, especialmente PDFs e imagens.

A aplicação busca reduzir etapas repetitivas e oferecer uma experiência centralizada para tarefas como:

- juntar arquivos;
- dividir documentos;
- girar páginas;
- aplicar marca d’água;
- converter imagens;
- comprimir imagens;
- redimensionar imagens;
- remover fundo de imagens.

---

## 🧠 Motivação

A motivação para criar o Orbit Tools surgiu da necessidade de ter uma central prática para tratar arquivos sem depender de várias ferramentas separadas.

A ideia é oferecer uma interface mais clara e agradável, permitindo que o usuário realize operações comuns com poucos cliques, acompanhando o resultado visualmente sempre que possível.

---

## 📈 Evolução do projeto

O projeto evoluiu a partir de uma tela inicial interativa para uma aplicação com múltiplas ferramentas independentes.

Entre os principais avanços estão:

- criação do menu orbital;
- separação das ferramentas em páginas;
- inclusão de ferramentas para PDF;
- inclusão de ferramentas para imagem;
- criação de prévias visuais;
- ações individuais por item;
- paginação de prévias;
- modal de visualização;
- appbar com upload;
- página de desenvolvedor e propósito;
- melhorias visuais com neon e layout wide.

---

## 📋 Status do projeto

O Orbit Tools está em desenvolvimento contínuo.

Funcionalidades já implementadas:

- ✅ Juntar PDF;
- ✅ Dividir PDF;
- ✅ Girar PDF;
- ✅ Marca d’água;
- ✅ Converter imagem;
- ✅ Redimensionar imagem;
- ✅ Comprimir imagem;
- ✅ Remover fundo;
- ✅ Página do desenvolvedor;
- ✅ Prévia visual;
- ✅ Ações por item.

Possíveis melhorias futuras:

- 🔜 melhorar algoritmo de remoção de fundo;
- 🔜 adicionar recorte de imagem;
- 🔜 adicionar imagem para PDF;
- 🔜 adicionar PDF para imagem;
- 🔜 adicionar histórico local;
- 🔜 adicionar modo claro/escuro;
- 🔜 melhorar acessibilidade;
- 🔜 criar testes automatizados;
- 🔜 adicionar PWA.

---

## 🔐 Privacidade

O Orbit Tools foi pensado para executar as principais ações diretamente no navegador.

Isso significa que os arquivos são manipulados localmente durante o uso da aplicação, sem envio automático para servidor próprio.

> Caso o projeto seja hospedado em ambiente público, bibliotecas externas carregadas via CDN podem depender de conexão com a internet.

---

## ⚠️ Observações importantes

- PDFs muito grandes podem exigir mais memória do navegador.
- A prévia visual depende do desempenho do dispositivo.
- A remoção de fundo é experimental e pode variar conforme a imagem.
- A compressão de PNG pode não reduzir tanto quanto JPG ou WEBP.
- Alguns recursos dependem de bibliotecas externas carregadas no navegador.

---

## 🤝 Contribuição

Sugestões, melhorias e ajustes são bem-vindos.

Possíveis formas de contribuir:

- abrir issues;
- sugerir melhorias visuais;
- propor novas ferramentas;
- revisar código;
- melhorar documentação;
- testar em diferentes navegadores.

---

## 📄 Licença

Este projeto pode ser distribuído sob a licença MIT.

Sugestão de arquivo `LICENSE`:

```text
MIT License

Copyright (c) 2026 Hagliberto Alves de Oliveira

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files, to deal in the Software
without restriction, including without limitation the rights to use, copy,
modify, merge, publish, distribute, sublicense, and/or sell copies of the
Software, subject to inclusion of this copyright notice and permission notice.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
```

---

## 🛰️ Orbit Tools

Desenvolvido com dedicação por:

**Hagliberto Alves de Oliveira**

```text
PDFs • Imagens • Prévia visual • Fluxo prático
```
