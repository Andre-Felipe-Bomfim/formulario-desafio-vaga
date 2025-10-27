# Desafio: Formulário Multi-Etapas em Angular

Este projeto é uma solução para um desafio de Angular focado na criação de um formulário dinâmico de múltiplas etapas, utilizando **Angular Reactive Forms**.

O objetivo principal era demonstrar o controle de validações por etapas, gerenciamento de estado dos campos (habilitar/desabilitar) e a exibição de um resumo final.

---

## 🚀 Funcionalidades Implementadas

O formulário está dividido em 3 etapas:

1.  **Dados Básicos:** Nome, E-mail e Telefone.
2.  **Informações Profissionais:** Cargo, Pretensão Salarial e Experiência.
3.  **Endereço:** CEP, Logradouro, Cidade e UF.

### Regras de Negócio
* **Validação por Etapa:** Ao clicar em "Avançar", o formulário valida *apenas* os campos da etapa atual.
* **Mensagens de Erro:** Se um campo for inválido, uma mensagem de erro clara é exibida abaixo dele.
* **Bloqueio de Avanço:** O usuário não pode avançar para a próxima etapa enquanto a etapa atual possuir campos inválidos.
* **Desabilitar Etapas Anteriores:** Ao avançar com sucesso, os campos da(s) etapa(s) anterior(es) tornam-se visíveis, porém desabilitados.
* **Resumo Final:** Ao clicar em "Enviar" na última etapa, um resumo em tela (em formato JSON) é exibido com *todos* os dados preenchidos, incluindo os das etapas desabilitadas.

### Funcionalidades Bônus
* **Botão Voltar:** Permite ao usuário navegar para a etapa anterior, reabilitando os campos para edição.
* **Botão Reiniciar:** (Após o envio) Limpa todo o formulário e retorna à etapa 1.

---

## 🛠️ Tecnologias Utilizadas

* **Angular** (v14+)
* **TypeScript**
* **Angular Reactive Forms** (`FormBuilder`, `FormGroup`, `Validators`)
* **HTML5**
* **CSS3**

---

## 🏃 Como Executar o Projeto

1.  Clone o repositório:
    ```bash
    git clone [https://github.com/Andre-Felipe-Bomfim/formulario-desafio-vaga.git](https://github.com/Andre-Felipe-Bomfim/formulario-desafio-vaga.git)
    ```
2.  Navegue até a pasta do projeto:
    ```bash
    cd formulario-desafio-vaga
    ```
3.  Instale as dependências:
    ```bash
    npm install
    ```
4.  Inicie o servidor de desenvolvimento:
    ```bash
    ng serve
    ```
5.  Abra seu navegador e acesse `http://localhost:4200/`.
