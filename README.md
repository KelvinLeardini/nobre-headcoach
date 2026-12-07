# NOBRE — Head Coach de League of Legends

Landing Page de alta conversão desenvolvida para o **Coach Nobre**, Head Coach de League of Legends focado no desenvolvimento individual de jogadores e gestão estratégica de equipes competitivas (Diamante a Mestre+).

## Destaques do Projeto

- **Hero com Fundo 3D Morph (WebGL):** esfera orgânica procedural em Three.js (`MeshPhysicalMaterial`, malha wireframe e partículas) com iluminação dinâmica nas cores da marca, reação suavizada ao cursor e pausa automática fora da viewport.
- **Identidade Visual Dark Mode Premium:** paleta exclusiva em variáveis CSS (`#0A0A0A` Preto Abissal, `#C5A059` Ouro Nobre, `#990000` Vermelho Gallardo e `#15477C` Azul Diamante) combinada com tipografia **Cinzel** e **Inter**.
- **Cursores Personalizados:** ponteiros inspirados em League of Legends otimizados em `48×48px` para estado padrão e elementos clicáveis.
- **Seções Estruturadas:** NavBar fixa com blur e menu mobile, Hero com foto oficial, Sobre Mim & Metodologia, Serviços, Trajetória Competitiva em timeline, Resultados de Alunos com emblemas oficiais de Elo e Footer.
- **Área de Contato em Duas Abas:**
  - **Discord Direto:** exibição e cópia rápida do usuário `bnobre7` + acesso direto ao servidor.
  - **Formulário de Agendamento:** 11 campos validados com pré-visualização dinâmica do emblema de Elo e envio assíncrono via **FormSubmit** (sem recarregar a página).

## Tecnologias Utilizadas

- **HTML5** semântico
- **CSS3** (Flexbox, Grid, variáveis CSS, animações e responsividade)
- **JavaScript (Vanilla JS)**
- **Three.js (r128)** via CDN
- **BoxIcons (2.1.4)** via CDN
- **FormSubmit** (envio de formulário via AJAX)

## Estrutura de Arquivos

```text
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── images/
        ├── Nobre.jpeg
        ├── cursor/
        │   ├── cursor-default.png
        │   ├── cursor-pointer.png
        │   ├── hover_ally_precise.png
        │   └── hover_enemychamponly_precise.png
        ├── elos/
        │   ├── emblem-iron.png
        │   ├── emblem-bronze.png
        │   ├── emblem-silver.png
        │   ├── emblem-gold.png
        │   ├── emblem-platinum.png
        │   ├── emblem-emerald.png
        │   ├── emblem-diamond.png
        │   ├── emblem-master.png
        │   ├── emblem-grandmaster.png
        │   └── emblem-challenger.png
        └── logos/
            ├── nobre-logomarca.png
            └── nobre-logotipo.png
```

## Como Executar Localmente

> **Importante:** para testar o envio do formulário via **FormSubmit**, execute o projeto em um servidor HTTP local (não abra o `index.html` diretamente via `file://`).

Você pode usar qualquer uma das opções abaixo:

- **VS Code Live Server:** clique com o botão direito em `index.html` e selecione **Open with Live Server**.
- **Node.js:**
  ```bash
  npx serve .
  ```
- **Python:**
  ```bash
  python -m http.server 5500
  ```

## Configurações

- **Ativação do Formulário (FormSubmit):** no primeiro envio feito em produção (ou `localhost`), o FormSubmit enviará um e-mail de confirmação para `contatocoach.nobre@gmail.com`. Clique em **Activate Form** para liberar os envios definitivos. Para alterar o e-mail ou provedor, edite `FORM_ENDPOINT` em `script.js`.
- **Ajuste de Cores/Performance do 3D:** edite o objeto `MORPH_CONFIG` em `script.js`.

## Subindo para o GitHub

No terminal, dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "feat: landing page Coach Nobre"
git branch -M main
git remote add origin https://github.com/KelvinLeardini/nobre-headcoach.git
git push -u origin main
```

## Deploy na Vercel

Como o projeto é 100% estático (HTML, CSS e JS puro), o deploy na Vercel não exige etapa de build:

1. Acesse [vercel.com](https://vercel.com) e faça login com sua conta do **GitHub**.
2. Clique em **Add New → Project** e selecione o repositório enviado.
3. Mantenha **Framework Preset** como **Other** e deixe **Build Command** e **Output Directory** vazios (raiz do projeto).
4. Clique em **Deploy**.

A cada novo `git push` na branch `main`, a Vercel atualizará o site automaticamente.
