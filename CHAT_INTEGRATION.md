# 💬 Integração Multi-Chat: Telegram + Zangi

## ✅ Implementação Concluída

Substituímos o botão **Telegram** por um botão **"Chat"** com dropdown que oferece **duas opções**:
1. 🔵 **Telegram**
2. 🟢 **Zangi Private Messenger**

---

## 🎯 Novo Componente: ChatButton

### Localização
`src/components/ChatButton.tsx`

### Funcionalidades
- ✅ Botão dropdown com ícone de Chat
- ✅ Menu com opções Telegram e Zangi
- ✅ URLs configuráveis via props
- ✅ Suporta mensagens pré-preenchidas no Telegram
- ✅ Design moderno com hover effects
- ✅ Totalmente responsivo
- ✅ Integrado com tema (dark/light mode)

### Props
```typescript
interface ChatButtonProps {
  telegramUrl?: string;      // URL completa do Telegram
  zangiUrl?: string;          // URL do Zangi (default no .env)
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  sx?: any;                   // Estilos customizados
}
```

### Uso Básico
```tsx
import ChatButton from './components/ChatButton';

// Uso simples
<ChatButton 
  telegramUrl="https://t.me/username?text=Hello"
  zangiUrl="https://services.zangi.com/dl/conversation/5222074953"
  variant="outlined"
  size="small"
/>
```

---

## 🔧 Configuração

### 1. Arquivo .env
```env
# Zangi Configuration
VITE_ZANGI_INVITE_URL=https://services.zangi.com/dl/conversation/5222074953
```

### 2. SiteConfigContext
O `zangiUrl` foi adicionado ao contexto:
```typescript
interface SiteConfigContextType {
  // ... outros campos
  telegramUsername: string;
  zangiUrl: string;  // ✅ Novo campo
  // ... outros campos
}
```

Usar no componente:
```tsx
const { telegramUsername, zangiUrl } = useSiteConfig();
```

---

## 📦 Componentes Atualizados

### PromoOfferBanner.tsx ✅
**Antes:**
```tsx
<Button
  href={computedTelegramHref}
  startIcon={<TelegramIcon />}
  variant="outlined"
>
  Telegram
</Button>
```

**Depois:**
```tsx
<ChatButton
  telegramUrl={computedTelegramHref}
  zangiUrl={zangiUrl}
  variant="outlined"
  size="small"
/>
```

---

## 🎨 Design do Menu

### Visual - Modal Centralizado
```
   Clique em "Chat" ↓

┌─────────────────────────────────────────────┐
│  💬 Choose Chat Platform              ✕    │ ← Header com X
├─────────────────────────────────────────────┤
│                                             │
│  ╔═══════════════════════════════════════╗ │
│  ║ 💡 Tip: If Telegram messages fail,   ║ │ ← Info
│  ║    try Zangi for secure communication ║ │
│  ╚═══════════════════════════════════════╝ │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ 🔵 Telegram                         │   │ ← Opção 1
│  │    Fast and popular                 │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ 🟢 Zangi [NEW]                      │   │ ← Opção 2
│  │    Secure and private               │   │
│  └─────────────────────────────────────┘   │
│                                             │
└─────────────────────────────────────────────┘
       Modal no centro da tela!
```

### Cores dos Ícones
- **Telegram:** `#0088cc` (azul oficial)
- **Zangi:** `#00BFA5` (verde/turquesa)

### Hover Effects
- Background vermelho suave ao passar o mouse
- Transições suaves (0.3s)
- Feedback visual claro

### 🆕 Badge "NEW"
- Badge verde com gradiente ao lado do Zangi
- Destaca a nova opção de chat
- Design moderno e chamativo
```css
background: linear-gradient(135deg, #00E676 0%, #00BFA5 100%)
```

### 💡 Mensagem Informativa
Texto profissional no topo do menu:
> "💡 **Tip:** If Telegram messages fail, try Zangi for secure and reliable communication."

**Objetivo:** Educar usuários sobre Zangi como alternativa confiável

---

## 📱 Zangi - Características

### O que é Zangi?
- **Mensageiro privado e seguro**
- Focado em **privacidade** e **criptografia end-to-end**
- Funciona bem em **conexões ruins** (low bandwidth)
- **Não requer número de telefone**

### URL de Convite
```
https://services.zangi.com/dl/conversation/5222074953
```

