# Condomínio Manutenção Pro

Um aplicativo web responsivo para gerenciamento de solicitações de manutenção em condomínios.

## 🚀 Funcionalidades

### ✅ Implementadas
- **Dashboard Interativo**: Visão geral das solicitações com estatísticas em tempo real
- **Criação de Solicitações**: Formulário completo com validação
- **Lista de Solicitações**: Visualização e filtros por status e categoria
- **Detalhes da Solicitação**: Histórico completo e atualização de status
- **Interface Responsiva**: Otimizada para dispositivos móveis
- **Design Material**: Interface moderna e intuitiva

### 📱 Telas Principais
1. **Dashboard** - Estatísticas e solicitações urgentes
2. **Lista de Solicitações** - Todas as solicitações com filtros
3. **Nova Solicitação** - Formulário de criação
4. **Detalhes** - Informações completas e histórico

## 🛠️ Tecnologias Utilizadas

- **React 19** - Framework frontend
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes de interface
- **Lucide React** - Ícones
- **React Router** - Navegação
- **Vite** - Build tool

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- pnpm (recomendado) ou npm

### Instalação
```bash
# Clone o repositório
git clone <url-do-repositorio>

# Entre no diretório
cd condominio-manutencao-pro

# Instale as dependências
pnpm install

# Execute o servidor de desenvolvimento
pnpm run dev
```

O aplicativo estará disponível em `http://localhost:5173`

### Build para Produção
```bash
# Gerar build de produção
pnpm run build

# Visualizar build localmente
pnpm run preview
```

## 📋 Estrutura do Projeto

```
src/
├── components/
│   ├── ui/              # Componentes shadcn/ui
│   ├── Dashboard.jsx    # Tela principal
│   ├── RequestList.jsx  # Lista de solicitações
│   ├── NewRequest.jsx   # Formulário de nova solicitação
│   └── RequestDetails.jsx # Detalhes da solicitação
├── App.jsx              # Componente principal
├── App.css              # Estilos globais
└── main.jsx             # Ponto de entrada
```

## 🎯 Funcionalidades Detalhadas

### Dashboard
- Contadores de solicitações por status
- Seção de solicitações urgentes (alta prioridade)
- Lista de solicitações recentes
- Botões de ação rápida

### Gestão de Solicitações
- **Campos obrigatórios**: Título, descrição, localização, categoria, solicitante, contato
- **Campos opcionais**: Prioridade, fotos
- **Categorias**: Hidráulica, Elétrica, Limpeza, Mecânica, Pintura, Jardinagem, Segurança, Outros
- **Prioridades**: Baixa, Média, Alta
- **Status**: Aberto, Em Andamento, Aguardando Peças, Concluído, Cancelado

### Histórico e Rastreamento
- Histórico completo de mudanças de status
- Comentários em cada atualização
- Data e hora de cada alteração
- Usuário responsável pela alteração

## 🎨 Design e UX

- **Mobile-first**: Interface otimizada para smartphones
- **Material Design 3**: Seguindo as diretrizes do Google
- **Cores intuitivas**: 
  - Vermelho para solicitações abertas
  - Azul para em andamento
  - Verde para concluídas
- **Navegação fluida**: Transições suaves entre telas
- **Feedback visual**: Estados de loading e validação

## 🔧 Personalização

O aplicativo pode ser facilmente personalizado:

1. **Cores**: Edite as variáveis CSS em `App.css`
2. **Categorias**: Modifique o array `categories` em `NewRequest.jsx`
3. **Status**: Ajuste os status disponíveis em `RequestDetails.jsx`
4. **Campos**: Adicione novos campos no formulário conforme necessário

## 📱 Compatibilidade

- **Navegadores**: Chrome, Firefox, Safari, Edge (versões modernas)
- **Dispositivos**: Smartphones, tablets, desktops
- **Responsividade**: Breakpoints otimizados para diferentes tamanhos de tela

## 🚀 Deploy

O aplicativo pode ser facilmente deployado em:
- Vercel
- Netlify
- GitHub Pages
- Qualquer servidor web estático

## 📄 Licença

Este projeto foi desenvolvido como uma solução personalizada para gestão de manutenção condominial.

## 🤝 Suporte

Para dúvidas ou sugestões sobre o aplicativo, entre em contato através dos canais de suporte disponíveis.

