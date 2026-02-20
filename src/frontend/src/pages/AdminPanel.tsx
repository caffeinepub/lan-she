import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import AddProductForm from '../components/admin/AddProductForm';
import EditProductForm from '../components/admin/EditProductForm';
import DeleteProductList from '../components/admin/DeleteProductList';

export default function AdminPanel() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: isAdmin, isLoading } = useIsCallerAdmin();

  const isAuthenticated = !!identity;

  if (!isAuthenticated || (!isLoading && !isAdmin)) {
    navigate({ to: '/' });
    return null;
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 lg:px-8">
        <div className="animate-pulse space-y-4">
          <div className="h-10 w-48 rounded bg-muted" />
          <div className="h-96 rounded-lg bg-muted" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-20 lg:px-8">
      <h1 className="mb-8 font-serif text-3xl font-light tracking-wide">Admin Panel</h1>

      <Tabs defaultValue="add" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="add" className="font-serif text-xs tracking-wide">
            ADD PRODUCT
          </TabsTrigger>
          <TabsTrigger value="edit" className="font-serif text-xs tracking-wide">
            EDIT PRODUCT
          </TabsTrigger>
          <TabsTrigger value="delete" className="font-serif text-xs tracking-wide">
            DELETE PRODUCT
          </TabsTrigger>
        </TabsList>

        <TabsContent value="add" className="mt-8">
          <AddProductForm />
        </TabsContent>

        <TabsContent value="edit" className="mt-8">
          <EditProductForm />
        </TabsContent>

        <TabsContent value="delete" className="mt-8">
          <DeleteProductList />
        </TabsContent>
      </Tabs>
    </div>
  );
}
