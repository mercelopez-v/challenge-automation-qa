describe("API Test - Mercado Libre", () => {
  it("Verify departments list from Mercado Libre", () => {
    cy.request({
      method: "GET",
      url: "https://www.mercadolibre.com.ar/menu/departments",
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('departments');
      expect(response.body.departments).to.be.an('array');
    });
  });
});