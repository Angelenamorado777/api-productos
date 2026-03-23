import type { Product } from '../App';

interface ProductListProps {
  products: Product[];
  onEdit: (p: Product) => void;
  onDelete: (id: number) => void;
}

export default function ProductList({ products, onEdit, onDelete }: ProductListProps) {
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', 
      gap: '25px', 
      width: '100%' 
    }}>
      {products.map((p) => (
        <div key={p.id} style={{ backgroundColor: '#1e1e1e', padding: '20px', borderRadius: '15px', border: '1px solid #333', textAlign: 'center' }}>
          <img 
            src={p.images[0]?.replace(/[\[\]"]/g, '') || "https://placehold.co/300x200"} 
            alt={p.title} 
            style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px' }} 
          />
          <h3 style={{ fontSize: '1.1rem', margin: '15px 0', height: '2.4em', overflow: 'hidden' }}>{p.title}</h3>
          <p style={{ color: '#10b981', fontWeight: 'bold', fontSize: '1.3rem' }}>${p.price}</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button onClick={() => onEdit(p)} style={{ flex: 1, padding: '10px', cursor: 'pointer', borderRadius: '6px' }}>Editar</button>
            <button onClick={() => onDelete(p.id)} style={{ flex: 1, padding: '10px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}