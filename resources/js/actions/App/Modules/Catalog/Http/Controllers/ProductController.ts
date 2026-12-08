import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::index
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:24
 * @route '/products'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/products',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::index
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:24
 * @route '/products'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::index
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:24
 * @route '/products'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::index
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:24
 * @route '/products'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::store
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:51
 * @route '/products'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/products',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::store
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:51
 * @route '/products'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::store
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:51
 * @route '/products'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::update
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:67
 * @route '/products/{product}'
 */
export const update = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/products/{product}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::update
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:67
 * @route '/products/{product}'
 */
update.url = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { product: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { product: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    product: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        product: typeof args.product === 'object'
                ? args.product.id
                : args.product,
                }

    return update.definition.url
            .replace('{product}', parsedArgs.product.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::update
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:67
 * @route '/products/{product}'
 */
update.put = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::update
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:67
 * @route '/products/{product}'
 */
update.patch = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::toggle
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:93
 * @route '/products/{product}/toggle'
 */
export const toggle = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})

toggle.definition = {
    methods: ["patch"],
    url: '/products/{product}/toggle',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::toggle
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:93
 * @route '/products/{product}/toggle'
 */
toggle.url = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { product: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { product: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    product: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        product: typeof args.product === 'object'
                ? args.product.id
                : args.product,
                }

    return toggle.definition.url
            .replace('{product}', parsedArgs.product.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::toggle
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:93
 * @route '/products/{product}/toggle'
 */
toggle.patch = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::deleteImage
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:85
 * @route '/product-images/{productImage}'
 */
export const deleteImage = (args: { productImage: number | { id: number } } | [productImage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteImage.url(args, options),
    method: 'delete',
})

deleteImage.definition = {
    methods: ["delete"],
    url: '/product-images/{productImage}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::deleteImage
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:85
 * @route '/product-images/{productImage}'
 */
deleteImage.url = (args: { productImage: number | { id: number } } | [productImage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return deleteImage.definition.url
            .replace('{productImage}', parsedArgs.productImage.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\ProductController::deleteImage
 * @see app/Modules/Catalog/Http/Controllers/ProductController.php:85
 * @route '/product-images/{productImage}'
 */
deleteImage.delete = (args: { productImage: number | { id: number } } | [productImage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteImage.url(args, options),
    method: 'delete',
})
const ProductController = { index, store, update, toggle, deleteImage }

export default ProductController