import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui';
import { useToast } from '@/components/ui';
import { ShipmentForm } from '@/components/shipments';
import shipmentService from '@/services/shipment.service';
import type { CreateShipmentPayload } from '@/types';

export default function CreateShipmentPage() {
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (payload: CreateShipmentPayload) => {
    const response = await shipmentService.create(payload);
    if (response.source === 'demo') {
      toast.warning(
        'Saved in demo mode',
        'The shipment was stored locally. No blockchain transaction was submitted.'
      );
    } else {
      toast.success('Shipment created', `Tracking number ${response.data.trackingNumber}.`);
    }
    navigate(`/shipments/${response.data.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3">
        <Button
          variant="outline"
          size="icon"
          className="mt-0.5 shrink-0 rounded-full"
          onClick={() => navigate('/shipments')}
          aria-label="Back to shipments"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <p className="eyebrow text-muted-foreground">Supply chain</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Create shipment</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Assign a route, distributor, transporter, and product quantities.
          </p>
        </div>
      </div>

      <ShipmentForm
        onSubmit={handleSubmit}
        onCancel={() => navigate('/shipments')}
      />
    </div>
  );
}