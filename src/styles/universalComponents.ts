import styled, { createGlobalStyle, css } from 'styled-components';

/* --------------------------------------------------------------------------
   Tipagem Genérica de Modificadores Visuais (StyledUI)
   -------------------------------------------------------------------------- */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface StyledUI {
  $variant?: ButtonVariant;
  $active?: boolean;
  $disabled?: boolean;
  $interactive?: boolean;
  $horizontal?: boolean;
  $clickable?: boolean;
  $columns?: number;
  $gap?: string;
}

/* --------------------------------------------------------------------------
   1. Global Style (@layer reset, theme, base)
   -------------------------------------------------------------------------- */
export const UniversalGlobalStyle = createGlobalStyle`
  @layer reset, theme, base;

  @layer reset {
    :where(
      html,
      body,
      header,
      nav,
      main,
      section,
      article,
      aside,
      footer,
      div,
      span,
      h1,
      h2,
      h3,
      h4,
      h5,
      h6,
      p,
      ul,
      ol,
      menu,
      li,
      dl,
      dt,
      dd,
      figure,
      figcaption,
      blockquote,
      q,
      pre,
      code,
      form,
      fieldset,
      legend,
      label,
      input,
      select,
      textarea,
      button,
      a,
      img,
      picture,
      video,
      canvas,
      svg,
      table,
      thead,
      tbody,
      tr,
      th,
      td,
      hr
    ) {
      box-sizing: border-box;
    }

    :where(html, body, h1, h2, h3, h4, h5, h6, p, ul, ol, menu, blockquote, figure, dl, dd) {
      margin: 0;
      padding: 0;
    }

    :where(html) {
      font-size: 100%;
      -webkit-text-size-adjust: 100%;
    }

    :where(h1, h2, h3, h4, h5, h6) {
      font-size: inherit;
      font-weight: inherit;
    }

    :where(ul, ol, menu) {
      list-style: none;
    }

    :where(a) {
      text-decoration: none;
      color: inherit;
    }

    :where(img, picture, video, canvas, svg) {
      display: block;
      max-inline-size: 100%;
      block-size: auto;
    }

    :where(button, input, select, textarea) {
      font: inherit;
      color: inherit;
      background: transparent;
      border: none;
      padding: 0;
      margin: 0;
    }

    :where(button) {
      cursor: pointer;
    }

    :where(textarea) {
      resize: vertical;
    }

    :where(table) {
      border-collapse: collapse;
      border-spacing: 0;
    }

    :where(blockquote, q) {
      quotes: none;
    }

    :where(hr) {
      border: none;
      block-size: 1px;
      background-color: currentColor;
    }
  }

  @layer theme {
    :root {
      color-scheme: dark;

      /* Superfícies */
      --ui-bg-page: #020614;
      --ui-bg-surface: #0a1128;
      --ui-bg-surface-elevated: rgba(245, 245, 245, 0.05);
      --ui-bg-form: rgba(0, 5, 77, 0.08);
      --ui-bg-input: #131c38;
      --ui-bg-overlay: rgba(2, 6, 20, 0.9);

      /* Tipografia e cores de texto */
      --ui-text-primary: #f7f7f7;
      --ui-text-secondary: #94a3b8;
      --ui-font-sans: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

      /* Acento e destaque */
      --ui-accent: #2563eb;
      --ui-accent-hover: #1d4ed8;
      --ui-accent-highlight: #60a5fa;
      --ui-error: #dc2626;
      --ui-error-hover: #b91c1c;

      /* Bordas */
      --ui-border: #263354;
      --ui-border-subtle: rgba(204, 204, 204, 0.26);

      /* Espaçamentos */
      --ui-space-xs: 0.25rem;
      --ui-space-sm: 0.5rem;
      --ui-space-md: 1rem;
      --ui-space-lg: 1.5rem;
      --ui-space-xl: 2rem;

      /* Raios e sombras */
      --ui-radius-sm: 4px;
      --ui-radius-md: 8px;
      --ui-radius-lg: 10px;
      --ui-shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.1);
      --ui-shadow-md: 0 6px 16px rgba(0, 0, 0, 0.28);

      /* Transições */
      --ui-transition: 0.25s ease;

      /* UI nativa do navegador */
      accent-color: var(--ui-accent);
      scrollbar-color: var(--ui-border) var(--ui-bg-page);
    }

    @supports not (scrollbar-color: auto) {
      :root::-webkit-scrollbar {
        width: 12px;
        height: 12px;
      }

      :root::-webkit-scrollbar-track {
        background: var(--ui-bg-page);
      }

      :root::-webkit-scrollbar-thumb {
        background: var(--ui-border);
        border-radius: var(--ui-radius-md);
      }
    }
  }

  @layer base {
    body {
      font-family: var(--ui-font-sans);
      line-height: 1.5;
      background-color: var(--ui-bg-page);
      color: var(--ui-text-primary);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    :where(a, button, input, select, textarea, [tabindex]):focus-visible {
      outline: 2px solid var(--ui-accent-highlight);
      outline-offset: 2px;
    }

    ::placeholder {
      color: var(--ui-text-secondary);
      opacity: 0.85;
    }
  }
`;

