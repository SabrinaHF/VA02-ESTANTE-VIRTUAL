describe('Estante Virtual', () => {
  context('Mais vendidos', () => {
    it('exibe preços nos cartões da página geral de Mais vendidos', () => {
      cy.visit('/lst/mais-vendidos')

      cy.get('.product-item:visible').should(($cartoes) => {
        expect($cartoes.length, 'quantidade de cartões visíveis')
          .to.be.greaterThan(0)

        $cartoes.each((indice, cartao) => {
          const titulo = cartao.querySelector('.product-item__title')
            ?.textContent.trim() || `Cartão ${indice + 1}`

          const $preco = Cypress.$(cartao).find('[data-auto="price"]:visible')

          expect($preco.length, `preço visível de ${titulo}`)
            .to.be.greaterThan(0)

          const preco = $preco.first().text().replace(/\s+/g, ' ').trim()

          expect(preco, `preço de ${titulo}`)
            .to.match(/^R\$\s*\d+(?:\.\d{3})*,\d{2}$/)
        })
      })
    })
  })
})