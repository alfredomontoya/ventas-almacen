import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::index
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:28
 * @route '/purchases'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/purchases',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::index
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:28
 * @route '/purchases'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::index
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:28
 * @route '/purchases'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::index
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:28
 * @route '/purchases'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::store
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:51
 * @route '/purchases'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/purchases',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::store
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:51
 * @route '/purchases'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::store
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:51
 * @route '/purchases'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::show
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:41
 * @route '/purchases/{purchase}'
 */
export const show = (args: { purchase: number | { id: number } } | [purchase: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/purchases/{purchase}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::show
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:41
 * @route '/purchases/{purchase}'
 */
show.url = (args: { purchase: number | { id: number } } | [purchase: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchase: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchase: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchase: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchase: typeof args.purchase === 'object'
                ? args.purchase.id
                : args.purchase,
                }

    return show.definition.url
            .replace('{purchase}', parsedArgs.purchase.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::show
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:41
 * @route '/purchases/{purchase}'
 */
show.get = (args: { purchase: number | { id: number } } | [purchase: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::show
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:41
 * @route '/purchases/{purchase}'
 */
show.head = (args: { purchase: number | { id: number } } | [purchase: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::update
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:58
 * @route '/purchases/{purchase}'
 */
export const update = (args: { purchase: number | { id: number } } | [purchase: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/purchases/{purchase}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::update
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:58
 * @route '/purchases/{purchase}'
 */
update.url = (args: { purchase: number | { id: number } } | [purchase: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchase: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchase: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchase: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchase: typeof args.purchase === 'object'
                ? args.purchase.id
                : args.purchase,
                }

    return update.definition.url
            .replace('{purchase}', parsedArgs.purchase.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::update
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:58
 * @route '/purchases/{purchase}'
 */
update.put = (args: { purchase: number | { id: number } } | [purchase: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::update
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:58
 * @route '/purchases/{purchase}'
 */
update.patch = (args: { purchase: number | { id: number } } | [purchase: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::confirm
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:65
 * @route '/purchases/{purchase}/confirm'
 */
export const confirm = (args: { purchase: number | { id: number } } | [purchase: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: confirm.url(args, options),
    method: 'patch',
})

confirm.definition = {
    methods: ["patch"],
    url: '/purchases/{purchase}/confirm',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::confirm
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:65
 * @route '/purchases/{purchase}/confirm'
 */
confirm.url = (args: { purchase: number | { id: number } } | [purchase: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchase: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchase: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchase: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchase: typeof args.purchase === 'object'
                ? args.purchase.id
                : args.purchase,
                }

    return confirm.definition.url
            .replace('{purchase}', parsedArgs.purchase.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Purchases\Http\Controllers\PurchaseController::confirm
 * @see app/Modules/Purchases/Http/Controllers/PurchaseController.php:65
 * @route '/purchases/{purchase}/confirm'
 */
confirm.patch = (args: { purchase: number | { id: number } } | [purchase: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: confirm.url(args, options),
    method: 'patch',
})
const purchases = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
show: Object.assign(show, show),
update: Object.assign(update, update),
confirm: Object.assign(confirm, confirm),
}

export default purchases