/* --------------------------------------------------------------------------
   2. Layout (Estrutura da página, cabeçalho, navegação e grids)
   -------------------------------------------------------------------------- */
export const PageShell = styled.div`
  display: flex;
  flex-direction: column;
  min-block-size: 100dvh;
  inline-size: 100%;
`;

export const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--ui-space-md);
  padding-block: var(--ui-space-lg);
  padding-inline: var(--ui-space-xl);
  border-block-end: 1px solid var(--ui-border);
`;

export const BrandTitle = styled.h1`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--ui-text-primary);
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
`;

export const NavList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: var(--ui-space-xl);
  list-style: none;
`;

export const NavLink = styled.a<StyledUI>`
  color: var(--ui-text-primary);
  cursor: pointer;
  transition: color var(--ui-transition);

  ${({ $disabled }) =>
    !$disabled &&
    css`
      &:hover:not([aria-disabled="true"]) {
        color: var(--ui-accent-highlight);
      }
    `}

  ${({ $active }) =>
    $active &&
    css`
      color: var(--ui-accent-highlight);
      font-weight: 600;
    `}

  &[aria-current="page"] {
    color: var(--ui-accent-highlight);
    font-weight: 600;
  }

  ${({ $disabled }) =>
    $disabled &&
    css`
      color: var(--ui-text-secondary);
      cursor: not-allowed;
      opacity: 0.7;
    `}

  &[aria-disabled="true"] {
    color: var(--ui-text-secondary);
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

export const MainContainer = styled.main`
  background-color: var(--ui-bg-surface);
  inline-size: min(92%, 75rem);
  padding-block: var(--ui-space-md);
  padding-inline: var(--ui-space-xl);
  margin-inline: auto;
  flex: 1;
  min-block-size: 0;
`;

const gridThreeColumns = css`
  grid-template-columns: minmax(0, 1fr);

  @media (min-width: 48rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 64rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

export const Grid = styled.section<StyledUI>`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: var(--ui-space-md);
  align-items: stretch;

  ${({ $columns }) => $columns === 3 && gridThreeColumns}
`;

/* --------------------------------------------------------------------------
   3. Loading & Cards
   -------------------------------------------------------------------------- */
export const LoadingOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--ui-bg-overlay);
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--ui-accent-highlight);
`;

export const CardBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--ui-space-sm);
  padding: var(--ui-space-md);
`;

export const CardTitle = styled.h2`
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--ui-text-primary);
`;

export const CardDescription = styled.p`
  font-size: 0.95rem;
  color: var(--ui-text-secondary);
`;

export const CardHighlight = styled.span<StyledUI>`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--ui-accent-highlight);
  margin-block-start: auto;
  align-self: flex-end;
  padding-block-start: var(--ui-space-sm);

  ${({ $clickable }) =>
    $clickable &&
    css`
      color: var(--ui-accent);
      cursor: pointer;
      user-select: none;
      transition: opacity var(--ui-transition), transform 0.1s ease;
      &:hover {
        opacity: 0.8;
      }
      &:active {
        transform: scale(0.96);
      }
    `}
`;

export const CardLayout = styled.div<StyledUI>`
  display: flex;
  flex: 1;
  flex-direction: column;

  & > img,
  & > picture > img,
  & > video {
    inline-size: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border-radius: var(--ui-radius-md);
  }

  ${({ $horizontal }) =>
    $horizontal &&
    css`
      @container ui-card (inline-size >= 28rem) {
        &:has(> img, > picture, > video) {
          display: grid;
          grid-template-columns: minmax(11rem, 42%) 1fr;
          gap: var(--ui-space-md);
          align-items: stretch;

          & > img,
          & > picture > img,
          & > video {
            block-size: 100%;
            margin-block-end: 0;
          }
        }

        ${CardBody} > :is(h2, h3),
        ${CardTitle} {
          font-size: 1.6rem;
        }
      }
    `}
`;

