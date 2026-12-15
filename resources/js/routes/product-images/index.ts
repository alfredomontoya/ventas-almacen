import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::destroy
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:117
 * @route '/product-images/{productImage}'
 */
export const destroy = (args: { productImage: number | { id: number } } | [productImage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/product-images/{productImage}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::destroy
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:117
 * @route '/product-images/{productImage}'
 */
destroy.url = (args: { productImage: number | { id: number } } | [productImage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { productImage: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { productImage: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    productImage: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        productImage: typeof args.productImage === 'object'
                ? args.productImage.id
                : args.productImage,
                }

    return destroy.definition.url
            .replace('{productImage}', parsedArgs.productImage.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::destroy
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:117
 * @route '/product-images/{productImage}'
 */
destroy.delete = (args: { productImage: number | { id: number } } | [productImage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})
const productImages = {
    destroy: Object.assign(destroy, destroy),
}

export default productImages