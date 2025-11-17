let beneficiarios = [];

$(document).ready(function () {
    $('#CPF').mask('000.000.000-00');
    $('#CEP').mask('00000-000');
    $('#Telefone').mask('(00) 00000-0000');
    $('#BeneficiarioCPF').mask('000.000.000-00');

    if (obj) {
        $('#formCadastro #Nome').val(obj.Nome);
        $('#formCadastro #CEP').val(obj.CEP);
        $('#formCadastro #Email').val(obj.Email);
        $('#formCadastro #Sobrenome').val(obj.Sobrenome);
        $('#formCadastro #Nacionalidade').val(obj.Nacionalidade);
        $('#formCadastro #Estado').val(obj.Estado);
        $('#formCadastro #Cidade').val(obj.Cidade);
        $('#formCadastro #Logradouro').val(obj.Logradouro);
        $('#formCadastro #Telefone').val(obj.Telefone);
        $('#formCadastro #CPF').val(obj.CPF);
    }

    atualizarLista();

    $('#formCadastro').submit(function (e) {
        e.preventDefault();
        const cpf = $(this).find("#CPF").val();
        if (!ValidarCpf(cpf)) {
            ModalDialog("Campo inválido!", "CPF inválido, verifique e tente novamente.");
        } else {
            $.ajax({
                url: urlPost,
                method: "POST",
                data: {
                    "NOME": $(this).find("#Nome").val(),
                    "CEP": $(this).find("#CEP").val(),
                    "Email": $(this).find("#Email").val(),
                    "Sobrenome": $(this).find("#Sobrenome").val(),
                    "Nacionalidade": $(this).find("#Nacionalidade").val(),
                    "Estado": $(this).find("#Estado").val(),
                    "Cidade": $(this).find("#Cidade").val(),
                    "Logradouro": $(this).find("#Logradouro").val(),
                    "Telefone": $(this).find("#Telefone").val(),
                    "CPF": $(this).find("#CPF").val(),
                    "Beneficiarios": beneficiarios
                },
                error:
                    function (r) {
                        if (r.status == 400)
                            ModalDialog("Ocorreu um erro", r.responseJSON);
                        else if (r.status == 500)
                            ModalDialog("Ocorreu um erro", "Ocorreu um erro interno no servidor.");
                    },
                success:
                    function (r) {
                        ModalDialog("Sucesso!", r)
                        $("#formCadastro")[0].reset();
                        window.location.href = urlRetorno;
                    }
            });
        }
    })

    $("#formBeneficiario").on("submit", function (event) {
        event.preventDefault();

        const Id = $("#BeneficiarioId").val();
        const CPF = $("#BeneficiarioCPF").val();
        const Nome = $("#BeneficiarioNome").val();

        if (!ValidarCpf(CPF)) {
            ModalDialog("Campo inválido!", "CPF inválido, verifique e tente novamente.");
        } else {
            if (!existeBeneficiario(CPF)) {
                const beneficiario = { Id, CPF, Nome };
                beneficiarios.push(beneficiario);

                atualizarTabela();

                $("#BeneficiarioId").val('');
                $("#BeneficiarioCPF").val('');
                $("#BeneficiarioNome").val('');
            } else {
                ModalDialog("Campo inválido!", "Já existe um beneficiário cadastrado com o CPF informado.");
            }
        }
    });

    window.editarBeneficiario = function (index) {
        const beneficiario = beneficiarios[index];

        if (beneficiario) {
            $("#BeneficiarioId").val(beneficiario.Id);
            $("#BeneficiarioCPF").val(beneficiario.CPF);
            $("#BeneficiarioNome").val(beneficiario.Nome);
            beneficiarios.splice(index, 1);
            atualizarTabela();
        } else {
            console.error("Índice inválido: " + index);
        }
    };

    window.excluirBeneficiario = function (index) {
        const beneficiario = beneficiarios[index];
        beneficiario.Action = 1;
        atualizarTabela();
    };
})

function ModalDialog(titulo, texto) {
    var random = Math.random().toString().replace('.', '');
    var texto = '<div id="' + random + '" class="modal fade">                                                               ' +
        '        <div class="modal-dialog">                                                                                 ' +
        '            <div class="modal-content">                                                                            ' +
        '                <div class="modal-header">                                                                         ' +
        '                    <button type="button" class="close" data-dismiss="modal" aria-hidden="true">×</button>         ' +
        '                    <h4 class="modal-title">' + titulo + '</h4>                                                    ' +
        '                </div>                                                                                             ' +
        '                <div class="modal-body">                                                                           ' +
        '                    <p>' + texto + '</p>                                                                           ' +
        '                </div>                                                                                             ' +
        '                <div class="modal-footer">                                                                         ' +
        '                    <button type="button" class="btn btn-default" data-dismiss="modal">Fechar</button>             ' +
        '                                                                                                                   ' +
        '                </div>                                                                                             ' +
        '            </div><!-- /.modal-content -->                                                                         ' +
        '  </div><!-- /.modal-dialog -->                                                                                    ' +
        '</div> <!-- /.modal -->                                                                                        ';

    $('body').append(texto);
    $('#' + random).modal('show');
}
function atualizarLista() {
    beneficiarios = [];

    $('#beneficiariosTable tbody tr').each(function () {
        var beneficiario = {
            Id: $(this).attr('id'),
            CPF: $(this).find('td:eq(0)').text(),
            Nome: $(this).find('td:eq(1)').text()
        };
        beneficiarios.push(beneficiario);
    });
}

function atualizarTabela() {
    const tbody = $("#beneficiariosTable tbody");
    tbody.empty();

    beneficiarios.forEach((beneficiario, index) => {
        if (beneficiario.Action !== 1) {
            const row = `<tr id="${beneficiario.Id}">
                        <td>${beneficiario.CPF}</td>
                        <td>${beneficiario.Nome}</td>
                        <td>
                            <button type="button" class="btn btn-sm btn-primary" onclick="editarBeneficiario(${index})" id="editarBeneficiario" value="${beneficiario.Id}">Alterar</button>
                            <button type="button" class="btn btn-sm btn-primary" onclick="excluirBeneficiario(${index})" id="excluirBeneficiario" value="${beneficiario.Id}" style="margin-left: 10px">Excluir</button>
                        </td>
                    </tr>`;
            tbody.append(row);
        }
    });
}

function existeBeneficiario(CPF) {
    return beneficiarios.some(beneficiario => beneficiario.CPF === CPF);
}