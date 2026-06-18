
describe("Submissão de proposta no sistema", () => {
    context("Criação da proposta com dados válidos", () => {
        beforeEach(() => {
            cy.visit('/login')
            cy.fixture("criar-conta").then((dados) => {
                cy.typeLogin(dados.email, dados.senha);
                cy.get('[data-cy="user-menu"]').should("be.visible");
            });
        });

        it("Preenchimento dos dados da seção Caracterização - Informações iniciais", () => {
            cy.contains('p', 'Editais abertos').parent('div').next().find('a').click(); // Clica no botão 'Ver mais' dos Editais abertos
            cy.contains('p', 'Edital 2026-0001 Sig Cypress').closest('div').find('button').click(); // Clica no botão 'Visualizar edital' do edital 'Edital 2026-2001 Sig Cypress'
            cy.get('header').should("contain.text", "Edital 2026-0001 Sig Cypress"); // Verifica se está no edital de interesse -> Só funciona por causa que a página apresenta apenas um header
            cy.get('[data-cy="criar-proposta"]').click(); // Clica no botão 'Criar proposta'

            cy.contains('h3', 'Informações iniciais').should('be.visible');
            cy.fixture("submeter-proposta").then((dados) => {
                cy.get('[data-cy="titulo"]').clear().type(dados.tituloProjeto);
                cy.get('[data-cy="search-tipo-evento-id"').clear().type(dados.tipoEvento + '{enter}');
                cy.get('[data-cy="search-estado-execucao-evento"]').clear().type(dados.estado + '{enter}');
                cy.get('[data-cy="search-municipio-execucao-evento"]').clear().type(dados.municipio + '{enter}');
                cy.get('[data-cy="search-instituicao-executora-id"]').clear().type(dados.instituicao + '{enter}');
                cy.get('[data-cy="search-unidade-executora-id"]').clear().type(dados.unidadeExecutora + '{enter}');

                cy.get('[data-cy="add-areas-de-conhecimento"]').click();
                cy.contains('span', 'Área de conhecimento').should('be.visible');

                cy.get('[data-cy="search-grande-area-id"]').type(dados.grandeArea + '{enter}');
                cy.get('[data-cy="search-area-id"]').type(dados.area + '{enter}');
                cy.get('[data-cy="search-sub-area-id"]').type(dados.subarea + '{enter}');
                cy.get('[data-cy="search-especialidade-id"]').type(dados.especialidade + '{enter}');

                cy.get('[data-cy="areaDeConhecimento-confirmar"]').click();
            });

            cy.get('[data-cy="menu-salvar"]').click();
            cy.contains('span', 'Sucesso').should('be.visible');
        });
    });

    context("Edição da proposta com dados válidos", () => {
        beforeEach(() => {
            cy.visit('/login')
            cy.fixture("criar-conta").then((dados) => {
                cy.typeLogin(dados.email, dados.senha);
                cy.get('[data-cy="user-menu"]').should("be.visible");
            });

            cy.contains('p', 'Propostas/Projetos').parent('div').next().find('a').click(); // Clica no botão 'Ver mais' das Propostas/Projetos
            cy.fixture("submeter-proposta").then((dados) => {
                cy.contains('p', dados.tituloProjeto).parent().find('button').eq(1).click();
                cy.contains('h3', 'Informações iniciais').should('be.visible');
            });
        });

        it("Preenchimento dos dados da seção Caracterização - Informações complementares", () => {
            cy.get('[data-cy="informacoes-complementares"]').click();
            cy.contains('h3', 'Informações complementares').should('be.visible');

            cy.get('[id="label-radio-formularioPropostaInformacaoComplementar.pergunta-218-1"]').prev('input').check();
            cy.get('[id="label-radio-formularioPropostaInformacaoComplementar.pergunta-218-1"]').prev('input').should('be.checked');
            cy.fixture("submeter-proposta").then((dados) => {
                cy.get('[data-cy="formularioPropostaInformacaoComplementar.pergunta-219"]').clear().type(dados.editalPergunta219);
            });

            cy.get('[data-cy="menu-salvar"]').click();
            cy.contains('span', 'Sucesso').should('be.visible');
        });

        it("Preenchimento dos dados da seção Coordenação - Endereço", () => {
            cy.get('[data-cy="coordenacao"]').click();
            cy.get('[data-cy="endereco"]').should('be.visible');
            cy.get('[data-cy="endereco"]').click();
            cy.contains('h3', 'Endereço').should('be.visible');
            cy.fixture("submeter-proposta").then((dados) => {
                cy.get('[data-cy="criadoPor.endereco.cep"]').clear().type(dados.cep);
                cy.get('[data-cy="criadoPor.endereco.numero"]').clear().type(dados.numero + '{enter}');
            });

            cy.get('[data-cy="menu-salvar"]').click();
            cy.contains('span', 'Sucesso').should('be.visible');
        });

        it("Preenchimento dos dados da seção Coordenação - Dados Acadêmicos", () => {
            cy.get('[data-cy="coordenacao"]').click();
            cy.get('[data-cy="dados-academicos"]').should('be.visible');
            cy.get('[data-cy="dados-academicos"]').click();
            cy.contains('h3', 'Dados acadêmicos').should('be.visible');

            cy.fixture("submeter-proposta").then((dados) => {
                cy.get('[data-cy="search-instituicao-id"]').clear().type(dados.instituicao + '{enter}');
                cy.get('[data-cy="search-unidade-id"]').clear().type(dados.unidadeExecutora + '{enter}');
                cy.get('[data-cy="search-nivel-academico-id"]').clear().type(dados.nivelAcademico + '{enter}');

                cy.get('[data-cy="add-areas-de-conhecimento"]').click();
                cy.contains('span', 'Área de conhecimento').should('be.visible');

                cy.get('[data-cy="search-grande-area-id"]').type(dados.grandeArea + '{enter}');
                cy.get('[data-cy="search-area-id"]').type(dados.area + '{enter}');
                cy.get('[data-cy="search-sub-area-id"]').type(dados.subarea + '{enter}');
                cy.get('[data-cy="search-especialidade-id"]').type(dados.especialidade + '{enter}');

                cy.get('[data-cy="criadoPor.areaDeConhecimento-confirmar"]').click();
                cy.contains('span', 'Sucesso').should('be.visible');
            });

            cy.get('[data-cy="menu-salvar"]').click();
            cy.contains('span', 'Sucesso').should('be.visible');
        });

        it("Preenchimento dos dados da seção Apresentação - Descrição", () => {
            cy.get('[data-cy="apresentacao"]').click();
            cy.get('[data-cy="descricao"]').should('be.visible');
            cy.get('[data-cy="descricao"]').click();
            cy.contains('h3', 'Descrição').should('be.visible');

            cy.get('[data-cy="formularioPropostaDescritiva.pergunta-221-item-opcao-2"]').find('input').check();
            cy.get('[data-cy="formularioPropostaDescritiva.pergunta-221-item-opcao-2"]').find('input').should('be.checked');
            cy.fixture("submeter-proposta").then((dados) => {
                cy.get('[data-cy="formularioPropostaDescritiva.pergunta-222"]').clear().type(dados.editalPergunta222);
            });

            cy.get('[data-cy="menu-salvar"]').click();
            cy.contains('span', 'Sucesso').should('be.visible');
        });

        it("Preenchimento dos dados da seção Apresentação - Orçamento - Faixa de financiamento", () => {
            cy.get('[data-cy="apresentacao"]').click();
            cy.get('[data-cy="orcamento"]').should('be.visible');
            cy.get('[data-cy="orcamento"]').click();
            cy.get('[data-cy="faixa-de-financiamento"]').should('be.visible');
            cy.get('[data-cy="faixa-de-financiamento"]').click();
            cy.contains('h3', 'Faixa de financiamento').should('be.visible');

            cy.get('[data-cy="faixa-financiamento-id"]').click();
            cy.get('[data-cy="faixa-a-r-500-00-r-10-000-00"]').should('be.visible');
            cy.get('[data-cy="faixa-a-r-500-00-r-10-000-00"]').click();

            cy.get('[data-cy="menu-salvar"]').click();
            cy.contains('span', 'Sucesso').should('be.visible');
        });

        it("Preenchimento dos dados da seção Apresentação - Orçamento - Bolsa", () => {
            cy.get('[data-cy="apresentacao"]').click();
            cy.get('[data-cy="orcamento"]').should('be.visible');
            cy.get('[data-cy="orcamento"]').click();
            cy.get('[data-cy="bolsa"]').should('be.visible');
            cy.get('[data-cy="bolsa"]').click();
            cy.contains('h3', 'Bolsa').should('be.visible');

            cy.get('[data-cy="add-button"]').click();
            cy.contains('span', 'Bolsa').should('be.visible');

            cy.get('[data-cy="search-modalidade-bolsa-id"]').click();
            cy.get('[data-cy="at"]').should('be.visible');
            cy.get('[data-cy="at"]').click();

            cy.get('[data-cy="search-nivel-bolsa-id"]').click();
            cy.get('[data-cy="ns-r-770-00"]').should('be.visible');
            cy.get('[data-cy="ns-r-770-00"]').click();
            cy.fixture("submeter-proposta").then((dados) => {
                cy.get('[data-cy="rubricaBolsaForm.quantidade"]').clear().type(dados.quantidade);
                cy.get('[data-cy="search-duracao"]').clear().type(dados.duracao + '{enter}');
                cy.get('[data-cy="rubricaBolsaForm.valorTotal"]').clear().type(dados.valorTotal);

                cy.get('[data-cy="rubricaBolsa-confirmar"]').click();
            });

            cy.get('[data-cy="menu-salvar"]').click();
            cy.contains('span', 'Sucesso').should('be.visible');
        });

        it("Preenchimento dos dados da seção Anexos - Documentos pessoais", () => {
            cy.get('[data-cy="anexos"]').click();
            cy.get('[data-cy="documentos-pessoais"]').should('be.visible');
            cy.get('[data-cy="documentos-pessoais"]').click();
            cy.contains('h3', 'Documentos pessoais').should('be.visible');

            cy.get('[data-cy="select-categories-criado-por-usu"]').click();
            cy.get('[data-cy="documento-de-identificacao-com-f"]').should('be.visible');
            cy.get('[data-cy="documento-de-identificacao-com-f"]').click();

            cy.get('body').then(($body) => {
                if ($body.find('span:contains("Nenhum arquivo adicionado")').length) {
                    cy.get('[data-cy="criadoPor.usuarioAnexo-upload"]').selectFile('./cypress/fixtures/rg_exemplo.pdf', { force: true });
                    cy.contains('span', 'Sucesso').should('be.visible');
                }
            });

            cy.get('[data-cy="menu-salvar"]').click();
            cy.contains('span', 'Sucesso').should('be.visible');
        });

        it("Preenchimento dos dados da seção Anexos - Documentos da proposta", () => {
            cy.get('[data-cy="anexos"]').click();
            cy.get('[data-cy="documentos-da-proposta"]').should('be.visible');
            cy.get('[data-cy="documentos-da-proposta"]').click();
            cy.contains('h3', 'Documentos da proposta').should('be.visible');

            cy.get('[data-cy="select-categories-documento-prop"]').click();
            cy.get('[data-cy="carta-de-apresentacao"]').should('be.visible');
            cy.get('[data-cy="carta-de-apresentacao"]').click();

            cy.get('[data-cy="documentoPropostaAnexo-upload"]').selectFile('./cypress/fixtures/carta_apresentacao_teste.pdf', {force: true});
            cy.contains('span', 'Sucesso').should('be.visible');

            cy.get('[data-cy="menu-salvar"]').click();
            cy.contains('span', 'Sucesso').should('be.visible');
        });

        it("Preenchimento do termo da seção Finalização - Termo de aceite", () => {
            cy.get('[data-cy="finalizacao"]').click();
            cy.get('[data-cy="termo-de-aceite"]').should('be.visible');
            cy.get('[data-cy="termo-de-aceite"]').click();
            cy.contains('h3', 'Termo de aceite').should('be.visible');

            cy.get('[data-cy="edital.termoDeAceite"]').should('be.visible');

            cy.get('[data-cy="termo-de-aceite-aceito-box"]').click();
            cy.get('[data-cy="termo-de-aceite-aceito-box"]').find('svg').should('be.visible');

            cy.get('[data-cy="menu-salvar"]').click();
            cy.contains('span', 'Sucesso').should('be.visible');
        });

        it("Verificação de pendências e submissão da proposta", () => {
            cy.get('[data-cy="menu-verificar-pendencias"]').click();
            cy.contains('button', 'Submeter proposta').should('be.visible');

            cy.contains('button', 'Submeter proposta').click();
            cy.get('[data-cy="sim-continuar-button"]').should('be.visible');
            cy.get('[data-cy="sim-continuar-button"]').click();
        });
    });
})