import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Modules\Credits\Http\Controllers\CreditPaymentController::store
 * @see app/Modules/Credits/Http/Controllers/CreditPaymentController.php:15
 * @route '/credits/{credit}/payments'
 */
export const store = (args: { credit: number | { id: number } } | [credit: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/credits/{credit}/payments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Credits\Http\Controllers\CreditPaymentController::store
 * @see app/Modules/Credits/Http/Controllers/CreditPaymentController.php:15
 * @route '/credits/{credit}/payments'
 */
store.url = (args: { credit: number | { id: number } } | [credit: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { credit: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { credit: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    credit: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        credit: typeof args.credit === 'object'
                ? args.credit.id
                : args.credit,
                }

    return store.definition.url
            .replace('{credit}', parsedArgs.credit.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Credits\Http\Controllers\CreditPaymentController::store
 * @see app/Modules/Credits/Http/Controllers/CreditPaymentController.php:15
 * @route '/credits/{credit}/payments'
 */
store.post = (args: { credit: number | { id: number } } | [credit: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})
const payments = {
    store: Object.assign(store, store),
}

export default payments