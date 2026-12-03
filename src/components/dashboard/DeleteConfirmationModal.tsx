import { useState } from 'react';
import { AlertTriangle, Loader2, Trash2, CheckCircle } from 'lucide-react';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  Input,
  Label,
} from '@/components/ui';

interface DeleteConfirmationModalProps {
  productName: string;
  productId: string;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  isLoading?: boolean;
}

export default function DeleteConfirmationModal({
  productName,
  productId,
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
}: DeleteConfirmationModalProps) {
  const [confirmText, setConfirmText] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const isConfirmValid = confirmText.toUpperCase() === productId.toUpperCase();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-solid/45 p-4 backdrop-blur-sm" onClick={onClose}>
      <Card className="w-full max-w-md rounded-3xl shadow-float" onClick={(e) => e.stopPropagation()}>
        <CardHeader className={showSuccess ? 'text-center' : ''}>
          {showSuccess ? (
            <>
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-mint-soft ring-1 ring-inset ring-mint/30">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
              <CardTitle className="text-lg">Product Deleted</CardTitle>
            </>
          ) : (
            <>
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-danger/10 ring-1 ring-inset ring-danger/20">
                <AlertTriangle className="h-6 w-6 text-danger" />
              </div>
              <CardTitle className="text-lg">Delete Product</CardTitle>
            </>
          )}
        </CardHeader>
        <CardContent className={showSuccess ? 'text-center' : ''}>
          {showSuccess ? (
            <p className="text-muted-foreground">
              "{productName}" ({productId}) has been permanently deleted.
            </p>
          ) : (
            <>
              <p className="mb-4">
                Are you sure you want to delete <strong>"{productName}"</strong>?
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Product ID: <code className="font-mono">{productId}</code>
              </p>
              <div className="rounded-xl border border-danger/25 bg-danger/10 p-3">
                <p className="text-sm text-danger">
                  This action cannot be undone. All associated data will be permanently removed.
                </p>
              </div>
              <div className="mt-4 space-y-2">
                <Label htmlFor="confirmInput" className="text-sm font-medium">
                  Type the Product ID to confirm:
                </Label>
                <Input
                  id="confirmInput"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder={productId}
                  className={confirmText && !isConfirmValid ? 'border-danger focus-visible:border-danger focus-visible:ring-danger/20' : isConfirmValid ? 'border-success focus-visible:border-success focus-visible:ring-success/20' : ''}
                  disabled={isLoading || showSuccess}
                  autoFocus
                />
                {confirmText && !isConfirmValid && (
                  <p className="text-sm font-medium text-danger">Product ID does not match</p>
                )}
              </div>
            </>
          )}
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          {showSuccess ? (
            <Button onClick={onClose} className="w-full sm:w-auto">
              Close
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={onClose} disabled={isLoading}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={async () => {
                  await onConfirm();
                  setShowSuccess(true);
                }}
                disabled={isLoading || !isConfirmValid}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Permanently
                  </>
                )}
              </Button>
            </>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}