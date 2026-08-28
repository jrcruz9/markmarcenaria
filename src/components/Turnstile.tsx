'use client';

import { useEffect, useRef } from 'react';

interface TurnstileProps {
  siteKey: string;
  onSuccess: (token: string) => void;
  onError?: () => void;
  onExpire?: () => void;
}

export default function Turnstile({ siteKey, onSuccess, onError, onExpire }: TurnstileProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Evitar execução caso siteKey esteja em branco ou inválida
    if (!siteKey) return;

    // Adiciona o script ao document head se não estiver lá
    let script = document.getElementById('cloudflare-turnstile-script') as HTMLScriptElement;
    if (!script) {
      script = document.createElement('script');
      script.id = 'cloudflare-turnstile-script';
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    let widgetId: string | null = null;

    const renderWidget = () => {
      if (window.turnstile && containerRef.current) {
        // Limpa o contêiner antes de renderizar
        containerRef.current.innerHTML = '';
        widgetId = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          callback: onSuccess,
          'error-callback': onError,
          'expired-callback': onExpire,
        });
      }
    };

    const checkAndRender = () => {
      if (window.turnstile) {
        renderWidget();
      } else {
        setTimeout(checkAndRender, 100);
      }
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      script.addEventListener('load', renderWidget);
    }

    return () => {
      // Limpeza do widget
      if (window.turnstile && widgetId) {
        try {
          window.turnstile.remove(widgetId);
        } catch (e) {
          // Erro silencioso se já tiver sido removido
        }
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [siteKey, onSuccess, onError, onExpire]);

  return (
    <div className="flex justify-center my-3 min-h-[65px]">
      <div ref={containerRef} id="cf-turnstile-container" />
    </div>
  );
}

// Definição de tipos para o objeto global window.turnstile
declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string | HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'error-callback'?: () => void;
          'expired-callback'?: () => void;
        }
      ) => string;
      remove: (widgetId: string) => void;
    };
  }
}
