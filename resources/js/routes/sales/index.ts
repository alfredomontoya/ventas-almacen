import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::pos
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:36
 * @route '/sales/pos'
 */
export const pos = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pos.url(options),
    method: 'get',
})

pos.definition = {
    methods: ["get","head"],
    url: '/sales/pos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::pos
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:36
 * @route '/sales/pos'
 */
pos.url = (options?: RouteQueryOptions) => {
    return pos.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::pos
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:36
 * @route '/sales/pos'
 */
pos.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pos.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::pos
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:36
 * @route '/sales/pos'
 */
pos.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pos.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::receipt
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:74
 * @route '/sales/{sale}/receipt'
 */
export const receipt = (args: { sale: number | { id: number } } | [sale: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: receipt.url(args, options),
    method: 'get',
})

receipt.definition = {
    methods: ["get","head"],
    url: '/sales/{sale}/receipt',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::receipt
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:74
 * @route '/sales/{sale}/receipt'
 */
receipt.url = (args: { sale: number | { id: number } } | [sale: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sale: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sale: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sale: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sale: typeof args.sale === 'object'
                ? args.sale.id
                : args.sale,
                }

    return receipt.definition.url
            .replace('{sale}', parsedArgs.sale.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::receipt
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:74
 * @route '/sales/{sale}/receipt'
 */
receipt.get = (args: { sale: number | { id: number } } | [sale: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: receipt.url(args, options),
    method: 'get',
})
/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::receipt
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:74
 * @route '/sales/{sale}/receipt'
 */
receipt.head = (args: { sale: number | { id: number } } | [sale: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: receipt.url(args, options),
    method: 'head',
})

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::cancel
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:91
 * @route '/sales/{sale}/cancel'
 */
export const cancel = (args: { sale: number | { id: number } } | [sale: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cancel.url(args, options),
    method: 'patch',
})

cancel.definition = {
    methods: ["patch"],
    url: '/sales/{sale}/cancel',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::cancel
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:91
 * @route '/sales/{sale}/cancel'
 */
cancel.url = (args: { sale: number | { id: number } } | [sale: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sale: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sale: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sale: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sale: typeof args.sale === 'object'
                ? args.sale.id
                : args.sale,
                }

    return cancel.definition.url
            .replace('{sale}', parsedArgs.sale.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::cancel
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:91
 * @route '/sales/{sale}/cancel'
 */
cancel.patch = (args: { sale: number | { id: number } } | [sale: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cancel.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::index
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:26
 * @route '/sales'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/sales',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::index
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:26
 * @route '/sales'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::index
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:26
 * @route '/sales'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::index
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:26
 * @route '/sales'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::store
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:58
 * @route '/sales'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/sales',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::store
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:58
 * @route '/sales'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::store
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:58
 * @route '/sales'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::show
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:65
 * @route '/sales/{sale}'
 */
export const show = (args: { sale: number | { id: number } } | [sale: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/sales/{sale}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::show
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:65
 * @route '/sales/{sale}'
 */
show.url = (args: { sale: number | { id: number } } | [sale: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sale: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sale: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sale: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sale: typeof args.sale === 'object'
                ? args.sale.id
                : args.sale,
                }

    return show.definition.url
            .replace('{sale}', parsedArgs.sale.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::show
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:65
 * @route '/sales/{sale}'
 */
show.get = (args: { sale: number | { id: number } } | [sale: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Modules\Sales\Http\Controllers\SaleController::show
 * @see app/Modules/Sales/Http/Controllers/SaleController.php:65
 * @route '/sales/{sale}'
 */
show.head = (args: { sale: number | { id: number } } | [sale: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})
const sales = {
    pos: Object.assign(pos, pos),
receipt: Object.assign(receipt, receipt),
cancel: Object.assign(cancel, cancel),
index: Object.assign(index, index),
store: Object.assign(store, store),
show: Object.assign(show, show),
}

export default sales