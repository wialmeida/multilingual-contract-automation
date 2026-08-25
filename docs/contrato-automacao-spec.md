\# Especificação — Gerador de Contratos



\## Objetivo



Criar uma aplicação web chamada \*\*Contrato Automação\*\* para gerar contratos/propostas comerciais a partir de templates DOCX.



A aplicação deve permitir gerar contratos para as marcas:



\* Qualitin

\* Quattrus

\* Q+



E nos idiomas:



\* Português do Brasil: `pt-BR`

\* Inglês: `en-US`

\* Espanhol: `es-ES`



O usuário deve escolher a marca, escolher o idioma, preencher os dados variáveis e clicar em \*\*Gerar contrato\*\*. O sistema deve gerar um arquivo `.docx` para download.



\## Prioridade principal



A prioridade absoluta é preservar o layout original do DOCX.



Não recriar o contrato em HTML/CSS.



Não gerar o documento final a partir de HTML.



Usar o DOCX original como base/template e substituir apenas campos variáveis por placeholders.



O documento gerado deve preservar:



\* Logo

\* Fonte

\* Cores

\* Cabeçalho

\* Rodapé

\* Margens

\* Espaçamentos

\* Alinhamentos

\* Quebras de página

\* Imagens

\* Ícones

\* Estrutura visual geral



\## Arquivo de referência



O arquivo original da Qualitin está em:



```txt

templates/reference/qualitin/acme-consultoria-P4-20240815.docx

```



Não alterar esse arquivo original.



Criar uma cópia editável em:



```txt

templates/editable/qualitin/es-ES.docx

```



Essa cópia editável será usada como primeiro template funcional.



\## Estratégia correta de template



O arquivo original deve ser preservado.



A aplicação deve usar templates DOCX editáveis com placeholders.



Exemplos de placeholders:



```txt

{{clientName}}

{{recipientName}}

{{city}}

{{proposalDate}}

{{projectYear}}

{{objective}}

{{scope}}

{{peopleQuantity}}

{{phase1Description}}

{{phase2Description}}

{{phase3Description}}

{{phase4Description}}

{{investmentAmount}}

{{paymentTerms}}

{{validityDate}}

{{consultantName}}

{{consultantEmail}}

{{consultantPhone}}

{{brandName}}

{{brandWebsite}}

{{brandAddress}}

{{brandPhone}}

```



Se o template ainda não tiver placeholders, criar a aplicação mesmo assim e explicar no README que o usuário deve abrir o DOCX editável no Word ou LibreOffice, substituir os textos variáveis pelos placeholders e salvar.



\## Stack



Usar:



\* Next.js com App Router

\* TypeScript

\* Tailwind CSS

\* Node.js no backend

\* docxtemplater

\* pizzip

\* zod

\* react-hook-form

\* @hookform/resolvers

\* tsx



PDF fica para etapa futura. A primeira versão deve gerar DOCX.



\## Estrutura desejada



```txt

app/

&#x20; page.tsx

&#x20; api/

&#x20;   generate-contract/

&#x20;     route.ts



components/

&#x20; ContractForm.tsx

&#x20; BrandSelector.tsx

&#x20; LanguageSelector.tsx

&#x20; PreviewCard.tsx



lib/

&#x20; contracts.ts

&#x20; template-map.ts

&#x20; generate-docx.ts

&#x20; validation.ts

&#x20; translations.ts

&#x20; utils.ts



templates/

&#x20; reference/

&#x20;   qualitin/

&#x20;     acme-consultoria-P4-20240815.docx

&#x20; editable/

&#x20;   qualitin/

&#x20;     pt-BR.docx

&#x20;     en-US.docx

&#x20;     es-ES.docx

&#x20;   quattrus/

&#x20;     pt-BR.docx

&#x20;     en-US.docx

&#x20;     es-ES.docx

&#x20;   qplus/

&#x20;     pt-BR.docx

&#x20;     en-US.docx

&#x20;     es-ES.docx



public/

&#x20; logos/

&#x20;   qualitin.png

&#x20;   quattrus.png

&#x20;   qplus.png



scripts/

&#x20; analyze-template.ts

&#x20; create-editable-template.ts

```



\## Configuração de marcas



Criar `lib/contracts.ts` com as marcas:



```ts

export const brands = {

&#x20; qualitin: {

&#x20;   id: "qualitin",

&#x20;   label: "Qualitin",

&#x20;   website: "www.qualitin.com",

&#x20;   address: "R. Cândido Silveira, 198/502 - Auxiliadora, Porto Alegre - RS, 90540-010",

&#x20;   phone: "+55 (51) 3330-7771",

&#x20;   logo: "/logos/qualitin.png",

&#x20;   templates: {

&#x20;     "pt-BR": "templates/editable/qualitin/pt-BR.docx",

&#x20;     "en-US": "templates/editable/qualitin/en-US.docx",

&#x20;     "es-ES": "templates/editable/qualitin/es-ES.docx"

&#x20;   }

&#x20; },

&#x20; quattrus: {

&#x20;   id: "quattrus",

&#x20;   label: "Quattrus",

&#x20;   website: "www.quattrus.com",

&#x20;   address: "",

&#x20;   phone: "",

&#x20;   logo: "/logos/quattrus.png",

&#x20;   templates: {

&#x20;     "pt-BR": "templates/editable/quattrus/pt-BR.docx",

&#x20;     "en-US": "templates/editable/quattrus/en-US.docx",

&#x20;     "es-ES": "templates/editable/quattrus/es-ES.docx"

&#x20;   }

&#x20; },

&#x20; qplus: {

&#x20;   id: "qplus",

&#x20;   label: "Q+",

&#x20;   website: "",

&#x20;   address: "",

&#x20;   phone: "",

&#x20;   logo: "/logos/qplus.png",

&#x20;   templates: {

&#x20;     "pt-BR": "templates/editable/qplus/pt-BR.docx",

&#x20;     "en-US": "templates/editable/qplus/en-US.docx",

&#x20;     "es-ES": "templates/editable/qplus/es-ES.docx"

&#x20;   }

&#x20; }

}

```