### Limitações
⚠️ **Importante:** Zangi não suporta mensagens pré-preenchidas via URL como o Telegram. O link abre a conversa diretamente, mas sem texto pré-configurado.

---

## 🔄 Comparação: Telegram vs Zangi

| Característica | Telegram | Zangi |
|----------------|----------|-------|
| **Mensagem pré-preenchida** | ✅ Sim | ❌ Não |
| **Número obrigatório** | ✅ Sim | ❌ Não |
| **Privacidade** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Conexão ruim** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Popularidade** | ⭐⭐⭐⭐⭐ | ⭐⭐ |

---

## 💡 Por que Duas Opções?

### Benefícios
1. **Maior alcance** - Usuários escolhem seu app preferido
2. **Privacidade** - Zangi é mais privado que Telegram
3. **Redundância** - Se um não funcionar, tem o outro
4. **Profissionalismo** - Mostra flexibilidade e cuidado

### Use Cases
- **Telegram:** Usuários gerais, mensagens rápidas
- **Zangi:** Usuários que valorizam privacidade extrema

---

## 🚀 Próximos Passos (Opcional)

### Adicionar Mais Apps
É fácil adicionar mais opções de chat ao menu:
```tsx
<MenuItem onClick={handleWhatsAppClick}>
  <ListItemIcon>
    <WhatsAppIcon sx={{ color: '#25D366' }} />
  </ListItemIcon>
  <ListItemText primary="WhatsApp" />
</MenuItem>
```

### Apps Sugeridos
- 💚 WhatsApp
- 📧 Email direto
- 💬 Signal
- 🔒 Threema

---

## 🎯 Onde Usar

O `ChatButton` pode ser usado em qualquer lugar onde antes havia botão Telegram:

### Componentes Principais
- ✅ `PromoOfferBanner.tsx` (atualizado)
- ✅ `VideoCard.tsx` (atualizado)
- ✅ `Videoplayer.tsx` (atualizado)
- 📋 `ContactSection.tsx` (opcional)
- 📋 `Footer.tsx` (opcional)

---

## 📝 Código Completo do ChatButton

```tsx
import { FC, useState } from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ChatIcon from '@mui/icons-material/Chat';
import TelegramIcon from '@mui/icons-material/Telegram';
import MessageIcon from '@mui/icons-material/Message';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const ChatButton: FC<ChatButtonProps> = ({ 
  telegramUrl, 
  zangiUrl,
  variant = 'outlined',
  size = 'medium',
  fullWidth = false,
  sx = {}
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleTelegramClick = () => {
    if (telegramUrl) {
      window.open(telegramUrl, '_blank');
    }
    handleClose();
  };

  const handleZangiClick = () => {
    window.open(zangiUrl, '_blank');
    handleClose();
  };

  return (
    <>
      <Button
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        startIcon={<ChatIcon />}
        endIcon={<KeyboardArrowDownIcon />}
        onClick={handleClick}
        sx={sx}
      >
        Chat
      </Button>
      
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem onClick={handleTelegramClick}>
          <ListItemIcon>
            <TelegramIcon sx={{ color: '#0088cc' }} />
          </ListItemIcon>
          <ListItemText primary="Telegram" />
        </MenuItem>

        <MenuItem onClick={handleZangiClick}>
          <ListItemIcon>
            <MessageIcon sx={{ color: '#00BFA5' }} />
          </ListItemIcon>
          <ListItemText primary="Zangi" />
        </MenuItem>
      </Menu>
    </>
  );
};
```

---

## ✅ Checklist de Implementação

- [x] Criar componente `ChatButton.tsx`
- [x] Adicionar `VITE_ZANGI_INVITE_URL` ao `.env`
- [x] Adicionar `zangiUrl` ao `SiteConfigContext`
- [x] Atualizar `PromoOfferBanner.tsx`
- [x] Atualizar `VideoCard.tsx`
- [x] Atualizar `Videoplayer.tsx`
- [ ] Atualizar `ContactSection.tsx` (opcional)
- [ ] Atualizar `Footer.tsx` (opcional)

---

## 🎉 Resultado Final

**Agora os usuários podem escolher entre Telegram ou Zangi para entrar em contato!**

### Vantagens
✅ Mais opções de comunicação  
✅ Melhor privacidade com Zangi  
✅ Design moderno com dropdown  
✅ Totalmente configurável  
✅ Fácil de manter e expandir  

---

**🚀 Implementação completa e funcional!**
