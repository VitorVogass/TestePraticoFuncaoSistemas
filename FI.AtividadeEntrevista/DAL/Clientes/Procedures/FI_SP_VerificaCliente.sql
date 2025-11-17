CREATE PROC FI_SP_VerificaCliente  
    @CPF VARCHAR(14),  
    @ID  BIGINT  
AS  
BEGIN  
    IF (@ID IS NULL)  
    BEGIN  
        SELECT 1 
        FROM CLIENTES 
        WHERE CPF = @CPF  
    END  
    ELSE  
    BEGIN  
        SELECT 1 
        FROM CLIENTES 
        WHERE CPF = @CPF 
          AND ID <> @ID  
    END  
END
