BEGIN;

-- =========================================================
-- 1. USUARIOS (6 registros ficticios)
-- =========================================================
-- Usa ON CONFLICT (email) DO NOTHING aproveitando a constraint UNIQUE.
-- Nao define IDs manualmente para manter a sequence BIGSERIAL sincronizada.
-- senha_hash: hashes ficticios no formato bcrypt apenas para ambiente de teste.
INSERT INTO usuarios (nome, email, senha_hash)
VALUES
    ('Ana Silva', 'ana.silva@exemplo.com', '$2b$10$abcdefghijklmnopqrstuv0123456789012345678901234567890'),
    ('Bruno Costa', 'bruno.costa@exemplo.com', '$2b$10$abcdefghijklmnopqrstuv0123456789012345678901234567891'),
    ('Carla Mendes', 'carla.mendes@exemplo.com', '$2b$10$abcdefghijklmnopqrstuv0123456789012345678901234567892'),
    ('Diego Oliveira', 'diego.oliveira@exemplo.com', '$2b$10$abcdefghijklmnopqrstuv0123456789012345678901234567893'),
    ('Elena Rocha', 'elena.rocha@exemplo.com', '$2b$10$abcdefghijklmnopqrstuv0123456789012345678901234567894'),
    ('Felipe Santos', 'felipe.santos@exemplo.com', '$2b$10$abcdefghijklmnopqrstuv0123456789012345678901234567895')
ON CONFLICT (email) DO NOTHING;

-- =========================================================
-- 2. ITENS (7 registros: pacotes de creditos e assinaturas)
-- =========================================================
-- Como a tabela itens nao possui constraint UNIQUE em nome no database.sql,
-- usamos WHERE NOT EXISTS para evitar erro de ON CONFLICT e impedir duplicatas
-- caso o seed seja executado mais de uma vez.
INSERT INTO itens (nome, tipo, preco_centavos, creditos, ativo)
SELECT v.nome, v.tipo, v.preco_centavos, v.creditos, v.ativo
FROM (
    VALUES
        ('Pacote 50 Creditos', 'pacote_creditos', 1990, 50, TRUE),
        ('Pacote 150 Creditos', 'pacote_creditos', 4990, 150, TRUE),
        ('Pacote 500 Creditos', 'pacote_creditos', 12990, 500, TRUE),
        ('Assinatura Mensal Basica', 'assinatura', 2990, 100, TRUE),
        ('Assinatura Mensal Pro', 'assinatura', 7990, 350, TRUE),
        ('Assinatura Anual Pro', 'assinatura', 79900, 4500, TRUE),
        ('Pacote Promocional Legado', 'pacote_creditos', 990, 30, FALSE)
) AS v(nome, tipo, preco_centavos, creditos, ativo)
WHERE NOT EXISTS (
    SELECT 1
    FROM itens i
    WHERE i.nome = v.nome
);

-- =========================================================
-- 3. PEDIDOS e 4. EVENTOS_WEBHOOK
-- =========================================================
-- Mantidas vazias propositalmente (nenhum pedido pendente, pago ou cancelado,
-- e nenhum evento de webhook), simulando o estado inicial antes de qualquer
-- tentativa de compra para testes com webhooks reais.

COMMIT;
