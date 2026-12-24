CREATE TABLE usuarios(
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE itens(
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    preco_centavos INTEGER NOT NULL CHECK (preco_centavos >= 0),
    creditos INTEGER NOT NULL DEFAULT 0 CHECK (creditos >= 0),
    ativo BOOLEAN NOT NULL DEFAULT TRUE 
);

CREATE TABLE pedidos(
    id BIGSERIAL PRIMARY KEY,
    usuarios_id BIGINT NOT NULL REFERENCES usuarios(id),
    item_id BIGINT NOT NULL REFERENCES itens(id),
    status VARCHAR(20) NOT NULL DEFAULT 'pendente' CHECK(status IN ('pendente', 'pago', 'cancelado')),  
    valor_centavos INTEGER NOT NULL CHECK (valor_centavos >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE eventos_webhook (
    id BIGSERIAL PRIMARY KEY,
    provedor VARCHAR(40) NOT NULL,
    event_id VARCHAR(120) NOT NULL UNIQUE,        
    tipo_evento VARCHAR(80) NOT NULL,             
    pedido_id BIGINT REFERENCES pedidos(id),      
    payload JSONB NOT NULL,                       
    status_processamento VARCHAR(20) NOT NULL DEFAULT 'recebido' CHECK (status_processamento IN ('recebido', 'processado', 'ignorado', 'erro')),
    erro_detalhe TEXT,                             
    recebido_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    processado_at TIMESTAMPTZ
);