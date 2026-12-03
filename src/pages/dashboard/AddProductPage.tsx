import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui';
import { ProductForm } from '@/components/dashboard';
import productService from '@/services/product.service';
import type { CreateProductPayload, UpdateProductPayload } from '@/types';

export default function AddProductPage() {
  const navigate = useNavigate();

  const handleSubmit = async (data: CreateProductPayload | UpdateProductPayload) => {
    // Type guard to ensure we have CreateProductPayload
    if ('productId' in data && data.productId) {
      const response = await productService.create(data as CreateProductPayload);
      if (response.success) {
        navigate('/dashboard/products');
      } else {
        throw new Error(response.message || 'Failed to create product');
      }
    } else {
      throw new Error('Invalid product data');
    }
  };

  const handleCancel = () => {
    navigate('/dashboard/products');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-3">
          <Button variant="outline" size="icon" className="mt-0.5 shrink-0 rounded-full" onClick={handleCancel} aria-label="Back to products">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <p className="eyebrow text-muted-foreground">Catalog</p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Add new product</h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
              Register a new product in the supply chain management system.
            </p>
          </div>
        </div>
      </div>

      {/* Product Form */}
      <ProductForm
        isEditing={false}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}