export const Card = styled.article<StyledUI>`
  container: ui-card / inline-size;
  display: flex;
  flex-direction: column;
  background-color: var(--ui-bg-surface-elevated);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius-md);
  box-shadow: var(--ui-shadow-sm);
  overflow: hidden;
  transition: border-color var(--ui-transition), box-shadow var(--ui-transition);

  ${({ $interactive }) =>
    $interactive &&
    css`
      &:hover {
        border-color: var(--ui-accent-highlight);
        box-shadow: var(--ui-shadow-md);
      }
    `}

  &:has(> a.ui-card-link:hover) {
    border-color: var(--ui-accent-highlight);
    box-shadow: var(--ui-shadow-md);
  }

  & > img,
  & > picture > img,
  & > video {
    inline-size: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border-radius: var(--ui-radius-lg);
    margin-block-end: var(--ui-space-sm);
  }

  &:has(a.ui-card-link) {
    position: relative;

    & a:not(.ui-card-link),
    & button,
    & input {
      position: relative;
      z-index: 1;
    }

    & a.ui-card-link:focus-visible {
      outline: none;
    }

    &:has(a.ui-card-link:focus-visible) {
      outline: 2px solid var(--ui-accent-highlight);
      outline-offset: 2px;
    }
  }

  & a.ui-card-link::after {
    content: "";
    position: absolute;
    inset: 0;
  }
`;

/* --------------------------------------------------------------------------
   4. Formulário, Campos, Preview e Botões
   -------------------------------------------------------------------------- */
export const Form = styled.form`
  container: ui-form / inline-size;
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-md);
  padding: var(--ui-space-md);
  border: 1px solid var(--ui-border-subtle);
  border-radius: var(--ui-radius-md);
  background-color: var(--ui-bg-form);
`;

export const FormTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--ui-text-primary);
  margin-block-end: var(--ui-space-md);
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-xs);
`;

export const Label = styled.label`
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--ui-text-secondary);
`;

const fieldControlStyles = css`
  inline-size: 100%;
  padding-block: var(--ui-space-sm);
  padding-inline: 0.75rem;
  background-color: var(--ui-bg-input);
  color: var(--ui-text-primary);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius-sm);
  font-size: 1rem;
  transition: border-color var(--ui-transition), box-shadow var(--ui-transition);

  &:focus-visible {
    border-color: var(--ui-accent-highlight);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Input = styled.input`
  ${fieldControlStyles}
`;

export const TextArea = styled.textarea`
  ${fieldControlStyles}
  min-block-size: 6rem;
  resize: vertical;
`;

export const Select = styled.select`
  ${fieldControlStyles}
`;

export const PreviewBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-md);
  background-color: var(--ui-bg-surface-elevated);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius-md);
  padding: var(--ui-space-md);
  box-shadow: var(--ui-shadow-sm);

  & > img,
  & > picture > img {
    inline-size: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border-radius: var(--ui-radius-sm);
  }

  @container ui-form (inline-size >= 32rem) {
    &:has(> img, > picture) {
      display: grid;
      grid-template-columns: minmax(11rem, 38%) 1fr;
      align-items: stretch;
    }

    ${CardBody} > :is(h2, h3),
    ${CardTitle} {
      font-size: 1.75rem;
    }
  }
`;

const buttonVariants = {
  primary: css`
    background-color: var(--ui-accent);
    border-color: transparent;
    color: var(--ui-text-primary);

    &:hover:not(:disabled, [aria-disabled="true"]) {
      background-color: var(--ui-accent-hover);
    }
  `,
  secondary: css`
    background-color: var(--ui-bg-input);
    border-color: var(--ui-border);
    color: var(--ui-text-primary);

    &:hover:not(:disabled, [aria-disabled="true"]) {
      background-color: var(--ui-bg-surface);
      border-color: var(--ui-accent-highlight);
    }
  `,
  ghost: css`
    background-color: transparent;
    border-color: transparent;
    color: var(--ui-accent-highlight);

    &:hover:not(:disabled, [aria-disabled="true"]) {
      background-color: var(--ui-bg-surface-elevated);
    }
  `,
  danger: css`
    background-color: var(--ui-error);
    border-color: transparent;
    color: var(--ui-text-primary);

    &:hover:not(:disabled, [aria-disabled="true"]) {
      background-color: var(--ui-error-hover);
    }
  `,
};

export const Button = styled.button<StyledUI>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--ui-space-sm);
  padding-block: 0.625rem;
  padding-inline: var(--ui-space-md);
  border: 1px solid transparent;
  border-radius: var(--ui-radius-sm);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color var(--ui-transition), border-color var(--ui-transition), opacity var(--ui-transition);

  ${({ $variant = 'primary' }) => buttonVariants[$variant] || buttonVariants.primary}

  &:disabled,
  &[aria-disabled="true"] {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

/* --------------------------------------------------------------------------
   5. Auxiliares de Layout e Acessibilidade
   -------------------------------------------------------------------------- */
export const Stack = styled.div<StyledUI>`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => $gap || 'var(--ui-space-md)'};
`;

export const Cluster = styled.div<StyledUI>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ $gap }) => $gap || 'var(--ui-space-md)'};
`;

export const SrOnly = styled.span`
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border-width: 0;
`;
