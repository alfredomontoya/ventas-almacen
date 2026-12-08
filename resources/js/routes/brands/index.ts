import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::index
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:17
 * @route '/brands'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/brands',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::index
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:17
 * @route '/brands'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::index
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:17
 * @route '/brands'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::index
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:17
 * @route '/brands'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::store
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:24
 * @route '/brands'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/brands',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::store
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:24
 * @route '/brands'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::store
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:24
 * @route '/brands'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::update
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:31
 * @route '/brands/{brand}'
 */
export const update = (args: { brand: number | { id: number } } | [brand: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/brands/{brand}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::update
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:31
 * @route '/brands/{brand}'
 */
update.url = (args: { brand: number | { id: number } } | [brand: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { brand: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { brand: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    brand: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        brand: typeof args.brand === 'object'
                ? args.brand.id
                : args.brand,
                }

    return update.definition.url
            .replace('{brand}', parsedArgs.brand.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::update
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:31
 * @route '/brands/{brand}'
 */
update.put = (args: { brand: number | { id: number } } | [brand: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::update
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:31
 * @route '/brands/{brand}'
 */
update.patch = (args: { brand: number | { id: number } } | [brand: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::toggle
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:38
 * @route '/brands/{brand}/toggle'
 */
export const toggle = (args: { brand: number | { id: number } } | [brand: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})

toggle.definition = {
    methods: ["patch"],
    url: '/brands/{brand}/toggle',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::toggle
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:38
 * @route '/brands/{brand}/toggle'
 */
toggle.url = (args: { brand: number | { id: number } } | [brand: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { brand: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { brand: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    brand: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        brand: typeof args.brand === 'object'
                ? args.brand.id
                : args.brand,
                }

    return toggle.definition.url
            .replace('{brand}', parsedArgs.brand.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\BrandController::toggle
 * @see app/Modules/Catalog/Http/Controllers/BrandController.php:38
 * @route '/brands/{brand}/toggle'
 */
toggle.patch = (args: { brand: number | { id: number } } | [brand: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})
const brands = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
toggle: Object.assign(toggle, toggle),
}

export default brands