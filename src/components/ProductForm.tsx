import { useState, useEffect } from 'react';
import type { Product } from '../App';

interface ProductFormProps {
  onSave: (data: Partial<Product>) => void;
  editingProduct: Product | null;
  setEditingProduct: (product: Product | null) => void;
}

export default function ProductForm({ onSave, editingProduct, setEditingProduct }: ProductFormProps) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    if (editingProduct) {
      setTitle(editingProduct.title);
      setPrice(editingProduct.price.toString());
    } else {
      setTitle('');
      setPrice('');
    }
  }, [editingProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ title, price: Number(price) });
    if (!editingProduct) { setTitle(''); setPrice(''); }
  };

  return (
    <form onSubmit={handleSubmit} style={{ 
      backgroundColor: '#1e1e1e', padding: '30px', borderRadius: '15px', 
      marginBottom: '40px', border: '1px solid #333', display: 'flex', flexDirection: 'column', alignItems: 'center'
    }}>
      <h2 style={{ marginTop: 0 }}>{editingProduct ? '✏️ Editando' : 'Añador nuevo producto'}</h2>
      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <input 
          type="text" placeholder="Nombre" value={title} 
          onChange={(e) => setTitle(e.target.value)} required 
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #444', background: '#222', color: 'white', width: '250px' }}
        />
        <input 
          type="number" placeholder="Precio" value={price} 
          onChange={(e) => setPrice(e.target.value)} required 
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #444', background: '#222', color: 'white', width: '100px' }}
        />
      </div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button type="submit" style={{ padding: '12px 25px', backgroundColor: '#6366f1', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
          {editingProduct ? 'Actualizar' : 'Guardar'}
        </button>
        {editingProduct && (
          <button type="button" onClick={() => setEditingProduct(null)} style={{ padding: '12px', cursor: 'pointer' }}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}