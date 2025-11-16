import { getCategoriesWithProducts } from '@/actions/categories';
import { getProductsWithCategories } from '@/actions/products';
import { ProductPageComponent } from '@/app/admin/products/page-component';

export default async function Products() {
    const categories = await getCategoriesWithProducts();
    const productsWithCategories = await getProductsWithCategories();

    console.log("CATEGORIES =>", categories);
    console.log("PRODUCTS WITH CATEGORIES =>", productsWithCategories);

    return (
        <ProductPageComponent
            categories={categories}
            productsWithCategories={productsWithCategories}
        />
    );
}
