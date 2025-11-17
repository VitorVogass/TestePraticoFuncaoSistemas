# 📘 Desafio Técnico – Cadastro de CPF e Módulo de Beneficiários

Este repositório contém a implementação das funcionalidades solicitadas no PROCESSO SELETIVO TESTE PRÁTICO - FUNÇÂO SISTEMAS.

---

# 📝 Descrição Geral

O objetivo deste desafio técnico foi implementar:

1. **Cadastro de CPF no registro de clientes**, com validações completas.  
2. **Botão e pop-up para o gerenciamento de beneficiários**, incluindo grid, alterações e exclusões.

Todas as implementações seguem o padrão visual da aplicação original e boas práticas de desenvolvimento.

---

# ✔ Implementação do CPF do Cliente

O campo **CPF** foi adicionado à tela de Cadastro/Alteração de Clientes, com validações robustas e integradas ao banco de dados.

---

## Requisitos Atendidos

- ✔ Segue o mesmo padrão visual dos demais campos.
- ✔ Campo obrigatório.
- ✔ Formatação padrão: **999.999.999-99**.
- ✔ Validação do CPF (dígito verificador).
- ✔ Bloqueio de CPF duplicado no banco de dados.
- ✔ Implementação consistente na UI e na regra de negócio.

---

## Validações Implementadas

### 🧮 Validação Algorítmica  
O cálculo dos dígitos verificadores foi implementado na camada **Utils**, garantindo que somente CPFs válidos sejam aceitos.

### 🧱 Verificação de Duplicidade  
Implementada na camada **Helpers**, garantindo que:

- Não exista mais de um cliente com o mesmo CPF.
- Não exista mais de um beneficiário com o mesmo CPF.
- A atualização respeite integridade e unicidade.

### 🎭 Máscara de Entrada  
A máscara `999.999.999-99` foi aplicada na interface.

---
## Alterações no Banco de Dados

O campo CPF foi incluído na tabela **CLIENTES**.

## Possíveis Melhorias Futuras

1. Integração com APIs como ViaCEP para autocompletar:
Rua,Bairro, Cidade, Estado e etc.

2. Layout próprio com componentes reutilizáveis
Melhor padronização visual e modularidade.

3. Logging e rastreamento de alterações
Útil para auditoria e suporte.

4. Testes automatizados
Para garantir manutenção segura em grande escala.