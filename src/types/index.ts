export interface Cliente {
  id_cliente: string;
  nombre: string;
  apellido: string;
  direccion: string;
  telefono: string;
  email: string;
}

export interface Producto {
  id_producto: string;
  nombre_producto: string;
  detalle?: string | null;
  precio_costo: number;
  precio_venta: number;
}

export interface Insumo {
  id_insumo: string;
  nombre_insumo: string;
  precio_costo: number;
  cantidad: number;
  created_at?: string;
}

export interface PedidoProducto {
  producto: Producto;
  cantidad: number;
}

export type TipoPedido = 'Agendas' | 'Imprenta';

export interface Pedido {
  id_pedido: string;
  id_cliente: string | number;
  productos: PedidoProducto[];
  tipo_pedido?: TipoPedido | null;
  fecha: string;
  total_costo: number;
  total_venta: number;
  observaciones?: string;
  bonificacion?: number;
  monto_senia?: number;
  estado: 'Pendiente' | 'Terminado' | 'Entregado';
  pago: 'Debe' | 'Seña' | 'Pagado';
}

export interface VentaSummary {
  total_costo: number;
  ganancia: number;
  caja: number;
}
