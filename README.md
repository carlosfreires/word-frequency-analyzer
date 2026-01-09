# Word Frequency Analyzer | Analisador de Frequência de Palavras

![Word Frequency Analyzer](https://img.shields.io/badge/Word%20Frequency%20Analyzer-v1.0.0-blue)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-live-brightgreen)](https://carlosfreires.github.io/word-frequency-analyzer/)

Uma ferramenta web elegante e interativa para análise de frequência de palavras em textos. Descubra padrões linguísticos, identifique termos-chave e visualize dados textuais de forma interativa.

## 🚀 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e moderna da aplicação
- **CSS3**: Estilização avançada com variáveis CSS, Grid, Flexbox e animações
- **JavaScript ES6+**: Lógica modular com classes, módulos ES6 e padrões modernos
- **Font Awesome 6.4.0**: Ícones vetoriais para interface amigável
- **Arquitetura Modular**: Design baseado em microserviços para escalabilidade

## ✨ O que é este projeto?

O **Word Frequency Analyzer** é uma aplicação web que permite analisar textos de forma completa e visual. A ferramenta processa qualquer texto fornecido pelo usuário e gera:

- 📊 **Estatísticas detalhadas**: Contagem de palavras, caracteres, sentenças e parágrafos
- 📈 **Análise de frequência**: Ranking das palavras mais usadas no texto
- ☁️ **Nuvem de palavras**: Visualização interativa onde o tamanho das palavras reflete sua frequência
- 🌓 **Tema claro/escuro**: Interface adaptável às preferências do usuário
- 📱 **Design responsivo**: Funciona perfeitamente em dispositivos móveis e desktop

## 🔧 Como funciona?

A ferramenta utiliza um processamento textual em várias etapas:

1. **Tokenização**: Divide o texto em palavras individuais
2. **Limpeza**: Remove pontuação e caracteres especiais
3. **Filtragem**: Elimina "stop words" (palavras comuns como "a", "o", "de")
4. **Contagem**: Calcula a frequência de cada palavra única
5. **Ordenação**: Classifica as palavras por frequência decrescente
6. **Visualização**: Apresenta os resultados em formatos gráficos e tabulares

## 🏗️ Arquitetura Modular de Microserviços

O projeto segue uma arquitetura baseada em microserviços frontend, onde cada componente tem responsabilidade única:

```Text
word-frequency-analyzer/
├── index.html              # Ponto de entrada - HTML principal
├── styles/                 # Camada de apresentação
│   ├── main.css           # Estilos principais e layout
│   └── themes.css         # Sistema de temas (claro/escuro)
├── scripts/               # Lógica de aplicação modular
│   ├── app.js            # Ponto de entrada JavaScript
│   ├── config/           # Configurações e constantes
│   │   └── constants.js  # Textos, limites e configurações
│   ├── core/             # Lógica de negócio principal
│   │   ├── textAnalyzer.js  # Análise e processamento de texto
│   │   └── wordCloud.js     # Geração de nuvem de palavras
│   ├── ui/               # Componentes de interface
│   │   ├── themeManager.js      # Gerenciador de temas
│   │   ├── statisticsRenderer.js # Renderização de estatísticas
│   │   ├── frequencyRenderer.js  # Renderização de frequência
│   │   └── cloudRenderer.js      # Controle da nuvem de palavras
│   ├── utils/            # Utilitários e helpers
│   │   ├── domHelpers.js     # Manipulação DOM
│   │   ├── textUtils.js      # Utilitários de texto
│   │   └── animations.js     # Gerenciamento de animações
│   └── services/         # Serviços de aplicação
│       └── textProcessor.js  # Processamento central de texto
└── README.md             # Documentação do projeto
```

### 🔄 Fluxo de Dados

```Text
Interface → TextProcessor → TextAnalyzer → Renderizadores → Visualização
    ↑           ↓              ↓               ↓              ↓
   Usuário   Validação     Tokenização   Estatísticas    UI Componentes
              Limpeza      Filtragem     Frequência      Nuvem de Palavras
                          Contagem       Visualização
```

## 📁 Estrutura de Pastas e Arquivos

### **Raiz**

- `index.html` - HTML principal da aplicação

### **Styles/** - Estilos e temas

- `main.css` - Estilos principais (layouts, componentes, responsividade)
- `themes.css` - Sistema de temas claro/escuro

### **Scripts/** - Lógica da aplicação

- `app.js` - Ponto de entrada, inicialização e controle principal

### **Scripts/config/** - Configurações

- `constants.js` - Constantes, textos de exemplo e configurações

### **Scripts/core/** - Lógica de negócio

- `textAnalyzer.js` - Processamento e análise de texto
- `wordCloud.js` - Geração da nuvem de palavras

### **Scripts/ui/** - Componentes de interface

- `themeManager.js` - Gerenciamento de tema claro/escuro
- `statisticsRenderer.js` - Renderização de estatísticas
- `frequencyRenderer.js` - Renderização de lista de frequência
- `cloudRenderer.js` - Controle da nuvem de palavras

### **Scripts/utils/** - Utilitários

- `domHelpers.js` - Funções auxiliares para manipulação DOM
- `textUtils.js` - Utilitários para processamento de texto
- `animations.js` - Gerenciamento de animações e transições

### **Scripts/services/** - Serviços

- `textProcessor.js` - Serviço principal de processamento de texto

## 🎯 Como Usar

### Uso Básico

1. **Clone o repositório**

   ```bash
   git clone https://github.com/carlosfreires/word-frequency-analyzer.git
   ```

2. **Abra o arquivo**

   - Navegue até a pasta do projeto
   - Abra `index.html` em qualquer navegador moderno

3. **Analise um texto**

   - Cole ou digite um texto na área principal
   - Clique em "Analisar Texto"
   - Explore as estatísticas, ranking de frequência e nuvem de palavras

### Recursos Avançados

- **Texto de exemplo**: Clique em "Texto de Exemplo" para ver uma demonstração
- **Tema escuro**: Clique no botão de lua/sol no canto superior direito
- **Ajuste da nuvem**: Use o slider para controlar o número de palavras na nuvem
- **Limpeza**: Clique em "Limpar" para reiniciar a análise

## 🔮 Próximos Passos (Roadmap)

- [ ] Exportação de resultados (JSON, CSV)
- [ ] Análise de sentimento integrada
- [ ] Comparação entre múltiplos textos
- [ ] Gráficos avançados (histograma, tendências)
- [ ] Suporte a múltiplos idiomas

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Reportar bugs
2. Sugerir novas funcionalidades
3. Enviar pull requests

## 📞 Suporte

Para suporte, relatórios de bugs ou dúvidas, por favor abra uma issue no repositório do projeto.
