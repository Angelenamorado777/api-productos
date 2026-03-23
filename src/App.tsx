import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
}

const API_URL = 'https://api.escuelajs.co/api/v1/products';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const getProducts = async () => {
    try {
      const res = await fetch(`${API_URL}?offset=0&limit=12`);
      const data = await res.json();
      setProducts(data);
    } catch {
      toast.error("Error al conectar con la tienda");
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const handleSave = async (data: Partial<Product>) => {
    const method = editingProduct ? 'PUT' : 'POST';
    const url = editingProduct ? `${API_URL}/${editingProduct.id}` : API_URL;
    const uniqueTitle = editingProduct 
      ? data.title 
      : `${data.title} #${Math.floor(Math.random() * 9999)}`;

    const payload = {
      title: uniqueTitle,
      price: Number(data.price),
      description: "Producto gestionado desde el panel de control",
      categoryId: 1,
      images: ["https://picsum.photos/640/640"]
    };

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error();

      toast.success(editingProduct ? "Producto actualizado" : "Producto creado");
      setEditingProduct(null);
      getProducts();
    } catch {
      toast.error("Error al procesar la solicitud");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success("Eliminado correctamente");
        getProducts();
      }
    } catch {
      toast.error("No se pudo eliminar");
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      width: '100%', 
      minHeight: '100vh', 
      backgroundColor: '#121212', 
      color: '#ffffff',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ width: '100%', maxWidth: '1000px', padding: '40px 20px' }}>
        <Toaster position="top-center" />
        <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>Gestión de Productos</h1>
        
        <ProductForm 
          onSave={handleSave} 
          editingProduct={editingProduct} 
          setEditingProduct={setEditingProduct}
        />

        <ProductList 
          products={products} 
          onEdit={setEditingProduct} 
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}