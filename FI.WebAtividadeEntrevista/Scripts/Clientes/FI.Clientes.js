let beneficiarios = [];

$(document).ready(function () {

    $('#CPF').mask('000.000.000-00');
    $('#CEP').mask('00000-000');
    $('#Telefone').mask('(00) 00000-0000');
    $('#BeneficiarioCPF').mask('000.000.000-00');

    $('#formCadastro').submit(function (e) {
        e.preventDefault();

        beneficiarios.forEach((beneficiario, index) => {
            $(this).append(`<input type="hidden" name="Beneficiarios[${index}].CPF" value="${beneficiario.cpf}">`);
            $(this).append(`<input type="hidden" name="Beneficiarios[${index}].Nome" value="${beneficiario.nome}">`);
        });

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
                    "CPF": cpf,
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
                    }
            });
        }
    })
    $("#formBeneficiario").on("submit", function (event) {
        event.preventDefault();

        const cpf = $("#BeneficiarioCPF").val();
        const nome = $("#BeneficiarioNome").val();

        if (!ValidarCpf(cpf)) {
            ModalDialog("Campo inválido!", "CPF inválido, verifique e tente novamente.");
        } else {
            if (!existeBeneficiario(cpf)) {
                const beneficiario = { cpf, nome };
                beneficiarios.push(beneficiario);

                atualizarLista();

                $("#BeneficiarioCPF").val('');
                $("#BeneficiarioNome").val('');
            } else {
                ModalDialog("Campo inválido!", "Já existe um beneficiario cadastrado com o CPF informado.");
            }
        }
    });
    window.editarBeneficiario = function (index) {
        const beneficiario = beneficiarios[index];

        $("#BeneficiarioCPF").val(beneficiario.cpf);
        $("#BeneficiarioNome").val(beneficiario.nome);

        beneficiarios.splice(index, 1);
        atualizarLista();
    };
    window.excluirBeneficiario = function (index) {
        beneficiarios.splice(index, 1);
        atualizarLista();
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
    const tbody = $("#beneficiariosTable tbody");
    tbody.empty();

    beneficiarios.forEach((beneficiario, index) => {
        const row = `<tr>
                        <td>${beneficiario.cpf}</td>
                        <td>${beneficiario.nome}</td>
                        <td>
                            <button class="btn btn-sm btn-primary" type="button" onclick="editarBeneficiario(${index})">Alterar</button>
                            <button class="btn btn-sm btn-danger" type="button" onclick="excluirBeneficiario(${index})" style="margin-left: 10px">Excluir</button>
                        </td>
                    </tr>`;
        tbody.append(row);
    });
}
function existeBeneficiario(cpf) {
    return beneficiarios.some(beneficiario => beneficiario.cpf === cpf);
}