import userData from '../fixtures/users.json'

describe('Zootopia', () => {

  beforeEach(() => {
    cy.openZootopia()
  })

  it('REG 1. ახალი მომხმარებლის რეგისტრაცია ვალიდური მონაცემებით', () => {

    cy.get('.rprof > p').should('be.visible').click()

    cy.contains('a', 'გაიარეთ რეგისტრაცია').should('be.visible').click()

    cy.url().should('include', '/ka/register')

   cy.visit('/ka/register')

cy.get('[name="first_name"]').should('be.visible').type(userData.newUser.name)
 
cy.get('[name="personal_id"]').should('be.visible').type(userData.newUser.personalId,{ force: true })

cy.get('[name="reg_email"]').should('be.visible').type(userData.newUser.email)

cy.get('[name="phone"]').should('be.visible').type(userData.newUser.phone)

cy.get('[name="reg_password"]').should('be.visible').type(userData.newUser.password)

cy.get('[name="reg_password_confirmation"]').should('be.visible').type(userData.newUser.password)

cy.get('[name="agree"]').check({ force: true }).should('be.checked')

cy.contains('button', 'რეგისტრაცია').should('be.visible').click()

cy.url().should('eq', 'https://testzootopia.loremipsum.ge/ka')

    })
it('REG 3 - რეგისტრაციის მცდელობა წესებზე და პირობებზე დათანხმების გარეშე', () => {

  cy.get('.rprof > p').should('be.visible').click()

  cy.contains('a', 'გაიარეთ რეგისტრაცია').should('be.visible').click()

  cy.url().should('include', '/ka/register')

  cy.visit('/ka/register')

   cy.get('[name="first_name"]').should('be.visible').type(userData.newUser.name)

  cy.get('[name="personal_id"]').should('be.visible').type(userData.newUser.personalId, { force: true })

  cy.get('[name="reg_email"]').should('be.visible').type(userData.newUser.email)

  cy.get('[name="phone"]').should('be.visible').type(userData.newUser.phone)

  cy.get('[name="reg_password"]').should('be.visible').type(userData.newUser.password)

  cy.get('[name="reg_password_confirmation"]').should('be.visible').type(userData.newUser.password)

  cy.get('[name="agree"]').should('not.be.checked')

 cy.contains('button', 'რეგისტრაცია').should('be.visible').click()

  cy.get('label[for="etx"]').should('have.class', 'err')

  cy.get('[name="agree"]').should('not.be.checked')

})
it('LOGIN 10 - რეგისტრირებული მომხმარებლის ავტორიზაცია ვალიდური მონაცემებით', () => {
 
 cy.get('.rprof > p').should('be.visible').and('contain', 'შესვლა').click()

  cy.get('[name="login_email"]').should('be.visible').type(userData.validUser.email)

  cy.get('[name="login_password"]').should('be.visible').type(userData.validUser.password)

  cy.contains('button', 'ავტორიზაცია').should('be.visible').click()

  cy.url().should('eq', 'https://testzootopia.loremipsum.ge/ka')

 cy.contains('p', 'პროფილი').should('be.visible')


})
 it('CART 16 - პროდუქტის დამატება კალათაში', () => {

  cy.get('.rprof > p').should('be.visible')

  cy.visit('/ka/category/143-%E1%83%A1%E1%83%90%E1%83%99%E1%95%95%E1%83%94%E1%83%91%E1%83%98')

  cy.url().should('include', '/category/143-')

 cy.contains('Animonda V.F. Adult 100g EXPORTwith turkey hearts').should('exist')

 cy.get('.product-cart[data-id="1160"]').should('be.visible').click()

 cy.get('.product-cart[data-id="1160"] p').should('contain', 'დამატებულია')

  })
it.only('CART 17 - კალათაში დამატებული პროდუქტის რაოდენობის გაზრდა', () => {

  cy.get('.rprof > p').should('be.visible')

  cy.visit('/ka/category/143-%E1%83%A1%E1%83%90%E1%83%99%E1%95%95%E1%83%94%E1%83%91%E1%83%98')

  cy.url().should('include', '/category/143-')

  cy.contains('Animonda V.F. Adult 100g EXPORTwith turkey hearts').should('exist')

  cy.get('.product-cart[data-id="1160"]').should('be.visible').click()

  cy.get('.product-cart[data-id="1160"] p').should('contain', 'დამატებულია')

  cy.get('a[href*="/ka/cart"]').filter(':visible').should('have.length', 1).click()

 cy.url().should('include', '/ka/cart')

 cy.contains('Animonda V.F. Adult 100g EXPORTwith turkey hearts').should('be.visible')

 cy.get('button.plus.change-qty-by-one[data-id="1160"]').should('be.visible').click()

 cy.get('input[type="text"][readonly]').should('have.value', '2')

})



  })

 