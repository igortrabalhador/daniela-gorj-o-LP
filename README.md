# Landing Page — Dra. Daniela Gorjão (Cardiologista da Mulher em Salvador)

Landing page desenvolvida em React, TypeScript, Vite e GSAP seguindo integralmente:
- Copy, SEO local, compliance médico (CFM Resolução nº 2.336/2023) e arquitetura de 10 dobras de `LP-Dra-Daniela-Gorjao-estrutura-visual.pdf`.
- Identidade visual e Design System oficial da Dra. Daniela Gorjão (paleta Linho, Borgonha, Carmim, Champagne e Alabastro; tipografia Branch + Montserrat; monograma, selo circular, 16 ícones e ilustrações oficiais).
- Padrões de seção e movimento do documento de referências (Parallax hero, Subir da máscara, Magnetic button, Texto em círculo, Revelar no scroll, Interactive list, Media scale, Contador, Sticky list / Spotlight, Expanding card e Rodapé Duotone).

## Como rodar

```bash
npm install
npm run dev
npm run build
```

## Itens `[CONFIRMAR]` centralizados em `src/config/siteConfig.ts`

1. `contact.whatsappNumber`: confirmar o número oficial de atendimento no WhatsApp.
2. `clinic.addressLine` / `googleMapsEmbedUrl`: confirmar consultório vigente (Edifício ITC STIEP vs CEO Salvador Shopping).
3. `hero.trustBadges`: confirmar área do segundo RQE (`8264`) antes de adicioná-lo à faixa do hero.
4. `socialProof.googleReviews`: colar avaliações literais do Google após aprovação do compliance da NOVVA (o carrossel ativa automaticamente).
5. `consultation.note` e `faq.items` (convênios / exames no consultório): atualizar detalhes de duração, eletrocardiograma no consultório, convênios e reembolso.