\## Campos do formulário



Campos obrigatórios:



\* Marca

\* Idioma

\* Nome da empresa cliente

\* Nome do responsável / A/C

\* Cidade

\* Data da proposta

\* Ano do projeto

\* Objetivo principal

\* Escopo do projeto

\* Quantidade de pessoas ou unidades envolvidas

\* Descrição da fase 1

\* Descrição da fase 2

\* Descrição da fase 3

\* Descrição da fase 4

\* Valor de investimento

\* Condições de pagamento

\* Validade da proposta

\* Nome do consultor responsável

\* E-mail do consultor

\* Telefone do consultor



\## Interface



Criar uma tela simples e profissional com:



\* Título: `Gerador de Contratos`

\* Subtítulo: `Gere contratos e propostas comerciais a partir de modelos DOCX padronizados.`

\* Seleção de marca

\* Seleção de idioma

\* Formulário

\* Card de resumo

\* Botão `Gerar contrato`

\* Loading: `Gerando contrato...`

\* Mensagem de sucesso

\* Mensagem de erro

\* Download automático do DOCX



\## API



Criar rota:



```txt

POST /api/generate-contract

```



A rota deve:



1\. Receber JSON do formulário.

2\. Validar com zod.

3\. Buscar a marca selecionada.

4\. Buscar o template correto conforme marca + idioma.

5\. Verificar se o arquivo existe.

6\. Se não existir, retornar erro amigável.

7\. Carregar o DOCX com `fs.readFileSync`.

8\. Processar com `pizzip` e `docxtemplater`.

9\. Substituir placeholders.

10\. Gerar buffer DOCX.

11\. Retornar arquivo para download.



Nome do arquivo:



```txt

Contrato-{marca}-{cliente}-{idioma}-{data}.docx

```



Exemplo:



```txt

Contrato-Qualitin-Acme-es-ES-2026-06-17.docx

```



Criar função para normalizar nomes de arquivo, removendo acentos e caracteres inválidos.



\## Função de geração



Criar:



```txt

lib/generate-docx.ts

```



Com função:



```ts

generateDocxFromTemplate({

&#x20; templatePath,

&#x20; data

})

```



Ela deve retornar um `Buffer`.



\## Validação



Criar:



```txt

lib/validation.ts

```



Usar zod para validar:



\* Campos obrigatórios

\* E-mail válido

\* Marca válida

\* Idioma válido

\* Data preenchida

\* Valor preenchido



\## Scripts



Criar:



```txt

scripts/analyze-template.ts

```



Esse script deve:



\* Abrir `templates/reference/qualitin/acme-consultoria-P4-20240815.docx`

\* Ler o conteúdo XML do DOCX

\* Listar textos encontrados

\* Ajudar a identificar textos variáveis, como cliente, responsável, cidade, data, valores e condições



Criar:



```txt

scripts/create-editable-template.ts

```



Esse script deve:



\* Criar as pastas necessárias

\* Copiar o arquivo original para `templates/editable/qualitin/es-ES.docx`, caso ainda não exista

\* Avisar que o arquivo precisa ser editado manualmente para receber placeholders



\## Package.json



Adicionar scripts:



```json

{

&#x20; "dev": "next dev",

&#x20; "build": "next build",

&#x20; "start": "next start",

&#x20; "lint": "next lint",

&#x20; "analyze-template": "tsx scripts/analyze-template.ts",

&#x20; "create-editable-template": "tsx scripts/create-editable-template.ts"

}

```



\## README



Criar `README.md` explicando:



\* Como instalar dependências

\* Como rodar o projeto

\* Onde fica o arquivo original

\* Onde ficam os templates editáveis

\* Como criar o primeiro template editável

\* Como analisar o template

\* Como inserir placeholders no Word ou LibreOffice

\* Como gerar o primeiro contrato

\* Por que cada idioma precisa de um template próprio

\* Por que o PDF ficará para uma etapa futura



\## Critérios de aceite



A aplicação estará correta se:



\* Rodar com `npm install`

\* Rodar com `npm run dev`

\* Exibir seleção de marca

\* Exibir seleção de idioma

\* Exibir formulário

\* Validar campos obrigatórios

\* Gerar DOCX para download

\* Usar template DOCX como base

\* Preservar o layout original

\* Não recriar contrato em HTML

\* Estar preparada para Qualitin, Quattrus e Q+

\* Estar preparada para português, inglês e espanhol

\* Ter código limpo, organizado e tipado



\## Ordem de execução



Seguir esta ordem:



1\. Verificar estrutura atual do projeto.

2\. Verificar se o arquivo existe em `templates/reference/qualitin/acme-consultoria-P4-20240815.docx`.

3\. Configurar Next.js, TypeScript e Tailwind se necessário.

4\. Instalar dependências.

5\. Criar configuração de marcas.

6\. Criar validação com zod.

7\. Criar função de geração DOCX.

8\. Criar API route.

9\. Criar componentes React.

10\. Criar página principal.

11\. Criar scripts.

12\. Criar README.

13\. Explicar ao final quais comandos rodar e como testar.



