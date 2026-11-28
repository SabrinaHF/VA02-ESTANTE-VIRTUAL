describe('Estante Virtual - Busca', () => {
  let dados;

  before(() => {
    cy.fixture('livros').then((massa) => {
      dados = massa;
    });
  });

  beforeEach(() => {
    cy.visit('/');
  });

  context('Busca de livros', () => {
    it('1. encontra Dom Casmurro entre os resultados da busca', () => {
      const termo = dados.livroValido.titulo;

      cy.buscarLivro(termo);

      cy.location('pathname').should('eq', '/busca');
      cy.location('search').should((consulta) => {
        expect(new URLSearchParams(consulta).get('q')).to.equal(termo);
      });

      cy.get('.product-item__title:visible').should(($titulos) => {
        const titulos = [...$titulos].map((elemento) =>
          elemento.textContent.replace(/\s+/g, ' ').trim().toLowerCase()
        );

        expect(titulos, 'títulos visíveis nos resultados').to.include(
          termo.toLowerCase()
        );
      });
    });

    it('2. retorna resultados ao buscar pelo nome do autor', () => {
      const autor = dados.livroValido.autor;

      cy.buscarLivro(autor);

      cy.location('pathname').should('eq', '/busca');
      cy.location('search').should((consulta) => {
        expect(new URLSearchParams(consulta).get('q')).to.equal(autor);
      });

      cy.get('.product-item__title:visible')
        .should('have.length.greaterThan', 0);
    });

    it('3. exibe mensagem de aviso ao buscar por um termo inexistente', () => {
      const termoInexistente = dados.termoInexistente;

      cy.buscarLivro(termoInexistente);

      cy.location('pathname').should('eq', '/busca');
      cy.contains(/não encontramos|nenhum resultado/i).should('be.visible');
    });
  });
});