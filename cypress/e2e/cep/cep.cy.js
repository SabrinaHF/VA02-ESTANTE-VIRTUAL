describe('Estante Virtual', () => {
  context('Localização por CEP', () => {
    it('aplica o CEP 58051-780 e confirma João Pessoa/PB na API', () => {
      const cep = '58051780'

      cy.visit('/')
      cy.get('a.zipcode__container[title="Informe seu CEP"]').click()

      cy.get('#cepModal').should('be.visible').type(cep)
      cy.get('.modal__button:visible')
        .should('have.length', 1)
        .click()

      cy.document().should((documento) => {
        const cookies = documento.cookie.split(/;\s*/)
        expect(cookies, 'CEP salvo pela loja').to.include(`zipcode=${cep}`)
      })

      cy.get('.zipcode__cep').should(($localizacao) => {
        const digitos = $localizacao.text().replace(/\D/g, '')
        expect(digitos, 'CEP exibido no cabeçalho').to.equal(cep)
      })

      cy.request(`/api/zipcode/${cep}/address`).then(({ status, body }) => {
        expect(status).to.equal(200)
        expect(body[0]).to.include({ city: 'João Pessoa', state: 'PB' })
      })
    })
  })
})