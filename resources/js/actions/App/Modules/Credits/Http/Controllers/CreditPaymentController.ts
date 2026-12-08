import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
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

/**
* @see \App\Modules\Credits\Http\Controllers\CreditPaymentController::confirm
 * @see app/Modules/Credits/Http/Controllers/CreditPaymentController.php:26
 * @route '/credit-payments/{payment}/confirm'
 */
export const confirm = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: confirm.url(args, options),
    method: 'patch',
})

confirm.definition = {
    methods: ["patch"],
    url: '/credit-payments/{payment}/confirm',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Credits\Http\Controllers\CreditPaymentController::confirm
 * @see app/Modules/Credits/Http/Controllers/CreditPaymentController.php:26
 * @route '/credit-payments/{payment}/confirm'
 */
confirm.url = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { payment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { payment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    payment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        payment: typeof args.payment === 'object'
                ? args.payment.id
                : args.payment,
                }

    return confirm.definition.url
            .replace('{payment}', parsedArgs.payment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Credits\Http\Controllers\CreditPaymentController::confirm
 * @see app/Modules/Credits/Http/Controllers/CreditPaymentController.php:26
 * @route '/credit-payments/{payment}/confirm'
 */
confirm.patch = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: confirm.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Credits\Http\Controllers\CreditPaymentController::reverse
 * @see app/Modules/Credits/Http/Controllers/CreditPaymentController.php:37
 * @route '/credit-payments/{payment}/reverse'
 */
export const reverse = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: reverse.url(args, options),
    method: 'patch',
})

reverse.definition = {
    methods: ["patch"],
    url: '/credit-payments/{payment}/reverse',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Credits\Http\Controllers\CreditPaymentController::reverse
 * @see app/Modules/Credits/Http/Controllers/CreditPaymentController.php:37
 * @route '/credit-payments/{payment}/reverse'
 */
reverse.url = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { payment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { payment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    payment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        payment: typeof args.payment === 'object'
                ? args.payment.id
                : args.payment,
                }

    return reverse.definition.url
            .replace('{payment}', parsedArgs.payment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Credits\Http\Controllers\CreditPaymentController::reverse
 * @see app/Modules/Credits/Http/Controllers/CreditPaymentController.php:37
 * @route '/credit-payments/{payment}/reverse'
 */
reverse.patch = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: reverse.url(args, options),
    method: 'patch',
})
const CreditPaymentController = { store, confirm, reverse }

export default CreditPaymentController