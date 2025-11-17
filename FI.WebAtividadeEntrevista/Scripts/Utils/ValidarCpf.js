function ValidarCpf(cpf) {
    if (!cpf) return false;

    cpf = cpf.replace(/\D/g, '');

    if (cpf.length !== 11) return false;

    if (/^(\d)\1{10}$/.test(cpf)) return false;

    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpf[i]) * (10 - i);
    }
    let digito1 = soma % 11;
    digito1 = digito1 < 2 ? 0 : 11 - digito1;

    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpf[i]) * (11 - i);
    }
    let digito2 = soma % 11;
    digito2 = digito2 < 2 ? 0 : 11 - digito2;

    return cpf.endsWith(`${digito1}${digito2}`);
}
