
describe("Submissão de proposta no sistema", () => {
    context("Submissão de proposta com dados válidos", () => {
        beforeEach(() => {
            cy.visit('/login')
            cy.fixture("criar-conta").then((dados) => {
                cy.typeLogin(dados.email, dados.senha);
                cy.get('[data-cy="user-menu"]').should("be.visible");
            });
        })

        it("Preenchimento dos dados da seção Caracterização - Informações complementares", () => {
            cy.contains('p', 'Editais abertos').parent('div').next().find('a').click(); // Clica no botão 'Ver mais' dos Editais abertos
            cy.contains('p', 'Edital 2026-0001 Sig Cypress').closest('div').find('button').click(); // Clica no botão 'Visualizar edital' do edital 'Edital 2026-2001 Sig Cypress'
            cy.get('header').should("contain.text", "Edital 2026-0001 Sig Cypress"); // Verifica se está no edital de interesse -> Só funciona por causa que a página apresenta apenas um header
            cy.get('[data-cy="criar-proposta"]').click(); // Clica no botão 'Criar proposta'

            cy.contains('h3', 'Informações iniciais').should('be.visible');
            cy.fixture("submeter-proposta").then((dados) => {
                cy.get('[data-cy="titulo"]').type(dados.tituloProjeto);
                cy.get('[data-cy="search-tipo-evento-id"').type(dados.tipoEvento + '{enter}');
                cy.get('[data-cy="search-estado-execucao-evento"]').type(dados.estado + '{enter}');
                cy.get('[data-cy="search-municipio-execucao-evento"]').type(dados.municipio + '{enter}');
                cy.get('[data-cy="search-instituicao-executora-id"]').type(dados.instituicao + '{enter}');
                cy.get('[data-cy="search-unidade-executora-id"]').type(dados.unidadeExecutora + '{enter}');

                cy.get('[data-cy="add-areas-de-conhecimento"]').click();
                cy.contains('span', 'Área de conhecimento').should('be.visible');

                cy.get('[data-cy="search-grande-area-id"]').type(dados.grandeArea + '{enter}');
                cy.get('[data-cy="search-area-id"]').type(dados.area + '{enter}');
                cy.get('[data-cy="search-sub-area-id"]').type(dados.subarea + '{enter}');
                cy.get('[data-cy="search-especialidade-id"]').type(dados.especialidade + '{enter}');

                cy.get('[data-cy="areaDeConhecimento-confirmar"]').click();
            });

            cy.get('[data-cy="menu-salvar"]').click();
        });

        it("Preenchimento dos dados da seção Caracterização - Informações iniciais", () => {
            cy.contains('p', 'Propostas/Projetos').parent('div').next().find('a').click(); // Clica no botão 'Ver mais' das Propostas/Projetos
            cy.fixture("submeter-proposta").then((dados) => {
                cy.contains('p', dados.tituloProjeto).parent().find('button').eq(1).click();

                cy.contains('h3', 'Informações iniciais').should('be.visible');
                cy.get('[data-cy="informacoes-complementares"]').click();
                cy.contains('h3', 'Informações complementares').should('be.visible');

                cy.get('input[name="formularioPropostaInformacaoComplementar.pergunta-218"]').check(dados.editalPergunta218);
                cy.get('input[name="formularioPropostaInformacaoComplementar.pergunta-218"]').should('be.checked');

                cy.get('[data-cy="formularioPropostaInformacaoComplementar.pergunta-219"]').type(dados.editalPergunta219);
            });
            
        });
    })
})