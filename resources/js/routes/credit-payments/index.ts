import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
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
const creditPayments = {
    confirm: Object.assign(confirm, confirm),
reverse: Object.assign(reverse, reverse),
}

export default creditPayments