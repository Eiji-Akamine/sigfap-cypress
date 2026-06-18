describe("Completar cadastro no sistema", () => {

    beforeEach(() => {
        cy.fixture("criar-conta").then((dados) => {
            cy.typeLogin(dados.email, dados.senha);
        });
        cy.get('[data-cy="user-menu"]').click();
        cy.get('[data-cy="editar-perfil"]').click();
    });

    it("Deve preencher dados pessoais", () => {
        cy.fixture("completar-cadastro").then((dados) => {
            cy.get('[data-cy="open-raca-cor-id"]').click();
            cy.get('[data-cy="branco-a"]').click();
            cy.get('[data-cy="celular"]').clear({ force: true }).type(dados.dadosPessoais.telefoneCelular);
            cy.get('[data-cy="menu-salvar"]').click();
        });
    });

    it("Deve preencher o endereço", () => {
        cy.get('[data-cy="endereco"]').click();
        cy.fixture("completar-cadastro").then((dados) => {
            cy.get('[data-cy="endereco.cep"]').clear().type(dados.endereco.cep);
            cy.wait(2000);
            cy.get('[data-cy="endereco.numero"]').clear().type(dados.endereco.numero);
            cy.get('[data-cy="endereco.complemento"]').clear().type(dados.endereco.complemento);
            cy.get('[data-cy="menu-salvar"]').click();
        });
    });

    it("Deve preencher dados acadêmicos", () => {
        cy.get('[data-cy="dados-academicos"]').click();
        cy.fixture("completar-cadastro").then((dados) => {
            cy.get('[data-cy="open-instituicao-id"]').click();
            cy.get('[data-cy="search-instituicao-id"]').type("UFMS");
            cy.wait(1500);
            cy.contains("ufms/ufms").click({ force: true });

            cy.get('[data-cy="open-unidade-id"]').click();
            cy.get('[data-cy="search-unidade-id"]').type(dados.dadosAcademicos.siglaUnidade);
            cy.wait(1000);
            cy.contains(dados.dadosAcademicos.siglaUnidade).click({ force: true });

            cy.get('[data-cy="open-nivel-academico-id"]').click();
            cy.contains(dados.dadosAcademicos.nivelAcademico).click();

            cy.get('[data-cy="curriculo-lattes"]').clear().type(dados.dadosAcademicos.curriculoLattes);
            cy.get('[data-cy="linkedin"]').clear().type(dados.dadosAcademicos.linkedin);
            cy.get('[data-cy="menu-salvar"]').click();
        });
    });

    it("Deve preencher dados profissionais", () => {
        cy.get('[data-cy="dados-profissionais"]').click();
        cy.fixture("completar-cadastro").then((dados) => {
            cy.get('[data-cy="possui-vinculo-institucional"]').click({ force: true });
            cy.wait(1500);
            cy.get('[data-cy="open-tipo-vinculo-institucional"]').click({ force: true });
            cy.contains(dados.dadosProfissionais.tipoVinculo).click();

            cy.get('[data-cy="vinculoInstitucional.inicioServico"]').clear().type(dados.dadosProfissionais.inicioServico);

            cy.get('[data-cy="open-regime-trabalho-id"]').click();
            cy.contains(dados.dadosProfissionais.regimeTrabalho).click();

            cy.get('[data-cy="vinculoInstitucional.funcao"]').clear().type(dados.dadosProfissionais.funcao);
            cy.get('[data-cy="vinculoInstitucional.inicioFuncao"]').clear().type(dados.dadosProfissionais.inicioFuncao);
            cy.get('[data-cy="menu-salvar"]').click();
        });
    });

    it("Deve enviar documentos pessoais", () => {
        cy.get('[data-cy="documentos-pessoais"]').click();
        cy.fixture("completar-cadastro").then((dados) => {
            cy.get('[data-cy="open-select-categories-usuario-a"]').click();
            cy.get('[data-cy="documento-de-identificacao-com-f"]').click();

            cy.get('[data-cy="usuarioAnexo-upload"]').selectFile(
                `cypress/fixtures/${dados.documentos.documentosPessoais}`,
                { force: true }
            );

            cy.get('[data-cy="menu-salvar"]').click();
        });
    });

});