import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
import payments from './payments'
/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::index
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:18
 * @route '/credits'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/credits',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::index
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:18
 * @route '/credits'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::index
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:18
 * @route '/credits'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::index
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:18
 * @route '/credits'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::report
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:29
 * @route '/credits/report'
 */
export const report = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: report.url(options),
    method: 'get',
})

report.definition = {
    methods: ["get","head"],
    url: '/credits/report',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::report
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:29
 * @route '/credits/report'
 */
report.url = (options?: RouteQueryOptions) => {
    return report.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::report
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:29
 * @route '/credits/report'
 */
report.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: report.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::report
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:29
 * @route '/credits/report'
 */
report.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: report.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::print
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:50
 * @route '/credits/{credit}/print'
 */
export const print = (args: { credit: number | { id: number } } | [credit: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: print.url(args, options),
    method: 'get',
})

print.definition = {
    methods: ["get","head"],
    url: '/credits/{credit}/print',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::print
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:50
 * @route '/credits/{credit}/print'
 */
print.url = (args: { credit: number | { id: number } } | [credit: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return print.definition.url
            .replace('{credit}', parsedArgs.credit.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::print
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:50
 * @route '/credits/{credit}/print'
 */
print.get = (args: { credit: number | { id: number } } | [credit: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: print.url(args, options),
    method: 'get',
})
/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::print
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:50
 * @route '/credits/{credit}/print'
 */
print.head = (args: { credit: number | { id: number } } | [credit: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: print.url(args, options),
    method: 'head',
})

/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::show
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:40
 * @route '/credits/{credit}'
 */
export const show = (args: { credit: number | { id: number } } | [credit: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/credits/{credit}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::show
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:40
 * @route '/credits/{credit}'
 */
show.url = (args: { credit: number | { id: number } } | [credit: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{credit}', parsedArgs.credit.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::show
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:40
 * @route '/credits/{credit}'
 */
show.get = (args: { credit: number | { id: number } } | [credit: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Modules\Credits\Http\Controllers\CreditController::show
 * @see app/Modules/Credits/Http/Controllers/CreditController.php:40
 * @route '/credits/{credit}'
 */
show.head = (args: { credit: number | { id: number } } | [credit: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})
const credits = {
    index: Object.assign(index, index),
report: Object.assign(report, report),
print: Object.assign(print, print),
show: Object.assign(show, show),
payments: Object.assign(payments, payments),
}

export default credits