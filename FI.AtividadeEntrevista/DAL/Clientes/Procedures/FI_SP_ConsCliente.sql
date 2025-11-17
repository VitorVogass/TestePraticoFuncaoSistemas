CREATE PROC FI_SP_ConsCliente
    @ID BIGINT
AS
BEGIN
    IF (ISNULL(@ID, 0) = 0)
    BEGIN
        SELECT 
            C.*,
            B.ID AS 'BENEFICIARIO_ID',
            B.CPF AS 'BENEFICIARIO_CPF',
            B.NOME AS 'BENEFICIARIO_NOME'
        FROM 
            CLIENTES AS C WITH (NOLOCK)
            LEFT JOIN BENEFICIARIOS AS B WITH (NOLOCK) 
                ON B.IDCLIENTE = C.ID
    END
    ELSE
    BEGIN
        SELECT 
            C.*,
            B.ID AS 'BENEFICIARIO_ID',
            B.CPF AS 'BENEFICIARIO_CPF',
            B.NOME AS 'BENEFICIARIO_NOME'
        FROM 
            CLIENTES AS C WITH (NOLOCK)
            LEFT JOIN BENEFICIARIOS AS B WITH (NOLOCK) 
                ON B.IDCLIENTE = C.ID
        WHERE 
            C.ID = @ID
    END
END
