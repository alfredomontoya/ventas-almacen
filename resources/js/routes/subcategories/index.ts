import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::index
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:18
 * @route '/subcategories'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/subcategories',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::index
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:18
 * @route '/subcategories'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::index
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:18
 * @route '/subcategories'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::index
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:18
 * @route '/subcategories'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::store
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:42
 * @route '/subcategories'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/subcategories',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::store
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:42
 * @route '/subcategories'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::store
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:42
 * @route '/subcategories'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::update
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:49
 * @route '/subcategories/{subcategory}'
 */
export const update = (args: { subcategory: number | { id: number } } | [subcategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/subcategories/{subcategory}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::update
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:49
 * @route '/subcategories/{subcategory}'
 */
update.url = (args: { subcategory: number | { id: number } } | [subcategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { subcategory: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { subcategory: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    subcategory: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        subcategory: typeof args.subcategory === 'object'
                ? args.subcategory.id
                : args.subcategory,
                }

    return update.definition.url
            .replace('{subcategory}', parsedArgs.subcategory.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::update
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:49
 * @route '/subcategories/{subcategory}'
 */
update.put = (args: { subcategory: number | { id: number } } | [subcategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::update
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:49
 * @route '/subcategories/{subcategory}'
 */
update.patch = (args: { subcategory: number | { id: number } } | [subcategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::toggle
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:56
 * @route '/subcategories/{subcategory}/toggle'
 */
export const toggle = (args: { subcategory: number | { id: number } } | [subcategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})

toggle.definition = {
    methods: ["patch"],
    url: '/subcategories/{subcategory}/toggle',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::toggle
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:56
 * @route '/subcategories/{subcategory}/toggle'
 */
toggle.url = (args: { subcategory: number | { id: number } } | [subcategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { subcategory: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { subcategory: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    subcategory: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        subcategory: typeof args.subcategory === 'object'
                ? args.subcategory.id
                : args.subcategory,
                }

    return toggle.definition.url
            .replace('{subcategory}', parsedArgs.subcategory.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\SubcategoryController::toggle
 * @see app/Modules/Catalog/Http/Controllers/SubcategoryController.php:56
 * @route '/subcategories/{subcategory}/toggle'
 */
toggle.patch = (args: { subcategory: number | { id: number } } | [subcategory: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})
const subcategories = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
toggle: Object.assign(toggle, toggle),
}

export default subcategories