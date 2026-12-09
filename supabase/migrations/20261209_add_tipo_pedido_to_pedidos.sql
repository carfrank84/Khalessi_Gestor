ALTER TABLE public.pedidos
ADD COLUMN IF NOT EXISTS tipo_pedido VARCHAR(20)
CHECK (tipo_pedido IN ('Agendas', 'Imprenta'));
