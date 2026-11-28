describe('Estante Virtual', () => {
  context('Busca de livros', () => {
    it('encontra Dom Casmurro entre os resultados da busca', () => {
      const termo = 'Dom Casmurro'
        
      cy.visit('/')
      cy.get('#search').should('be.visible').type(termo)
      cy.get('button[aria-label="buscar produtos na loja"]').click()

      cy.location('pathname').should('eq', '/busca')
      cy.location('search').should((consulta) => {
        expect(new URLSearchParams(consulta).get('q')).to.equal(termo)
      })

      cy.get('.product-item__title:visible').should(($titulos) => {
        const titulos = [...$titulos].map((elemento) =>
          elemento.textContent.replace(/\s+/g, ' ').trim().toLowerCase()
        )

        expect(titulos, 'títulos visíveis nos resultados').to.include(
          termo.toLowerCase()
        )
      })
    })
  })
})