/// <reference types="cypress" />

describe('Estante Virtual - Sacola de Compras', () => {
  let dados;

  before(() => {
    cy.fixture('livros').then((massa) => {
      dados = massa;
    });
  });

  beforeEach(() => {
    cy.visit('/');
  });

  context('Detalhes do produto e adição à sacola', () => {
    it('4. acessa a página de detalhes de um livro a partir dos resultados', () => {
      const termo = dados.livroDetalhes.titulo;

      cy.buscarLivro(termo);

      cy.get('.product-item:visible')
        .first()
        .find('a, img')
        .first()
        .click({ force: true });

      cy.location('pathname', { timeout: 10000 }).should('not.eq', '/busca');
      cy.get('h1', { timeout: 10000 }).should('be.visible');
    });

    it('5. permite iniciar o fluxo de compra/adição à sacola a partir do produto', () => {
      const termo = dados.livroDetalhes.titulo;

      cy.buscarLivro(termo);

      cy.get('.product-item:visible')
        .first()
        .find('a, img')
        .first()
        .click({ force: true });


      cy.location('pathname', { timeout: 10000 }).should('not.eq', '/busca');
      cy.get('h1', { timeout: 10000 }).should('be.visible');

    
      cy.contains('button:visible, a:visible, span:visible', /comprar|adicionar à sacola|ver ofertas/i, { timeout: 10000 })
        .first()
        .click({ force: true });

      
      cy.contains(/sacola|carrinho|subtotal|resumo|vendedor|frete/i, { timeout: 10000 })
        .should('be.visible');
    });
  });
});