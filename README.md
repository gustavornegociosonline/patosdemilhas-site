# Patos de Milhas

Site institucional e vitrine de produtos da Patos de Milhas.

## Desenvolvimento

O site é estático e não depende de um gerenciador de pacotes. Edite `src/` e execute:

```sh
node scripts/build.mjs
```

O resultado fica em `dist/`. Cada produto tem uma rota em `dist/produtos/`.

## Conteúdo e inscrição

As descrições foram organizadas a partir da apresentação da marca e da landing page anterior. O curso **O Céu é o Limite** usa o checkout que já constava da página anterior. Os demais produtos direcionam ao WhatsApp oficial para confirmar disponibilidade, preço e matrícula. Atualize `src/data.js` quando a equipe fornecer os checkouts específicos e as condições definitivas.

As fotos de Diego e Francielle desta revisão foram fornecidas pelo cliente e convertidas para WebP em `src/assets/`. O front usa GSAP e ScrollTrigger distribuídos localmente em `src/assets/`.
