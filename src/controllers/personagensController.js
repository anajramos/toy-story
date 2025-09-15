import dados from "../models/dados.js";
const { personagens } = dados;

// GET /personagens - Listar todos os personagens
const getAllPersonagens = (req, res) => {
    res.status(200).json({
        total: personagens.length,
        bruxos: personagens
    });
};

// GET /personagens/:id - Buscar personagem específico por ID
const getpersonagemById = (req, res) => {
    const { id } = req.params;

    // Validar se ID é um número
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID deve ser um número válido!"
        });
    }

    // Buscar personagem pelo ID
    const personagem = personagens.find(b => b.id === parseInt(id));

    if (!personagem) {
        return res.status(404).json({
            success: false,
            message: "personagem não encontrado nos registros de sid!"
        });
    }

    res.status(200).json({
        success: true,
        personagem: personagem
    });
};

// POST /personagens - Cadastrar novo personagem
const createPersonagem = (req, res) => {
    const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo } = req.body;

    // Validações obrigatórias básicas
    if (!nome || !casa || !anoNascimento) {
        return res.status(400).json({
            success: false,
            message: "Nome, casa e ano de nascimento são obrigatórios!"
        });
    }

    // Gerar novo ID simples
    const novoId = personagens.length + 1;

    // Criar novo bruxo
    const novoPersonagens = {
        id: novoId,
        nome,
        casa,
        anoNascimento: parseInt(anoNascimento),
        especialidade: especialidade || "Em desenvolvimento",
        nivelMagia: nivelMagia || "Iniciante",
        ativo: ativo !== undefined ? ativo : true
    };

    personagens.push(novoPersonagem);

    res.status(201).json({
        success: true,
        message: "Personagem cadastrado com sucesso em Sid!",
        personagem: novoPersonagens
    });
};

// PUT /personagens/:id - Atualizar personagem existente por ID
const updatePersonagem = (req, res) => {
    const { id } = req.params;
    const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo } = req.body;

    // Validar ID
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID deve ser um número válido!"
        });
    }

    const idParaEditar = parseInt(id);
    
    // Verificar se personagem existe
    const personagemExiste = bruxos.find(b => b.id === idParaEditar);
    if (!personagemExiste) {
        return res.status(404).json({
            success: false,
            message: `Personagem com ID ${id} não encontrado para atualização!`
        });
    }

    // Atualizar personagem usando map
    const personagemAtualizados = personagens.map(personagem => 
        bruxo.id === idParaEditar 
            ? { 
                ...personagem, 
                ...(nome && { nome }),
                ...(casa && { casa }),
                ...(anoNascimento && { anoNascimento: parseInt(anoNascimento) }),
                ...(especialidade && { especialidade }),
                ...(nivelMagia && { nivelMagia }),
                ...(ativo !== undefined && { ativo })
              }
            : personagem
    );

    // Atualizar array global
    personagens.splice(0, personagens.length, ...personagensAtualizados);

    // Buscar personagem atualizado para retorno
    const personagemAtualizado = personagens.find(b => b.id === idParaEditar);

    res.status(200).json({
        success: true,
        message: `Dados do personagem ID ${id} atualizados com sucesso!`,
        personagem: personagemAtualizadoAtualizado
    });
};


// DELETE /personagens/:id - Remover personagem por ID
const deletePersonagem = (req, res) => {
    const { id } = req.params;

    // Validar ID
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID deve ser um número válido!"
        });
    }

    const idParaApagar = parseInt(id);
    
    // Verificar se personagem existe antes de remover
    const personagemParaRemover = personagem.find(b => b.id === idParaApagar);
    if (!personagemParaRemoverParaRemover) {
        return res.status(404).json({
            success: false,
            message: `Personagem com ID ${id} não encontrado para remoção!`
        });
    }

    // Remover personagem usando filter
    const personagembruxosFiltrados = personagens.filter(personagem => personagem.id !== idParaApagar);
    
    // Atualizar array global
    personagens.splice(0, personagens.length, ...personagensFiltrados);

    res.status(200).json({
        success: true,
        message: `Personagem ${personagemParaRemoverParaRemover.nome} (ID: ${id}) foi removido dos registros de Hogwarts.`,
        personagemRemovido: personagemParaRemoverParaRemover
    });
};
export {getAllPersonagens, getpersonagemById};